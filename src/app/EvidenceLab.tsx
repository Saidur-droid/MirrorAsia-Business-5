import { useState } from "react";
import audit from "../../docs/evidence/price-audit.json";

const windows = audit.windows;
const count = windows.reduce((n,w)=>n+w.test,0);
const pooled = audit.order.map((_,i)=>windows.reduce((s,w)=>s+w.test*w.brier[i],0)/count);
const weekly = windows.flatMap(w=>w.weekly);
const money = (n:number)=>"৳"+n.toLocaleString("en-US",{maximumFractionDigits:2});

export default function EvidenceLab(){
  const [view,setView]=useState(0);
  const [bn,setBn]=useState(false);
  const [period,setPeriod]=useState(-1);
  const [terms,setTerms]=useState(["12","7","1200","4000","1000"]);
  const tr=(en:string,local:string)=>bn?local:en;
  const scores=period<0?pooled:windows[period].brier;
  const weeks=period<0?weekly:windows[period].weekly;
  const n=period<0?count:windows[period].test;
  const relative=(1-scores[2]/scores[1])*100;
  const wins=weeks.filter(w=>w.price<w.store).length;
  const [before,after,rate,fee,review]=terms.map(Number);
  const valid=terms.every(t=>t.trim()!==""&&Number.isFinite(+t)&&+t>=0&&+t<=1e9)&&rate>0;
  const net=(before-after)*rate-fee-review;
  return <div className="lab" lang={bn?"bn":"en"}>
    <div className="lab-nav">
      {["Studio","Price evidence","Pilot budget"].map((name,i)=><button key={name} type="button" aria-pressed={view===i} onClick={()=>setView(i)}>{tr(name,["স্টুডিও","দামের প্রমাণ","পাইলট বাজেট"][i])}</button>)}
      <button type="button" className="lab-lang" onClick={()=>setBn(!bn)}>{bn?"EN":"বাংলায় দেখুন"}</button>
    </div>
    {view===1&&<section className="lab-body">
      <div className="eyebrow">{tr("EXTERNAL STUDY  /  ISLR ORANGE JUICE","বাহ্যিক গবেষণা  /  ISLR কমলার জুস")}</div>
      <h2>{tr("Does price add information beyond the store?","দোকানের তথ্যের সঙ্গে দাম যোগ করলে কী বদলায়?")}</h2>
      <p>{tr("We predicted which of two brands was bought. Training used earlier weeks only. This separate experiment does not validate the Dhaka simulator or measure total demand.","আগের সপ্তাহের তথ্য দিয়ে পরের সপ্তাহে দুটি ব্র্যান্ডের কোনটি কেনা হয়েছে তা অনুমান করেছি। এই আলাদা পরীক্ষায় ঢাকার সিমুলেশন বা মোট চাহিদা যাচাই করা হয়নি।")}</p>
      <select aria-label="Test weeks" value={period} onChange={e=>setPeriod(+e.target.value)}>
        <option value={-1}>{tr("All 39 test weeks","পরীক্ষার ৩৯ সপ্তাহ")}</option>
        {windows.map((w,i)=><option value={i} key={w.start}>{tr("Weeks","সপ্তাহ")} {w.start}–{w.end}</option>)}
      </select>
      <div className="lab-grid">
        <div><b>{relative.toFixed(2)}%</b>{tr("lower Brier loss vs store alone","শুধু দোকানের তুলনায় ব্রায়ার ত্রুটি কম")}</div>
        <div><b>{n}</b>{tr("held-out purchases","পরীক্ষায় ব্যবহৃত কেনাকাটা")}</div>
        <div><b>{wins} / {weeks.length}</b>{tr("weeks with lower loss","সপ্তাহে ত্রুটি কমেছে")}</div>
      </div>
      <p>{tr("Mean squared probability error. Shorter bars are better. This is not a percentage of correct predictions.","সম্ভাবনার গড় বর্গ ত্রুটি। ছোট বার ভালো। এটি সঠিক অনুমানের শতকরা হার নয়।")}</p>
      {scores.map((v,i)=><div className="lab-bar" key={i}>
        <span>{tr(audit.order[i],["সামগ্রিক হার","দোকান","দোকান ও দামের পার্থক্য"][i])}</span>
        <div><i style={{width:(100*v/0.30)+"%"}}/></div><strong>{v.toFixed(4)}</strong></div>)}
      <details><summary>{tr("Inspect the weeks where adding price did not help","যেসব সপ্তাহে দাম যোগ করে লাভ হয়নি")}</summary>
        <p>{tr("Week · Store loss → Store + price loss","সপ্তাহ · দোকানের ত্রুটি → দামসহ ত্রুটি")}</p>
        {weeks.filter(w=>w.price>=w.store).map(w=><p key={w.week}>{w.week} · {w.store.toFixed(4)} → {w.price.toFixed(4)} (n={w.n})</p>)}
      </details>
      <p>{tr("Source: ISLR OJ, 1,070 purchase records. The first 258 trained the initial model. Repeated buyers may occur. This is observational evidence, not a causal price effect.","উৎস ISLR OJ। ১,০৭০টি কেনাকাটার প্রথম ২৫৮টি দিয়ে প্রাথমিক মডেল তৈরি। একই ক্রেতা একাধিকবার থাকতে পারেন। দামই কেনার কারণ, এমন প্রমাণ এখানে নেই।")}</p>
    </section>}
    {view===2&&<section className="lab-body">
      <div className="eyebrow">{tr("SCENARIO  /  BDT","উদাহরণ  /  টাকা")}</div>
      <h2>{tr("When would a research pilot pay off?","কত সময় বাঁচলে পাইলটের খরচ উঠবে?")}</h2>
      <p>{tr("Editable assumptions for one brief. These figures are not customer savings or a price quote. Fieldwork costs are held equal.","একটি কাজের নমুনা হিসাব। এগুলো বাস্তব সাশ্রয় বা মূল্য প্রস্তাব নয়। দুই ক্ষেত্রেই মাঠ পর্যায়ের খরচ সমান ধরে হিসাব করা হয়েছে।")}</p>
      <div className="lab-fields">{["Current hours","Pilot hours","BDT per hour","Service fee","Extra review cost"].map((name,i)=>
        <label key={name}>{tr(name,["আগের সময় (ঘণ্টা)","পাইলটের সময় (ঘণ্টা)","প্রতি ঘণ্টার খরচ","সেবা ফি","পর্যালোচনার খরচ"][i])}
          <input type="number" min="0" step="any" value={terms[i]} onChange={e=>setTerms(terms.map((t,j)=>j===i?e.target.value:t))}/></label>)}</div>
      <div aria-live="polite">{valid?<div className="lab-grid">
        <div><b>{money((before-after)*rate)}</b>{tr("Time value","সময় সাশ্রয়ের মূল্য")}</div>
        <div><b>{money(net)}</b>{tr("Net value","নিট মূল্য")}</div>
        <div><b>{((fee+review)/rate).toFixed(2)} h</b>{tr("Hours to break even","খরচ তুলতে প্রয়োজনীয় সাশ্রয়")}</div>
      </div>:<p>{tr("Enter nonnegative amounts and a positive hourly rate.","ঋণাত্মক মান বাদ দিন এবং ঘণ্টাপ্রতি খরচ শূন্যের বেশি রাখুন।")}</p>}</div>
      <p>{tr("Pilot decision: compare logged hours and brief quality on matched projects. Reject adoption if cost increases or research quality falls.","একই ধরনের কাজে সময় ও গবেষণার মান তুলনা করুন। খরচ বাড়লে বা মান কমলে সেবা গ্রহণ করবেন না।")}</p>
    </section>}
    {view===0&&bn&&<p>একই দামে দুটি প্যাকেট তুলনা করতে নিচে রং ও দাম বেছে Run simulation চাপুন। ফলাফলে বাংলা ব্যাখ্যা পাওয়া যাবে। এগুলো কাল্পনিক সিমুলেশন।</p>}
  </div>;
}
