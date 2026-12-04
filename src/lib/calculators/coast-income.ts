import {num,select,money,metric,number as read,type Field,type Mode,type Result,type Values} from '../types';
import {coastHousehold} from '../coast-household';
import {COAST_INCOME_MODE,coastMonth,coastMonthText,coastIncomeScope} from '../coast-income-inputs';

const checked=(n:number)=>{
  if(!Number.isFinite(n)||Math.abs(n)>1e15)throw new Error('These assumptions exceed the supported projection range. Shorten the horizon or review the rates and amounts.');
  return n;
};
const positive=(n:number)=>{
  checked(n);
  if(n<=0||n<1e-12)throw new Error('These assumptions exceed the supported numerical precision. Review the rates and horizon.');
  return n;
};
const amount=(v:Values,key:string,allowZero=true)=>{
  const n=read(v,key);
  if(n<0||n>1e9||(!allowZero&&n===0))throw new Error('Use nonnegative amounts up to $1 billion and a retirement budget greater than zero.');
  return n;
};
const rate=(v:Values,key:string)=>{
  const n=read(v,key)/100;
  if(n<-.9999||n>1)throw new Error('Return and inflation assumptions must be between -99.99% and 100%.');
  return n;
};
type Income={name:string;amount:number;start:number;stop:number;anchor:number;today:boolean;indexed:boolean};

