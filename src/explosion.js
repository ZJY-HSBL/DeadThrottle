// Fictional arcade-game effects, in game pixels and arbitrary damage units.
export const BLAST_RADIUS=185;
export const blastFalloff=d=>Math.max(0,1-d/BLAST_RADIUS);
export const blastDamage=d=>d>=BLAST_RADIUS?0:2.8*blastFalloff(d)+.2;
export function impactIgnites(kind,speed){return kind==='barrel'&&speed>=3.8}
export function chooseGunTarget(origin,zombies,obstacles,range=340){const entries=[...zombies.filter(z=>!z.dead).map(z=>({kind:'infected',entity:z,body:z.body})),...obstacles.filter(o=>o.plugin.road?.kind==='barrel'&&!o.plugin.road.broken).map(o=>({kind:'barrel',entity:o,body:o}))];return entries.filter(t=>{const p=t.body.position;return p.x>origin.x+35&&p.x<origin.x+range&&Math.abs(p.y-origin.y)<105}).sort((a,b)=>a.body.position.x-b.body.position.x)[0]||null}
export function blastTargets(origin,items,getPos){return items.map(item=>{const p=getPos(item),dx=p.x-origin.x,dy=p.y-origin.y,d=Math.hypot(dx,dy);return {item,dx,dy,d,falloff:blastFalloff(d)}}).filter(t=>t.falloff>0)}
