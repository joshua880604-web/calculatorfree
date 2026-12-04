import type {Values} from './types';

export const COAST_INCOME_MODE='coast-income';
export const coastIncomeScope='A constant-return retirement funding estimate through your chosen end month, in plan-start USD. This is a finite-horizon cash-flow model, not a withdrawal-rate target, a benefit estimate, or a guarantee that you can retire safely.';

/** Calendar arithmetic only: never Date.parse, local time, or an implicit current date. */
export function coastMonth(raw:string):number {
  if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(raw??''))throw new Error('Enter a month in YYYY-MM format.');
  const year=Number(raw.slice(0,4));
  if(year<1900||year>2300)throw new Error('Use calendar years from 1900 through 2300.');
  return year*12+Number(raw.slice(5))-1;
}
export function coastMonthText(index:number):string {
  return `${Math.floor(index/12)}-${String(index%12+1).padStart(2,'0')}`;
}
export function coastIncomeFieldVisible(v:Values,key:string):boolean {
  if(['partner_balance','partner_monthly'].includes(key))return v.household==='Couple';
  const match=/^(income_[ab])_(.+)$/.exec(key);
  return !match||match[2]==='enabled'||v[match[1]+'_enabled']==='Yes';
}
