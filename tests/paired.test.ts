import test from "node:test";
import assert from "node:assert/strict";
import {runSimulation,previewSensitivity} from "../src/lib/engine.ts";
import {parseScenario} from "../src/lib/schema.ts";

const product = {name:"Mango Fresh",message:"Fresh mango for summer",color:"black"};
const sample = parseScenario({country:"Bangladesh",city:"Dhaka",targetSegment:"students",
  concepts:[{...product,id:"A"},{...product,id:"B"}], prices:[79,89,99],syntheticAgents:120,seed:42});

test("A/A stays tied at every price and segment across seeds and sample sizes",()=>{
  for (const syntheticAgents of [50,120,500]) for(let seed=0;seed<64;seed++){
    const {rows}=runSimulation({...sample,seed,syntheticAgents});
    for (const a of rows.filter(r=>r.conceptId==="A")){
      const b=rows.find(r=>r.segment===a.segment&&r.price===a.price&&r.conceptId==="B")!;
      assert.equal(a.syntheticPositiveSignals,b.syntheticPositiveSignals);
    }
  }
});
test("swapping packages only swaps their results",()=>{
  const [a,b]=sample.concepts;
  const forward=runSimulation({...sample,concepts:[a,{...b,color:"red"}]});
  const reverse=runSimulation({...sample,concepts:[{...a,color:"red"},b]});
  for(const row of forward.rows){
    const other=reverse.rows.find(r=>r.conceptId!==row.conceptId&&r.price===row.price&&r.segment===row.segment)!;
    assert.equal(other.interestIndex,row.interestIndex);
  }
});

test("seed envelope matches real reruns across seed rollover",()=>{
  const scenario = parseScenario({...sample,seed:2147483647,concepts:[sample.concepts[0],{...sample.concepts[1],color:"red"}]});
  for(const {price,min,max} of previewSensitivity(scenario).prices){
    const gaps=Array.from({length:32},(_,i)=>{
      const r=runSimulation({...scenario,seed:(scenario.seed+i)%2147483648});
      const [a,b]=r.rows.filter(x=>x.price===price&&x.segment===scenario.targetSegment);
      return Number((a.interestIndex-b.interestIndex).toFixed(1));
    });
    assert.equal(min,Math.min(...gaps));
    assert.equal(max,Math.max(...gaps));
  }
});
test("copy alone cannot move the paired index or its range",()=>{
  const changed=parseScenario({...sample,concepts:[sample.concepts[0],{...sample.concepts[1],message:"Low sugar for families"}]});
  assert.ok(previewSensitivity(changed).prices.every(p=>p.min===0&&p.max===0));
  assert.deepEqual(runSimulation(changed).rows,runSimulation(sample).rows);
  assert.notEqual(runSimulation(changed).runId,runSimulation(sample).runId);
});
