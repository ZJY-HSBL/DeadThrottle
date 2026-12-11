import {buy,upgrades} from './progression.js';
import {VEHICLES,selectVehicle} from './vehicles.js';

// Explicit heuristic, not a claim of optimal human play. At most one purchase per run.
export function prepareRun(save,previous){
  if(!previous)return null; // First attempt uses the untouched starter car.
  const current=VEHICLES.findIndex(v=>v.id===save.vehicle);
  const next=VEHICLES[current+1];
  const ready=save.up.engine>=2&&save.up.fuel>=2;
  if(next&&ready&&save.cash>=next.price+500){
    if(selectVehicle(save,next.id))return {type:'vehicle',id:next.id,cost:next.price};
  }
  // Build a reserve after the basic setup unless the last attempt failed.
  if(next&&ready&&save.up.tires>=2&&previous.win&&save.cash<next.price+500)return null;
  const order=previous.reason==='fuel'?['fuel','engine','tires','boost','armor','gun']:
    previous.reason==='overrun'?['armor','engine','gun','tires','fuel','boost']:
    ['engine','tires','boost','fuel','armor','gun'];
  const candidates=order.map((id,i)=>({id,cost:upgrades[id][save.up[id]],rank:save.up[id]*3+i*.6}))
    .filter(p=>Number.isFinite(p.cost)&&p.cost<=save.cash)
    .sort((a,b)=>a.rank-b.rank||a.cost-b.cost);
  const p=candidates[0];
  if(p&&buy(save,p.id))return {type:'upgrade',id:p.id,level:save.up[p.id],cost:p.cost};
  return null;
}
