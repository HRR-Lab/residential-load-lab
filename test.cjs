const assert = require('node:assert/strict');
const {simulate,appliances} = require('./model');
for(const a of appliances) {
  assert.equal(a.schedule.length,24);
  assert(a.schedule.every(x=>x>=0 && x<=1));
}
for(let u=1;u<=6;u++) for(let c=0;c<=100;c+=5) {
  const r=simulate(u,c);
  assert.equal(r.hours.length,24);
  assert.equal(Math.max(...r.hours.map(h=>h.kw)),r.peak.kw);
  const energy = 12*1.6 + 6*u*appliances.reduce((s,a,i)=>
    s+a.kw*a.schedule.reduce((x,y)=>x+y)*(i===1?c/100:1),0);
  assert(Math.abs(energy-r.kwh)<1e-8);
  if(c) assert(r.kwh>simulate(u,c-5).kwh);
}
assert.throws(()=>simulate(0,50),RangeError);
assert.throws(()=>simulate(2,101),RangeError);
console.log('PASS: 126 daily profiles, energy balance, peak demand, monotonicity and range checks');