export function coastIncomeProjection(v:Values):Result {
  const plan=coastMonth(v.plan_month),R=coastMonth(v.retire_month)-plan,T=coastMonth(v.end_month)-plan;
  if(!(R>0&&T>R&&T<=1440))throw new Error('Use a plan start before retirement and an end month after retirement, within 120 years of the plan start.');
  amount(v,'balance');amount(v,'monthly');
  if(v.household!=='Individual'&&v.household!=='Couple')throw new Error('Choose Individual or Couple.');
  if(v.household==='Couple'){amount(v,'partner_balance');amount(v,'partner_monthly');}
  const household=coastHousehold(v),initial=household.balance,contribution=household.monthly;
  const spending=amount(v,'spending',false),reserve=amount(v,'terminal_reserve');
  const pre=rate(v,'pre_return'),post=rate(v,'post_return'),inflation=rate(v,'inflation');
  const logInflation=Math.log1p(inflation)/12,logPre=(Math.log1p(pre)-Math.log1p(inflation))/12;
  const gp=positive(Math.exp(logPre)),gr=positive(Math.exp((Math.log1p(post)-Math.log1p(inflation))/12));
  const incomes:Income[]=[];
  const notes=[coastIncomeScope,
    `All money is in ${v.plan_month} purchasing power (plan-start USD). Retirement spending begins in ${v.retire_month}; the end month ${v.end_month} is excluded. Withdrawals occur at month start, then the remaining portfolio grows.`,
    'Monthly investments maintain plan-start purchasing power and are deposited at month end until the first whole-month threshold crossing. Pre-retirement living costs and income are not added to this portfolio.',
    'Enter consistent spending and income amounts: do not count the same taxes or deductions twice. Benefits, eligibility, taxes, Medicare deductions, account access, market volatility and survivor benefits are not calculated.',
    'Income above the monthly budget is reported as unused income, not invested. Fixed nominal payments lose purchasing power with positive inflation. Inflation-linked payments follow your constant assumption, not a forecast of actual benefit adjustments.',
    'A zero ending reserve allows the portfolio to be spent down by the chosen end month; it does not establish lifetime adequacy. Returns are effective annual assumptions after any fees or investment tax drag you include, not guaranteed returns.',
    'Unfunded spending is a sum of monthly purchasing-power gaps, not the extra portfolio needed today. Today’s funding gap is shown separately.'];
  if(household.couple)notes.push('Couple: assets and monthly investments are combined once, with one shared retirement month and budget. Each income may start separately; different retirement dates, ages and survivor needs are not modeled.');
  for(const prefix of ['income_a','income_b']){
    if(v[prefix+'_enabled']==='No')continue;
    if(v[prefix+'_enabled']!=='Yes')throw new Error('Choose whether to include each income.');
    const a=amount(v,prefix+'_amount'),start=coastMonth(v[prefix+'_start_month'])-plan;
    const stop=v[prefix+'_stop_month']?.trim()?coastMonth(v[prefix+'_stop_month'])-plan:T;
    const basis=v[prefix+'_basis'],adjustment=v[prefix+'_adjustment'];
    if(!(start<stop&&stop<=T&&start<T))throw new Error('Each income must start before it stops and before the plan ends. Stop months cannot be after the plan end.');
    if(!['Plan-start dollars','Nominal dollars when this income starts'].includes(basis))throw new Error('Choose the income amount basis.');
    if(!['Keep pace with assumed inflation','Fixed nominal payments'].includes(adjustment))throw new Error('Choose how income changes after starting.');
    if(!['Social Security','Pension','Other recurring income'].includes(v[prefix+'_kind']))throw new Error('Choose the income type.');
    if(start<0&&basis!=='Plan-start dollars')throw new Error('For income already being received, enter the current available annual amount in plan-start dollars.');
    const name=prefix==='income_a'?'Income A':'Income B';
    incomes.push({name,amount:a,start,stop,anchor:Math.max(0,start),today:basis==='Plan-start dollars',indexed:adjustment==='Keep pace with assumed inflation'});
    notes.push(`${name} (${v[prefix+'_kind']}): ${v[prefix+'_start_month']} through before ${v[prefix+'_stop_month']||v.end_month}; ${basis}; ${adjustment}. ${stop<=R?'This income ends before retirement and does not reduce retirement withdrawals.':''}`.trim());
  }
  const byMonth:(number[])[]=[],gaps:number[]=[],unused:number[]=[];
  for(let t=R;t<T;t++){
    const values=incomes.map(i=>{
      if(t<i.start||t>=i.stop||i.amount===0)return 0;
      // Convert directly into real dollars, avoiding enormous intermediate nominal amounts.
      const exponent=(i.today?i.anchor:0)+(i.indexed?t-i.anchor:0)-t;
      const factor=positive(Math.exp(logInflation*exponent));
      return checked(i.amount*factor/12);
    });
    const total=checked(values.reduce((a,b)=>a+b,0)),budget=spending/12;
    byMonth.push(values);gaps.push(Math.max(0,budget-total));unused.push(Math.max(0,total-budget));
  }
  const required=Array<number>(T-R+1);required[T-R]=reserve;
  for(let j=T-R-1;j>=0;j--)required[j]=checked(gaps[j]+required[j+1]/gr);
  const target=required[0];
  const threshold=(k:number)=>target===0?0:positive(target*Math.exp(-logPre*(R-k)));
  const today=threshold(0);
  let balance=initial,first:number|null=initial>=today?0:null,added=0;
  const accumulation:(string|number)[][]=[],rows:(string|number)[][]=[[0,v.plan_month,'Accumulation',initial,today]];
  for(let k=1;k<=R;k++){
    const opening=balance,deposit=first===null?contribution:0,growth=checked(balance*(gp-1));
    balance=checked(balance*gp+deposit);added=checked(added+deposit);
    const kTarget=threshold(k);if(first===null&&balance>=kTarget)first=k;
    accumulation.push([coastMonthText(plan+k-1),opening,growth,deposit,balance,kTarget]);
    rows.push([k,coastMonthText(plan+k),k===R?'Retirement starts':'Accumulation',balance,kTarget]);
  }
  const retirementBalance=balance,retirement:(string|number)[][]=[];
  let unfunded=0,firstUnfunded:number|null=null;
  for(let j=0;j<T-R;j++){
    const t=R+j,opening=balance,paid=Math.min(balance,gaps[j]),short=gaps[j]-paid;
    if(short>0&&firstUnfunded===null)firstUnfunded=t;
    unfunded=checked(unfunded+short);
    const growth=checked((balance-paid)*(gr-1));balance=checked((balance-paid)*gr);
    const incomeA=incomes.findIndex(i=>i.name==='Income A'),incomeB=incomes.findIndex(i=>i.name==='Income B');
    retirement.push([coastMonthText(plan+t),opening,spending/12,incomeA<0?0:byMonth[j][incomeA],incomeB<0?0:byMonth[j][incomeB],gaps[j],paid,short,unused[j],growth,balance,required[j]]);
    rows.push([t+1,coastMonthText(plan+t+1),t+1===T?'Plan ends':'Retirement',balance,required[j+1]]);
  }
  const stop=first===null?'Not reached by retirement':first===0?'Now':first===R?'Reached only at retirement':coastMonthText(plan+first);
  if(target===0)notes.push('No portfolio withdrawals are required within this modeled period. This depends on the entered income, budget, end month and reserve; it is not a lifetime retirement guarantee.');
  const tableNote=`USD in ${v.plan_month} purchasing power. ${v.end_month} is excluded. Month-end deposits before retirement; month-start withdrawals during retirement. Income above spending is not reinvested.`;
  return {metrics:[money('Required portfolio today under this model',today),money('Retirement funding needed at the start',target),
    {...metric('Modeled contribution-stop month',first??-1),displayValue:stop},
    money('Retirement portfolio on your modeled path',retirementBalance),money('New investments before coasting',added),money('Current gap to modeled funding threshold',Math.max(0,today-initial)),
    {...metric('First unfunded spending month',firstUnfunded??-1),displayValue:firstUnfunded===null?'None within modeled period':coastMonthText(plan+firstUnfunded)},
    money('Total modeled unfunded spending',unfunded),money('Portfolio at plan end',balance),money('Shortfall against your ending reserve',Math.max(0,reserve-balance)),
    metric('Real annual return before retirement',Math.expm1(logPre*12)*100,'percent'),metric('Real annual return during retirement',Math.expm1((Math.log1p(post)-Math.log1p(inflation)))*100,'percent')],
    columns:['Month index','Month','Phase','Portfolio (plan-start USD)','Required portfolio (plan-start USD)'],rows,
    additionalTables:[{title:'Accumulation before retirement',columns:['Month','Opening portfolio (USD)','Real investment growth (USD)','Month-end investment (USD)','Closing portfolio (USD)','Required portfolio at next month start (USD)'],rows:accumulation,note:tableNote},
      {title:'Retirement income and withdrawals',columns:['Month','Opening portfolio (USD)','Spending budget (USD)','Income A (USD)','Income B (USD)','Required withdrawal (USD)','Funded withdrawal (USD)','Unfunded spending (USD)','Unused income (USD)','Real investment growth (USD)','Closing portfolio (USD)','Required opening portfolio (USD)'],rows:retirement,note:tableNote}],notes};
}

