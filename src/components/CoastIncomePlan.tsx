import {useId,type ReactNode} from 'react';
import type {Field,Values,Result} from '@/lib/types';
import {coastIncomeScope,coastMonth,coastMonthText} from '@/lib/coast-income-inputs';

export default function CoastIncomeFields({fields,values,renderField}:{fields:Field[];values:Values;renderField:(f:Field)=>ReactNode}){
  const group=(title:string,keys:string[])=> <fieldset className="planning-fields"><legend>{title}</legend>{keys.map(k=>{const f=fields.find(f=>f.key===k);return f?renderField(f):null;})}</fieldset>;
  return <>
    <p className="result-note">{coastIncomeScope} All amounts are in your plan-start month’s purchasing power.</p>
    {group('Your planning timeline',['household','plan_month','retire_month','end_month'])}
    <p className="result-note">Retirement spending starts in the retirement month. The end month is excluded. A couple shares one retirement date and budget; income dates can differ. Dates are hypothetical examples until you replace them.</p>
    {group('Retirement investments',['balance','partner_balance','monthly','partner_monthly'])}
    {group('Spending and ending reserve',['spending','terminal_reserve'])}
    {group('Return and inflation assumptions',['pre_return','post_return','inflation'])}
    <p className="result-note">Returns are effective annual assumptions after any fees or investment tax drag you include. Monthly deposits keep constant purchasing power. A zero ending reserve allows this portfolio to be spent down within your chosen period.</p>
    {(['a','b'] as const).map(letter=><section key={letter}>
      {group('Income '+letter.toUpperCase(),['enabled','kind','amount','basis','start_month','stop_month','adjustment'].map(k=>'income_'+letter+'_'+k))}
      {values['income_'+letter+'_enabled']==='Yes'&&<p className="result-note">Use the first month cash is available for spending, not an assumed application month. Leave the stop month blank to continue through the plan. Confirm personal Social Security or pension estimates and their dollar basis; eligibility, taxes, Medicare and actual COLA are not calculated. Do not count the same tax or deduction in both income and spending.</p>}
    </section>)}
    <p className="result-note">Income before retirement is not automatically saved in this portfolio. Retirement income above spending is not reinvested. Living costs before retirement require separate funding.</p>
  </>;
}

export function CoastIncomeResults({values,result,onDownload}:{values:Values;result:Result;onDownload:(table:NonNullable<Result['additionalTables']>[number])=>void}){
  const uid=useId(),rows=result.rows??[],plan=coastMonth(values.plan_month),retire=coastMonth(values.retire_month)-plan;
  const first=rows[0],last=rows.at(-1);if(!first||!last)return null;
  const maximum=Math.max(1,...rows.flatMap(row=>[Number(row[3]),Number(row[4])])),end=Number(last[0]);
  const events=[{month:retire,label:'Retirement starts'}];
  for(const letter of ['a','b'])if(values['income_'+letter+'_enabled']==='Yes'){
    events.push({month:coastMonth(values['income_'+letter+'_start_month'])-plan,label:'Income '+letter.toUpperCase()+' starts'});
    if(values['income_'+letter+'_stop_month'])events.push({month:coastMonth(values['income_'+letter+'_stop_month'])-plan,label:'Income '+letter.toUpperCase()+' stops'});
  }
  const chart=(width:number,variant:string,className:string)=>{
    const left=65,right=width-18,top=22,bottom=198,x=(m:number)=>left+m/end*(right-left),y=(v:number)=>bottom-v/maximum*(bottom-top);
    const path=(column:number)=>rows.map((r,i)=>`${i?'L':'M'}${x(Number(r[0])).toFixed(2)},${y(Number(r[column])).toFixed(2)}`).join(' ');
    return <svg className={className} viewBox={`0 0 ${width} 255`} role="img" aria-labelledby={`${uid}-${variant}-title ${uid}-${variant}-description`}>
      <title id={`${uid}-${variant}-title`}>Portfolio and required funding across your retirement timeline</title>
      <desc id={`${uid}-${variant}-description`}>Plan-start USD from {values.plan_month} through {values.end_month}. Retirement starts {values.retire_month}. Income events are listed below. These are constant-assumption paths, not probabilities.</desc>
      {[0,.5,1].map(f=><g key={f}><line x1={left} x2={right} y1={y(maximum*f)} y2={y(maximum*f)} className="trend-grid"/><text x={left-7} y={y(maximum*f)+4} textAnchor="end">{new Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1}).format(maximum*f)}</text></g>)}
      {events.filter(e=>e.month>=0&&e.month<=end).map((e,i)=><line key={i} x1={x(e.month)} x2={x(e.month)} y1={top} y2={bottom} className="trend-grid"><title>{e.label+': '+coastMonthText(plan+e.month)}</title></line>)}
      <path d={path(4)} className="trend-contributions"/><path d={path(3)} className="trend-balance"/>
      {[0,Math.floor(end/2),end].map((m,i)=><text key={m} x={x(m)} y={222} textAnchor={i===0?'start':i===2?'end':'middle'}>{coastMonthText(plan+m)}</text>)}
      <text x={left} y="13">Plan-start USD</text><text x={(left+right)/2} y="250" textAnchor="middle">Month</text>
    </svg>;
  };
  return <section className="workspace-report" aria-label="Retirement income timeline report">
    <h2>Your retirement funding timeline</h2><p>{coastIncomeScope}</p>
    <p>Planning basis: {values.plan_month} USD. Retirement starts {values.retire_month}; spending ends before {values.end_month}. Review unfunded spending and the ending reserve separately.</p>
    <figure className="result-trend trend-wide"><figcaption>Accumulation and retirement funding</figcaption>{chart(720,'desktop','trend-wide-desktop')}{chart(420,'mobile','trend-wide-mobile')}<ul className="trend-legend"><li><span className="trend-key balance-key"/>Modeled portfolio</li><li><span className="trend-key contributions-key"/>Required portfolio</li></ul></figure>
    <ul>{events.map((e,i)=><li key={i}>{e.label}: {coastMonthText(plan+e.month)}{e.month<retire&&e.label!=='Retirement starts'?' (before retirement)':''}</li>)}</ul>
    <p className="result-note">The chart shows balances at month boundaries. The last accumulation deposit is before the first retirement withdrawal. Full withdrawals, income and unused income are in the monthly tables.</p>
    {result.additionalTables?.map(table=><details className="workspace-details" key={table.title}><summary>{table.title}</summary><p>{table.note}</p><div className="result-actions"><button type="button" onClick={()=>onDownload(table)}>Download {table.title.toLowerCase()} CSV</button></div><div className="table-scroll" role="region" tabIndex={0} aria-label={table.title}><table><thead><tr>{table.columns.map(c=><th scope="col" key={c}>{c}</th>)}</tr></thead><tbody>{table.rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j}>{typeof cell==='number'?new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(cell):cell}</td>)}</tr>)}</tbody></table></div></details>)}
  </section>;
}
