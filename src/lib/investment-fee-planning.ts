import {money, metric, type Mode, type Result, type Values} from './types';
import {investmentFeePlanningFields} from './investment-fee-planning-inputs';

type Fee = {kind:string; rate:number; flat:number; tiers:{upper:number; rate:number}[]};
type Period = {period:number; time:number; contribution:number; growth:number; fund:number; advisor:number; balance:number; gross:number};
type Projection = {rows:Period[]; fund:number; advisor:number; balance:number; gross:number; contributions:number; fees:(number|string)[][]};
const finite=(x:number)=>{
  if (!Number.isFinite(x)) throw new Error('These assumptions exceed the supported numeric range. Review the return, amounts and duration.');
  return x;
};
function input(v:Values,key:string,label:string,min:number,max:number) {
  const raw=v[key],x=raw===undefined||raw.trim()===''?NaN:Number(raw);
  if (!Number.isFinite(x)||x<min||x>max) throw new Error('Enter a valid '+label+'.');
  return x;
}
function feeSettings(v:Values,side:string):Fee {
  const key=(s:string)=>'plan_'+s+'_'+side,label='Option '+side.toUpperCase();
  const kind=v[key('advisor_type')];
  const fee:Fee={kind,rate:0,flat:0,tiers:[]};
  if (kind==='Percentage of assets') fee.rate=input(v,key('advisor_rate'),label+' annual advisor rate',0,100)/100;
  else if (kind==='Flat annual amount') fee.flat=input(v,key('advisor_flat'),label+' flat annual advisor fee',0,1e9);
  else if (kind==='Tiered percentages') {
    const count=v[key('tier_count')];
    if (!['2','3'].includes(count)) throw new Error('Choose two or three fee tiers for '+label+'.');
    const limit=input(v,key('tier1_limit'),label+' first tier upper limit',.01,1e12);
    fee.tiers.push({upper:limit,rate:input(v,key('tier1_rate'),label+' first tier rate',0,100)/100});
    if (count==='3') {
      const second=input(v,key('tier2_limit'),label+' second tier upper limit',.01,1e12);
      if (second<=limit) throw new Error(label+' second tier upper limit must exceed the first tier upper limit.');
      fee.tiers.push({upper:second,rate:input(v,key('tier2_rate'),label+' second tier rate',0,100)/100});
    }
    fee.tiers.push({upper:Infinity,rate:input(v,key('tail_rate'),label+' rate above the last limit',0,100)/100});
  } else throw new Error('Choose an advisor fee type for '+label+'.');
  return fee;
}
function advisorCharge(base:number,fee:Fee) {
  if (fee.kind==='Flat annual amount') return fee.flat;
  if (fee.kind==='Percentage of assets') return base*fee.rate;
  let remaining=base,lower=0,total=0;
  for (const tier of fee.tiers) {
    const slice=Math.min(remaining,tier.upper-lower);
    total+=slice*tier.rate;
    remaining-=slice;
    lower=tier.upper;
    if (remaining<=0) break;
  }
  // Rates <=100% cannot mathematically charge more than the fee base.
  // Limit only tier-summation roundoff here; never reduce a contractual flat fee.
  return Math.min(base,finite(total));
}
function project(v:Values,side:string,periods:number,years:number,growth:number,contribution:number):Projection {
  const fundRate=input(v,'plan_fund_'+side,'Option '+side.toUpperCase()+' fund expense ratio',0,100)/100;
  const fee=feeSettings(v,side);
  let balance=input(v,'balance','starting investment',0,1e12),gross=balance,fund=0,advisor=0,contributions=0;
  const rows:Period[]=[],fees:(number|string)[][]=[];
  for (let period=1;period<=years*periods;period++) {
    if (v.timing==='Beginning of period') {balance=finite(balance+contribution);gross=finite(gross+contribution);}
    const opening=balance;
    balance=finite(balance*growth);gross=finite(gross*growth);
    const investmentGrowth=balance-opening;
    let fundPaid=0,advisorPaid=0;
    if (period%periods===0) {
      fundPaid=balance*fundRate;balance-=fundPaid;
      const base=balance;advisorPaid=advisorCharge(base,fee);
      if (advisorPaid>base) {
        const usd=(x:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(x);
        throw new Error('Option '+side.toUpperCase()+', year '+period/periods+': the '+usd(advisorPaid)+' annual advisor fee exceeds '+usd(base)+' available after the fund fee. Fees are paid before a year-end end-of-period deposit; outside payments are not modeled.');
      }
      balance=finite(balance-advisorPaid);fund=finite(fund+fundPaid);advisor=finite(advisor+advisorPaid);
      fees.push([period/periods,side.toUpperCase(),base,advisorPaid,base===0?'No assets':advisorPaid/base*100]);
    }
    if (v.timing==='End of period') {balance=finite(balance+contribution);gross=finite(gross+contribution);}
    contributions=finite(contributions+contribution);
    rows.push({period,time:period/periods,contribution,growth:investmentGrowth,fund:fundPaid,advisor:advisorPaid,balance,gross});
  }
  return {rows,fund,advisor,balance,gross,contributions,fees};
}
export function investmentFeePlanningResult(v:Values):Result {
  const years=input(v,'years','investment years',1,100),r=input(v,'rate','annual return before fees',-99.99,1000)/100;
  if (!Number.isInteger(years)) throw new Error('Investment years must be a whole number.');
  const frequencies:Record<string,number>={Monthly:12,Annually:1,Weekly:52,'Every other week':26,Quarterly:4};
  if (!Object.hasOwn(frequencies,v.frequency)) throw new Error('Choose a contribution frequency.');
  if (!['Beginning of period','End of period'].includes(v.timing)) throw new Error('Choose a contribution timing.');
  if (!['No','Yes'].includes(v.compare_options)) throw new Error('Choose whether to compare a second option.');
  const periods=frequencies[v.frequency],legacyFrequency=v.frequency==='Monthly'||v.frequency==='Annually';
  // Preserve the exact floating-point path of both released frequencies.
  const growth=periods===1?1+r:periods===12?Math.exp(Math.log1p(r)/12):Math.exp(Math.log1p(r)/periods);
  const deposit=input(v,'contribution','contribution each selected period',0,1e9);
  const a=project(v,'a',periods,years,growth,deposit),b=v.compare_options==='Yes'?project(v,'b',periods,years,growth,deposit):null;
  const paid=(p:Projection)=>p.fund+p.advisor;
  const effect=(p:Projection)=>p.gross-p.balance;
  const metrics=b?[
    money('Option A ending balance',a.balance),money('Option B ending balance',b.balance),money('Option B balance advantage',b.balance-a.balance),
    money('Option A modeled fees paid',paid(a)),money('Option B modeled fees paid',paid(b)),money('Ending balance without modeled fees',a.gross),
    money('Option A balance reduction including growth effects',effect(a)),money('Option B balance reduction including growth effects',effect(b)),
    money('Option A growth effect beyond fees',effect(a)-paid(a)),money('Option B growth effect beyond fees',effect(b)-paid(b)),
    money('Option A modeled fund fees',a.fund),money('Option A modeled advisor fees',a.advisor),money('Option B modeled fund fees',b.fund),money('Option B modeled advisor fees',b.advisor),
    money('Total contributions',a.contributions),
  ]:[
    money('Ending balance after modeled fees',a.balance),money('Modeled fees paid',paid(a)),money('Ending balance without modeled fees',a.gross),
    money('Balance reduction including growth effects',effect(a)),money('Growth effect beyond fees',effect(a)-paid(a)),
    money('Total contributions',a.contributions),money('Modeled fund fees',a.fund),money('Modeled advisor fees',a.advisor),
  ];
  const columns=b?['Period','Time (years)','Contribution','Option A growth','Option B growth','Option A fund fees','Option A advisor fees','Option B fund fees','Option B advisor fees','Option A balance','Option B balance','No-fee balance']:
    ['Period','Time (years)','Contribution','Investment growth','Fund fees','Advisor fees','Balance','No-fee balance'];
  const rows=a.rows.map((x,i)=>b?[x.period,x.time,x.contribution,x.growth,b.rows[i].growth,x.fund,x.advisor,b.rows[i].fund,b.rows[i].advisor,x.balance,b.rows[i].balance,x.gross]:
    [x.period,x.time,x.contribution,x.growth,x.fund,x.advisor,x.balance,x.gross]);
  const annualRows:(number|string)[][]=[];
  if (periods>1) for(let start=0;start<rows.length;start+=periods) {
    const group=rows.slice(start,start+periods),last=group.at(-1)!;
    annualRows.push(last.map((x,i)=>i===0?start/periods+1:i===1?last[1]:i>=2&&i<columns.indexOf(b?'Option A balance':'Balance')?group.reduce((s,row)=>s+Number(row[i]),0):x));
  }
  return {metrics:[...metrics,metric('Investment years',years)],columns,rows,schedulePeriod:legacyFrequency?(periods===12?'Monthly':'Annual'):v.frequency,
    ...(periods>1?{annualColumns:columns.map((x,i)=>i===0?'Year':x),annualRows}:{}),
    additionalTables:[{title:'Annual advisor fee detail',columns:['Year','Option','Advisor fee base (USD)','Advisor fee (USD)','Advisor fee / base (%)'],rows:a.fees.flatMap((row,i)=>b?[row,b.fees[i]]:[row]),note:'Fees use year-end assets after the modeled fund fee, before an end-of-period deposit due then. A zero fee base has no meaningful percentage.'}],
    notes:[
      'All amounts are USD. The entered return is a constant effective annual assumption BEFORE fund and advisor fees, not an APY quote or a guarantee. Do not enter a published net return here; the original Fee Impact and Compare Fees modes retain their After fund fees option.',
      legacyFrequency?'Contributions are '+(periods===12?'monthly':'annual')+' and occur at the '+(v.timing==='Beginning of period'?'beginning':'end')+' of each period. Changing frequency does not rescale the contribution. Monthly growth = (1 + annual return)^(1/12); it is not annual return divided by twelve.':
        'Contribution frequency: '+v.frequency+'. Contributions occur in '+periods+' equal periods per model year at the '+(v.timing==='Beginning of period'?'beginning':'end')+' of each period. Changing frequency does not rescale the USD amount. Periodic growth = (1 + annual return)^(1/'+periods+'), not annual return divided by '+periods+'. This is an equal-period projection, not a schedule of calendar payroll dates.',
      legacyFrequency?'Once each year, growth is applied first, then the fund fee, then the advisor fee, BEFORE an end-of-period deposit due that day. Earlier monthly deposits are part of the fee base. This is a simplified annual deduction, not daily fund accrual or a quarterly/average-assets advisory bill.':
        'Once each year, growth is applied first, then the fund fee, then the advisor fee, BEFORE an end-of-period deposit due that day. Earlier deposits are part of the fee base. This is a simplified annual deduction, not daily fund accrual or a quarterly/average-assets advisory bill.',
      'Advisor fees use assets remaining after the fund fee. A flat annual amount is paid from the portfolio; insufficient assets stop the projection, without waiving the fee, borrowing or using a future deposit. Tiered rates apply separately to each marginal asset slice, with two or three tiers.',
      'The no-modeled-fee comparison keeps the same starting investment, contributions, timing and gross return. The balance reduction includes growth effects; do not add it to fees paid. Growth effect beyond fees can be negative under negative returns; it is not a refund.',
      ...(b?['Option B balance advantage is B minus A and may be negative. Both options use the same assumed gross return; lower modeled cost does not establish better investment performance or advisory value.']:[]),
      'No taxes, inflation, sales loads, trading costs, changing fees, minimum/capped advisory fees, outside fee payments or real investment quotes are modeled. Review the actual contract and fund disclosures separately.',
    ]};
}
export const investmentFeePlanningMode:Mode={id:'planning',title:'Flexible Fee Plan',fields:investmentFeePlanningFields(),description:'Plan monthly, annual, weekly, every-other-week or quarterly contributions and compare percentage, flat annual or marginal tiered advisor fees.',formula:'Apply the effective periodic return; at year end deduct fund fees, then advisor fees on remaining assets, before any end-of-period contribution.',calculate:investmentFeePlanningResult};
