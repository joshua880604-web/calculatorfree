import {num, select, type Field, type Values} from './types';

export function investmentFeePlanningFields(): Field[] {
  const common: Field[] = [
    {...num('balance','Starting investment',10000,'$'),max:1e12},
    {...num('years','Investment years',20,'years',1),max:100,step:1},
    {...num('rate','Assumed annual return before fees',8,'%',-99.99),max:1000,hint:'An effective annual assumption before fund and advisor fees, not a guaranteed return. Do not enter a return already reduced by those fees.'},
    {...num('contribution','Contribution each selected period',100,'$'),max:1e9,hint:'USD per selected period. Weekly uses 52 equal periods per year; every other week uses 26; quarterly uses 4. Changing frequency does not rescale the amount.'},
    select('frequency','Contribution frequency',['Monthly','Annually','Weekly','Every other week','Quarterly']),
    {...select('timing','Contribution timing',['End of period','Beginning of period']),hint:'At year end, annual fees are deducted after growth and before an end-of-period deposit due then.'},
    select('compare_options','Compare a second option?',['No','Yes']),
  ];
  for (const side of ['a','b']) {
    const label='Option '+side.toUpperCase(),key=(name:string)=>'plan_'+name+'_'+side;
    common.push(
      {...num(key('fund'),label+' fund expense ratio',side==='a'?.2:.05,'%'),max:100,hint:'Modeled once a year on assets after growth, before the advisor fee. Actual fund expenses may accrue daily.'},
      select(key('advisor_type'),label+' advisor fee type',['Percentage of assets','Flat annual amount','Tiered percentages']),
      {...num(key('advisor_rate'),label+' annual advisor rate',0,'%'),max:100,hint:'Applied to year-end assets after the modeled fund fee.'},
      {...num(key('advisor_flat'),label+' flat advisor fee per year',0,'$/year'),max:1e9,hint:'Paid from this portfolio each year, before any year-end end-of-period deposit. Insufficient assets stop the projection; outside payments are not modeled.'},
      select(key('tier_count'),label+' number of fee tiers',['2','3']),
      {...num(key('tier1_limit'),label+' first tier upper limit',500000,'$',.01),max:1e12},
      {...num(key('tier1_rate'),label+' first tier rate',1,'%'),max:100},
      {...num(key('tier2_limit'),label+' second tier upper limit',1000000,'$',.01),max:1e12},
      {...num(key('tier2_rate'),label+' second tier rate',.75,'%'),max:100},
      {...num(key('tail_rate'),label+' rate above the last limit',.5,'%'),max:100,hint:'Each rate applies only to assets within its tier; it is not applied to the whole portfolio.'},
    );
  }
  return common;
}

/** The renderer and calculator validation use the same rule. Hidden values remain shareable. */
export function investmentFeePlanningFieldVisible(values:Values,key:string):boolean {
  if (!key.startsWith('plan_')) return true;
  const match=/^plan_(.+)_([ab])$/.exec(key);
  if (!match) return true;
  const [,name,side]=match;
  if (side==='b' && values.compare_options!=='Yes') return false;
  if (name==='fund' || name==='advisor_type') return true;
  const type=values['plan_advisor_type_'+side];
  if (name==='advisor_rate') return type==='Percentage of assets';
  if (name==='advisor_flat') return type==='Flat annual amount';
  if (type!=='Tiered percentages') return false;
  return !['tier2_limit','tier2_rate'].includes(name) || values['plan_tier_count_'+side]==='3';
}
