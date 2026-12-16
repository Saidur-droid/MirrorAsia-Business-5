// Rebuild the public audit with Node 22+. No purchase records leave memory.
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const source = 'https://vincentarelbundock.github.io/Rdatasets/csv/ISLR/OJ.csv';
const bytes = process.argv[2] ? await readFile(process.argv[2]) :
  new Uint8Array(await (await fetch(source)).arrayBuffer());
const sha256=createHash('sha256').update(bytes).digest('hex');
assert.equal(sha256,'f3229b1c5574f339bdbc95e517efcf8b5422c843597eb05649057afc095559c2','Unexpected file. Verify the source before using a new snapshot.');
const [header,...lines]=new TextDecoder().decode(bytes).trim().split(/\r?\n/);
const fields=header.split(',');
const data=lines.map(line=>{
  const cells=line.split(',');
  const read=k=>cells[fields.indexOf(k)];
  assert.ok(['CH','MM'].includes(read('Purchase')));
  return {week:+read('WeekofPurchase'),store:read('StoreID'),y:Number(read('Purchase')==='CH'),
    gap:+read('SalePriceMM')-Number(read('SalePriceCH'))};
});
assert.equal(data.length,1070);
const mean=xs=>xs.reduce((a,b)=>a+b,0)/xs.length;
const round=x=>Number(x.toFixed(6));
const sigmoid=z=>1/(1+Math.exp(-z));

function fit(train,includePrice){
  // Batch logistic regression. Store intercepts and one shared price slope.
  // Fixed optimization schedule. The constant scale does not use test prices.
  const stores=[...new Set(train.map(x=>x.store))].sort();
  const offset=stores.map(()=>0);
  let slope=0;
  const inputs=train.map(r=>[stores.indexOf(r.store),includePrice?r.gap*2:0,r.y]);
  for(let k=0;k<1500;k++){
    const gradient=offset.map(()=>0);
    let dg=0;
    for(const [j,x,y] of inputs){
      const residual=y-sigmoid(offset[j]+slope*x);
      gradient[j]+=residual;
      dg+=residual*x;
    }
    for(let i=0;i<stores.length;i++)offset[i]+=gradient[i]/train.length;
    slope+=dg/train.length;
  }
  return r=>{
    const i=stores.indexOf(r.store);
    assert.ok(i>=0,'Store absent from training window');
    return sigmoid(offset[i]+slope*r.gap*2);
  };
}
function audit(start,end){
  const train=data.filter(r=>r.week<start);
  const test=data.filter(r=>r.week>=start&&r.week<=end);
  assert.ok(Math.max(...train.map(r=>r.week))<Math.min(...test.map(r=>r.week)));
  const share=mean(train.map(r=>r.y));
  const models=[()=>share,fit(train,false),fit(train,true)];
  const losses=test.map(r=>models.map(m=>(m(r)-r.y)**2));
  const summarize=rows=>models.map((_,i)=>round(mean(rows.map(row=>row[i]))));
  const weekly=[];
  for(let w=start;w<=end;w++){
    const rows=losses.filter((_,i)=>test[i].week===w);
    const [,store,price]=summarize(rows);
    weekly.push({week:w,n:rows.length,store,price});
  }
  return {start,end,train:train.length,test:test.length,brier:summarize(losses),
    weeksImproved:weekly.filter(r=>r.price<r.store).length,weekly};
}
const results={source,sha256,order:['Overall share','Store','Store + price gap'],
  windows:[audit(240,252),audit(253,265),audit(266,278)]};
const out=JSON.stringify(results,null,2)+'\n';
if(process.argv.includes('--check'))assert.equal(await readFile('docs/evidence/price-audit.json','utf8'),out);
else await writeFile('docs/evidence/price-audit.json',out);
console.table(results.windows.map(({weekly,...r})=>({...r,brier:r.brier.join(' / ')})));
