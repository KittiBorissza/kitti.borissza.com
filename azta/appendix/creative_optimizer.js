// Aggregate cohort-level only. Never accepts personal, legal-question, or document data.
// Deterministic recommendation; no API writes, no automatic budget changes.
function optimiseCreative(input, config={}) {
 const defaults={targetCAC:100.872,mediaTarget:75.872,expectedPayRate:.18,price:21.015,paidMonths:8,grossMargin:.8,minClicks:40,minActivated:5,minPaid:5,minImpressions:1000,allocatedOpsPerCreative:20};
 const c={...defaults,...config};
 const bad=(id,reason)=>({id,decision:'DATA CHECK',reason,dispatchAllowed:false});
 if(!input||!Array.isArray(input.ads)||!Array.isArray(input.product)||!Array.isArray(input.billing))return [bad('unresolved','Three aggregate inputs required')];
 const key=r=>r&&typeof r.id==='string'&&typeof r.cohort==='string'&&r.id&&r.cohort?r.id+'|'+r.cohort:null;
 const index=rows=>{let m=new Map(),d=new Set();for(const r of rows){let k=key(r);if(!k){d.add(null);continue}if(m.has(k))d.add(k);m.set(k,r)}return [m,d]};
 const [a,ad]=index(input.ads),[p,pd]=index(input.product),[b,bd]=index(input.billing);
 const keys=[...new Set([...a.keys(),...p.keys(),...b.keys()])],out=[];
 if(ad.has(null)||pd.has(null)||bd.has(null))out.push(bad('unresolved','Invalid cohort key'));
 const div=(n,d)=>d>0?n/d:null;
 for(const k of keys){
  let x=a.get(k),y=p.get(k),z=b.get(k),id=(x||y||z).id,cohort=(x||y||z).cohort;
  if(ad.has(k)||pd.has(k)||bd.has(k)){out.push(bad(id,'Duplicate cohort rows; reconcile exports'));continue}
  if(!x||!y||!z){out.push(bad(id,'Missing ads, product or billing row'));continue}
  let values=[x.spend,x.impressions,x.clicks,y.signups,y.activated,z.paid,z.netRevenue];
  if(values.some(v=>typeof v!=='number'||!Number.isFinite(v)||v<0)||[x.impressions,x.clicks,y.signups,y.activated,z.paid].some(v=>!Number.isInteger(v))||x.clicks>x.impressions||y.signups>x.clicks||y.activated>y.signups||z.paid>y.activated||x.currency!=='EUR'||z.currency!=='EUR'||typeof z.mature!=='boolean'||(z.paid===0&&z.netRevenue>0)){
   out.push(bad(id,'Invalid values, incorrect currency or funnel reconciliation'));continue;
  }
  let m={id,cohort,market:x.market,concept:x.concept,persona:x.persona,spend:x.spend,impressions:x.impressions,clicks:x.clicks,signups:y.signups,activated:y.activated,paid:z.paid,netRevenue:z.netRevenue,mature:z.mature,ctr:div(x.clicks,x.impressions),cpc:div(x.spend,x.clicks),cpl:div(x.spend,y.signups),cpa:div(x.spend,y.activated),mediaCAC:div(x.spend,z.paid),fullyLoadedCAC:div(x.spend+c.allocatedOpsPerCreative,z.paid),observedROAS:div(z.netRevenue,x.spend),projectedContribution: z.paid*c.price*c.paidMonths*c.grossMargin};
  m.cost=x.spend+c.allocatedOpsPerCreative;m.projectedROI=div(m.projectedContribution-m.cost,m.cost);m.targetCPA=(c.mediaTarget??c.targetCAC)*c.expectedPayRate;
  let decision='HOLD',reason='Continue until sufficient data; creative diagnostics only',budgetChange=0;
  if(!z.mature){reason='Cohort not mature: allow 14d activation and 30d paid conversion before allocation decisions'}
  else if(x.impressions<c.minImpressions||x.clicks<c.minClicks){reason='Insufficient impressions / clicks; do not conclude'}
  else if(y.activated===0&&x.spend>=2*m.targetCPA){decision='PAUSE REVIEW';reason='Mature cohort with no activation after ≥2× target CPA'}
  else if(y.activated>=c.minActivated&&m.cpa>m.targetCPA*1.5){decision='ITERATE';reason='Activation cost >150% of economic target; inspect creative–landing fit'}
  else if(z.paid>=c.minPaid&&m.fullyLoadedCAC<=c.targetCAC&&m.projectedROI>0){decision='SCALE REVIEW';reason='Mature cohort, adequate paid sample, CAC under target, positive projected contribution; validate incrementality';budgetChange=0.15}
  else if(y.activated>=c.minActivated&&m.cpa<=m.targetCPA&&z.paid<c.minPaid){reason='Activation promising; insufficient paid sample for scale'}
  else if(z.paid>=c.minPaid&&m.fullyLoadedCAC>c.targetCAC){decision='ITERATE';reason='Paid CAC exceeds ceiling'}
  out.push({...m,decision,reason,budgetChange,dispatchAllowed:false,mode:'recommendation-only'});
 }
 return out;
}
if(typeof module!=='undefined')module.exports={optimiseCreative};
