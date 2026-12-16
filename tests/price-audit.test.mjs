import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const {windows}=JSON.parse(readFileSync(new URL("../docs/evidence/price-audit.json",import.meta.url)));
test("test windows do not overlap and earlier test weeks enter the next training set",()=>{
  let next=240,n=258;
  for (const w of windows){
    assert.equal(w.start,next);
    assert.equal(w.train,n);
    assert.equal(w.weekly.length,13);
    w.weekly.forEach((r,i)=>assert.equal(r.week,w.start+i));
    assert.equal(w.weekly.at(-1).week,w.end);
    assert.equal(w.test,w.weekly.reduce((a,r)=>a+r.n,0));
    n+=w.test;next=w.end+1;
  }
  assert.equal(n,1070);
});
test("weekly scores reproduce store and price losses including losing weeks",()=>{
  for(const w of windows){
    for(const [i,model] of ["store","price"].entries()){
      const loss=w.weekly.reduce((acc,r)=>acc+r.n*r[model],0)/w.test;
      assert.ok(Math.abs(loss-w.brier[i+1])<0.0000011);
    }
    assert.equal(w.weeksImproved,w.weekly.filter(r=>r.price<r.store).length);
    assert.ok(w.weeksImproved<w.weekly.length);
  }
});
