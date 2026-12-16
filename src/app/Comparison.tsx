import {useMemo, useState} from "react";
import type {Scenario} from "../lib/schema.ts";
import {previewSensitivity, type SimulationResult} from "../lib/engine.ts";

const signed = (x:number) => (x>0?"+":"")+x.toFixed(1);
export default function Comparison({scenario,result}:{scenario:Scenario; result:SimulationResult}){
  const [bn,setBn]=useState(false);
  const paired=result.mode==="preview"&&result.runId.startsWith("demo-paired-v1-");
  const sweep=useMemo(()=>paired?previewSensitivity(scenario):null,[paired,scenario]);
  if(!sweep)return <div className="result-highlight">Compare A and B at the same price. These are illustrative scores. Paired sensitivity is unavailable for this run.</div>;
  const equal=scenario.concepts[0].color===scenario.concepts[1].color;
  return <section className="result-highlight paired" lang={bn?"bn":"en"}>
    <div className="paired-title"><strong>{bn?"একই দামে তুলনা":"Same-price comparison"}</strong>
      <button type="button" className="evidence-button" onClick={()=>setBn(v=>!v)}>{bn?"English":"বাংলা"}</button>
    </div>
    <p>{equal?(bn?"স্কোর সমান। একই রঙে শুধু নাম বা বার্তা বদলালে স্কোর বদলায় না।":"Tie by design. With the same color, changing the name or message alone cannot change this index."):(bn?"একই কাল্পনিক ক্রেতার জন্য দুটো প্যাকেট তুলনা করা হয়েছে। স্কোর নির্ভর করে রং ও দামের অনুমানের ওপর।":"Both concepts face the same simulated shoppers. Only assumed color preferences and price affect the preview.")}</p>
    <table><thead><tr><th>{bn?"দাম":"Price"}</th><th>A − B</th><th>{bn?"৩২ সিডে সীমা":"32-seed range"}</th></tr></thead>
      <tbody>{sweep.prices.map(({price,min,max})=>{
        const cells=result.rows.filter(r=>r.price===price&&r.segment===scenario.targetSegment);
        const a=cells.find(r=>r.conceptId==="A"), b=cells.find(r=>r.conceptId==="B");
        if(!a||!b)return null;
        return <tr key={price}><td>৳{price}</td><td>{signed(a.interestIndex-b.interestIndex)}</td>
        <td>{signed(min)} … {signed(max)}</td></tr>;
      })}</tbody>
    </table>
    <p>{bn?"ধনাত্মক মানে A এগিয়ে। শূন্য থাকলে সমতাও সম্ভব। এটি সিমুলেশনের ওঠানামা, বাস্তব ক্রেতার জরিপ নয়।":"Positive points favor A. A range touching zero includes a tie. This shows variation across simulated samples only. It cannot establish buyer preference."}</p>
    <strong>{bn?"পরবর্তী পরীক্ষা":"Next test"}</strong>
    <p>{bn?"একই দাম ও রং রেখে শুধু বার্তা পাল্টান। সম্মতি নিয়ে আলাদা দুই দলকে একটি করে বিকল্প দেখান।":"Hold price and color fixed. Randomly show one message per consenting participant and compare purchase intent. Use AI critique to choose which claims to test."}</p>
  </section>;
}
