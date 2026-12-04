"""Independent mathematical reference for a proposal, not production implementation."""
from decimal import Decimal as D,localcontext
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[1]/'tests'/'fixtures'
FREQ={'Weekly':52,'Every other week':26,'Quarterly':4}

def project(case,side=None):
 with localcontext() as ctx:
  ctx.prec=80
  p=FREQ[case['frequency']];years=int(case.get('years',1));r=D(str(case.get('returnPercent',0)))/100
  growth=((1+r).ln()/D(p)).exp() if r else D(1)
  b=D(str(case.get('starting',1000)));gross=b;c=D(str(case.get('contribution',100)))
  fee=side or case.get('fee',{});fund_rate=D(str(fee.get('fundPercent',0)))/100
  kind=fee.get('type','percentage');fund=advisor=contributed=D(0);rows=[];annual=[];events=[]
  for i in range(1,years*p+1):
   if case.get('timing','End of period')=='Beginning of period':b+=c;gross+=c
   opening=b;b*=growth;gross*=growth;change=b-opening;f=a=D(0)
   if i%p==0:
    f=b*fund_rate;b-=f;base=b
    if kind=='flat':a=D(str(fee.get('flatUSD',0)))
    elif kind=='tiered':
     lower=D(0);remaining=base
     for tier in fee['tiers']:
      upper=D(str(tier['upperUSD'])) if tier['upperUSD'] is not None else D('Infinity')
      portion=min(remaining,upper-lower);a+=portion*D(str(tier['ratePercent']))/100;remaining-=portion;lower=upper
      if remaining<=0:break
    else:a=b*D(str(fee.get('advisorPercent',0)))/100
    if a>b:raise ValueError('Annual flat fee exceeds available assets before the final end-of-period contribution')
    b-=a;fund+=f;advisor+=a;events.append({'year':i//p,'feeBaseUSD':str(base),'fundFeeUSD':str(f),'advisorFeeUSD':str(a)})
   if case.get('timing','End of period')=='End of period':b+=c;gross+=c
   contributed+=c
   rows.append({'period':i,'timeYears':str(D(i)/p),'contributionUSD':str(c),'growthUSD':str(change),'fundFeeUSD':str(f),'advisorFeeUSD':str(a),'balanceUSD':str(b),'noModeledFeeBalanceUSD':str(gross)})
   if i%p==0:
    group=rows[-p:];annual.append({'year':i//p,'contributionUSD':str(sum(D(x['contributionUSD']) for x in group)),'growthUSD':str(sum(D(x['growthUSD']) for x in group)),'fundFeeUSD':str(sum(D(x['fundFeeUSD']) for x in group)),'advisorFeeUSD':str(sum(D(x['advisorFeeUSD']) for x in group)),'balanceUSD':str(b),'noModeledFeeBalanceUSD':str(gross)})
  assert len(rows)==years*p and len(annual)==len(events)==years
  assert sum(D(x['contributionUSD']) for x in rows)==c*years*p==contributed
  assert all(D(x['fundFeeUSD'])==D(x['advisorFeeUSD'])==0 for x in rows if x['period']%p)
  if not fund and not advisor:
   n=years*p;factor=D(n) if growth==1 else (growth**n-1)/(growth-1)
   closed=D(str(case.get('starting',1000)))*(1+r)**years+c*factor*(growth if case.get('timing')=='Beginning of period' else 1)
   assert abs(b-closed)<max(D('1e-60'),abs(closed)*D('1e-60'))
  return {'endingUSD':str(b),'noModeledFeeEndingUSD':str(gross),'fundFeesUSD':str(fund),'advisorFeesUSD':str(advisor),'feesPaidUSD':str(fund+advisor),'balanceReductionUSD':str(gross-b),'growthEffectBeyondFeesUSD':str(gross-b-fund-advisor),'contributionsUSD':str(contributed),'periodsPerYear':p,'rows':rows,'annualRows':annual,'feeEvents':events}

cases=[]
def add(name,**kw):
 case={'name':name,**kw};case['reference']=project(case);cases.append(case)
for f,p in FREQ.items():
 add(f+' zero return no fees',frequency=f)
 for timing in ['Beginning of period','End of period']:add(f+' effective growth '+timing,frequency=f,returnPercent=12,timing=timing,years=2)
 add(f+' annual percentage before last deposit',frequency=f,fee={'type':'percentage','advisorPercent':10})
 add(f+' fund fee then flat advisor',frequency=f,starting=10000,returnPercent=8,years=2,fee={'fundPercent':'.2','type':'flat','flatUSD':100})
 add(f+' third marginal tier reached',frequency=f,starting=1500000,contribution=0,fee={'type':'tiered','tiers':[{'upperUSD':500000,'ratePercent':1},{'upperUSD':1000000,'ratePercent':'.75'},{'upperUSD':None,'ratePercent':'.5'}]})
 add(f+' negative return signed growth effects',frequency=f,starting=10000,contribution=0,returnPercent=-10,years=3,fee={'fundPercent':'.2','type':'percentage','advisorPercent':1})
add('Weekly 100 year row limit',frequency='Weekly',years=100,starting=0,contribution=1)
add('Weekly beginning deposits have greater fee exposure at zero return',frequency='Weekly',timing='Beginning of period',fee={'type':'percentage','advisorPercent':10})
assert D(cases[0]['reference']['endingUSD'])==6200
assert D(next(c for c in cases if c['name']=='Every other week zero return no fees')['reference']['endingUSD'])==3600
assert D(next(c for c in cases if c['name']=='Quarterly zero return no fees')['reference']['endingUSD'])==1400
assert D(next(c for c in cases if c['name']=='Weekly annual percentage before last deposit')['reference']['endingUSD'])==5590
assert D(cases[-1]['reference']['endingUSD'])==5580
assert D(next(c for c in cases if c['name']=='Weekly third marginal tier reached')['reference']['advisorFeesUSD'])==11250
for frequency,amount in [('Weekly',100),('Every other week',200),('Quarterly',1300)]:
 add(frequency+' equal annual contribution budget USD 5200',frequency=frequency,starting=1000,contribution=amount,years=5,returnPercent=8,fee={'fundPercent':'.2','type':'percentage','advisorPercent':'.5'})
errors=[]
for f,p in FREQ.items():
 case={'name':f+' cannot pay fee from final future deposit','frequency':f,'starting':0,'contribution':100,'fee':{'type':'flat','flatUSD':p*100-50}}
 try:project(case)
 except ValueError as err:errors.append({**case,'expectedError':str(err)})
 else:raise AssertionError('Expected unavailable-assets error')
types=[{'type':'percentage','advisorPercent':'.5','fundPercent':'.2'},{'type':'flat','flatUSD':1000,'fundPercent':'.2'},{'type':'tiered','fundPercent':'.2','tiers':[{'upperUSD':500000,'ratePercent':1},{'upperUSD':1000000,'ratePercent':'.75'},{'upperUSD':None,'ratePercent':'.5'}]}]
comparisons=[]
for f in FREQ:
 for a in types:
  for b in types:
   case={'frequency':f,'starting':750000,'contribution':1000,'years':3,'returnPercent':6}
   ra,rb=project(case,a),project(case,b)
   with localcontext() as ctx:
    ctx.prec=80;advantage=str(D(rb['endingUSD'])-D(ra['endingUSD']))
   comparisons.append({'name':f+' '+a['type']+' versus '+b['type'],'inputs':case,'optionA':a,'optionB':b,'a':ra,'b':rb,'optionBAdvantageUSD':advantage})
data={'status':'Independent mathematical reference for Investment Fee extended frequencies','precisionDecimalDigits':80,'periodConvention':'52/26/4 equal periods per model year, not calendar pay dates','singleCases':cases,'expectedErrors':errors,'comparisonCases':comparisons}
(ROOT/'investment-fee-frequency-reference.json').write_text(json.dumps(data,indent=2))
print(json.dumps({'status':data['status'],'singleCases':len(cases),'comparisonCases':len(comparisons),'expectedErrors':len(errors),'singleDetailRows':sum(len(c['reference']['rows']) for c in cases),'abDetailRowsPerOption':sum(len(c['a']['rows']) for c in comparisons),'closedFormAndAnnualEventChecks':'passed for independent reference','zeroReturnEndingUSD':{f:str(D(next(c for c in cases if c['name']==f+' zero return no fees')['reference']['endingUSD'])) for f in FREQ}},indent=2))