const dollars=(key:string,label:string,value:number,hint?:string):Field=>({...num(key,label,value,'$'),max:1e9,hint});
const month=(key:string,label:string,value:string,optional=false):Field=>({key,label,value,type:'month',optional});
const incomes=(prefix:string,name:string):Field[]=>[
  select(prefix+'_enabled','Include '+name,'Yes No'.split(' '),'No'),
  select(prefix+'_kind',name+' type',['Social Security','Pension','Other recurring income'],prefix==='income_a'?'Social Security':'Pension'),
  dollars(prefix+'_amount',name+' annual amount available for spending',0,'Enter the amount available after taxes or deductions you account for; do not count them again in spending. No eligibility, benefit or tax estimate is calculated.'),
  select(prefix+'_basis',name+' amount is expressed in',['Plan-start dollars','Nominal dollars when this income starts']),
  month(prefix+'_start_month',name+' first month available for spending','2058-12'),
  month(prefix+'_stop_month',name+' first month no longer received','',true),
  select(prefix+'_adjustment',name+' payment changes',['Keep pace with assumed inflation','Fixed nominal payments'])
];
export const coastIncomeMode:Mode={id:COAST_INCOME_MODE,title:'Retirement Income Timeline',description:'Model a retirement spending gap month by month, including income that starts later. This uses a finite planning horizon, not a withdrawal-rate target.',formula:'Monthly withdrawal = max(0, budget − active income); required opening assets = withdrawal + next month’s required assets / real monthly growth. Discount retirement funding through the accumulation period.',fields:[
  select('household','Plan for',['Individual','Couple']),month('plan_month','Plan start month','2026-12'),month('retire_month','Retirement starts','2051-12'),month('end_month','Plan ends before','2086-12'),
  dollars('balance','Your invested retirement assets',150000,'Plan-start USD. Exclude separately needed emergency cash and home equity.'),dollars('partner_balance',"Partner's invested retirement assets",0,'Only assets not already included. Count jointly owned assets once.'),
  dollars('monthly','Your monthly investment before coasting',1000,'Plan-start purchasing power, deposited at month end until the threshold is reached.'),dollars('partner_monthly',"Partner's monthly investment",0,'Additional investment not already included above.'),
  dollars('spending','Annual retirement spending budget',50000,'Combined budget for a couple. Plan-start purchasing power; do not inflate it again.'),
  {...num('pre_return','Nominal annual return before retirement, after fees',7,'%',-99.99),max:100},
  {...num('post_return','Nominal annual return during retirement, after fees',5,'%',-99.99),max:100},
  {...num('inflation','Annual inflation assumption',2.5,'%',-99.99),max:100},
  dollars('terminal_reserve','Portfolio amount to retain at plan end',0,'Plan-start USD. Zero permits spending down by the chosen end, not lifetime safety.'),
  ...incomes('income_a','Income A'),...incomes('income_b','Income B')],calculate:coastIncomeProjection};
