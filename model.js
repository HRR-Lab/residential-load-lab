// Illustrative hourly profiles for six residential floors.
const appliances = [
  {name:'Lighting', kw:0.3, schedule:[0.1,0.1,0.1,0.1,0.1,0.2,0.5,0.3,0.2,0.1,0.1,0.1,0.1,0.1,0.1,0.1,0.2,0.4,0.8,1,1,0.9,0.6,0.3]},
  {name:'Cooling', kw:1.5, schedule:[0.4,0.3,0.3,0.3,0.3,0.2,0.2,0.2,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.8,0.7,0.6,0.6,0.7,0.8,0.9,0.8,0.6]},
  {name:'Other appliances',kw:1.2,schedule:[0.1,0.1,0.1,0.1,0.1,0.2,0.6,0.8,0.5,0.3,0.3,0.4,0.6,0.5,0.3,0.3,0.4,0.6,0.7,0.9,1,0.7,0.5,0.2]}
];
function simulate(units, coolingPercent) {
  if (!Number.isInteger(units) || units<1 || units>6 || !(coolingPercent>=0 && coolingPercent<=100)) {
    throw RangeError('Expected 1–6 flats per floor and 0–100 percent cooling use');
  }
  const flats = 6*units;
  const hours = Array.from({length:24},(_,hour)=>{
    const parts = appliances.map((item,i)=>item.kw*item.schedule[hour]*flats*(i===1?coolingPercent/100:1));
    const common = hour>=18 || hour<6 ? 1.2 : 0.4;
    return {hour,parts,common,kw:parts.reduce((a,b)=>a+b,common)};
  });
  const peak = hours.reduce((a,b)=>a.kw>=b.kw?a:b);
  return {hours,peak,kwh:hours.reduce((s,h)=>s+h.kw,0)};
}
if (typeof module !== 'undefined') module.exports = {simulate,appliances};
