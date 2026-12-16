// Reproduce with Node 22.16+ using --experimental-strip-types. No API calls.
import assert from "node:assert/strict";
import { performance } from "node:perf_hooks";
import { runSimulation,previewSensitivity } from "../src/lib/engine.ts";
import { parseScenario } from "../src/lib/schema.ts";

const input = parseScenario({
  country:"Bangladesh",city:"Dhaka",targetSegment:"students",prices:[79,89,99],
  concepts:["A","B"].map(id=>({id,name:"Mango Fresh",message:"Fresh mango for summer",color:"black"})),
  seed:42,syntheticAgents:120
});
const ties=runSimulation(input).rows.filter(x=>x.segment==="students");
console.table(ties.map(({conceptId,price,interestIndex})=>({conceptId,price,interestIndex})));
for(const row of ties.slice(0,3))assert.equal(row.interestIndex,ties.find(x=>x.price===row.price&&x.conceptId==="B").interestIndex);
input.concepts[1].color="red";
console.log("Black vs red, simulated A minus B",previewSensitivity(input));
console.log("Local CPU only, milliseconds per simulation. Excludes network, browser rendering and inference.",process.version,process.arch);
for(const syntheticAgents of [120,500]){
  const times=[];
  for(let seed=0;seed<1050;seed++){
    const start=performance.now();
    const r=runSimulation({...input,syntheticAgents,seed});
    const elapsed=performance.now()-start;
    assert.equal(r.rows.length,18);
    if(seed>=50)times.push(elapsed);
  }
  times.sort((a,b)=>a-b);
  console.log({syntheticAgents,runs:times.length,p50:times[499].toFixed(3),p95:times[949].toFixed(3)});
}
