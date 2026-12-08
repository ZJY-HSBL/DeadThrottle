// The four chapters of each stage have authored, ordered encounter motifs.
// Each motif is a local arrangement, repeated only as needed to cover a long road.
// Coordinates are game pixels. Difficulty adds infected, not impassable walls.
export const MOTIFS=Object.freeze({
 warm:{en:'Scattered infected',zh:'零散感染者',props:[],infected:[100,275],pace:1.15},
 fence:{en:'Perimeter breach',zh:'围栏突破',props:[['fence',0],['crate',145]],infected:[65,255],pace:1},
 salvage:{en:'Supply cache',zh:'补给缓存',props:[['crate',0]],infected:[160],pace:1.15,supply:'canister'},
 barrels:{en:'Fuel hazard',zh:'油桶爆炸区',props:[['barrel',0],['barrel',130]],infected:[65,220,325],pace:1.05},
 wreck:{en:'Wrecked convoy',zh:'废车车队',props:[['wreck',0],['crate',175]],infected:[95,270],pace:1.12},
 rubble:{en:'Fallen masonry',zh:'塌落碎石',props:[['rubble',0],['concrete',175]],infected:[95,290],pace:1.2},
 pipe:{en:'Pipeline debris',zh:'管道障碍',props:[['pipe',0],['barrel',165]],infected:[85,260],pace:1.1},
 checkpoint:{en:'Security line',zh:'封锁检查线',props:[['barricade',0],['fence',170]],infected:[90,275,350],pace:1.15},
 cargo:{en:'Freight debris',zh:'货物散落区',props:[['cargo',0],['crate',175]],infected:[95,260],pace:1.15},
 horde:{en:'Infected cluster',zh:'感染者密集区',props:[['crate',0]],infected:[90,165,245,325],pace:1},
 ammo:{en:'Ammo cache',zh:'弹药补给点',props:[],infected:[260],pace:1.2,supply:'ammo'},
 coast:{en:'Coastal debris',zh:'沿海残骸',props:[['rubble',0],['wreck',175]],infected:[85,280],pace:1.2},
 rest:{en:'Clear road',zh:'缓冲路段',props:[],infected:[],pace:1.05}
});
export const CHAPTER_SCORES=[
 ['warm fence salvage rest','wreck barrels fence rest','barrels salvage warm rest','fence horde salvage rest'],
 ['wreck barrels salvage rest','warm barrels rest wreck','wreck checkpoint barrels rest','rubble salvage wreck rest'],
 ['rubble warm salvage rest','pipe barrels ammo rest','rubble horde rest salvage','wreck rubble checkpoint rest'],
 ['rubble wreck rest salvage','pipe rubble ammo rest','wreck rubble horde rest','checkpoint wreck salvage rest'],
 ['checkpoint rubble rest salvage','rubble wreck ammo rest','wreck horde salvage rest','rubble wreck salvage rest'],
 ['fence checkpoint salvage rest','checkpoint horde ammo rest','wreck barrels checkpoint rest','rubble horde salvage rest'],
 ['pipe barrels ammo rest','cargo pipe salvage rest','barrels horde pipe rest','wreck cargo checkpoint rest'],
 ['checkpoint wreck ammo rest','cargo cargo barrels rest','pipe cargo horde rest','wreck checkpoint salvage rest'],
 ['wreck horde ammo rest','rubble wreck barrels rest','pipe horde salvage rest','checkpoint wreck horde rest'],
 ['wreck checkpoint ammo rest','rubble pipe barrels rest','wreck cargo horde rest','checkpoint barrels salvage rest'],
 ['coast wreck salvage rest','checkpoint horde barrels rest','coast rubble ammo rest','cargo coast checkpoint rest'],
 ['checkpoint cargo ammo rest','cargo barrels horde rest','pipe cargo ammo rest','wreck barrels horde checkpoint rest']
].map(row=>row.map(s=>s.split(' ')));
const countFor=(stage,diff)=>Math.max(830,stage.spacing*4.1)/(diff==='nightmare'?1.17:diff==='hard'?1.08:1);
export function compileEncounters(stage,sections,difficulty='normal',assemblies=[]){
 const props=[],infected=[],pickups=[],beats=[];
 const safe=(x,pad=0)=>x>=950+pad&&x<=stage.end-650-pad&&!stage.gaps.some(g=>x>=g.start-950-pad&&x<=g.end+950+pad)&&!(stage.piles||[]).some(p=>Math.abs(p.x-x)<p.width/2+200+pad)&&!assemblies.some(a=>x>=a.x-320-pad&&x<=a.x+600+pad);
 const scores=CHAPTER_SCORES[stage.id]||CHAPTER_SCORES[0];
 for(const s of sections){
  const score=scores[s.id],step=countFor(stage,difficulty);let x=Math.max(1250,s.start+step*.4),i=0;
  while(x+420<s.end-140){
   const name=score[i%score.length],m=MOTIFS[name],center=Math.round(x);
   if(safe(center,400)){
    i++;
    const id=beats.length;beats.push({id,name,x:center,start:center-230,end:center+430,en:m.en,zh:m.zh,section:s.id});
    for(const [kind,dx] of m.props)props.push({kind,x:center+dx,event:id});
    const z=[...m.infected];if(z.length&&difficulty!=='normal')z.push(390);if(z.length&&difficulty==='nightmare')z.push(-95);
    for(const dx of z)infected.push({x:center+dx,event:id,heavy:stage.id>=4&&((id+dx)%7===0)});
    if(m.supply)pickups.push({kind:m.supply,x:center-165,event:id});
   }
   x+=step*m.pace;
  }
 }
 // Replace an accepted beat atomically: no orphaned obstacles or infected.
 function replaceBeat(b,name){const m=MOTIFS[name];for(const list of [props,infected,pickups])for(let i=list.length-1;i>=0;i--)if(list[i].event===b.id)list.splice(i,1);Object.assign(b,{name,en:m.en,zh:m.zh});for(const [kind,dx] of m.props)props.push({kind,x:b.x+dx,event:b.id});const offsets=[...m.infected];if(offsets.length&&difficulty!=='normal')offsets.push(390);if(offsets.length&&difficulty==='nightmare')offsets.push(-95);for(const dx of offsets)infected.push({x:b.x+dx,event:b.id,heavy:false});if(m.supply)pickups.push({kind:m.supply,x:b.x-165,event:b.id})}
 // Preserve a teaching barrel pair even when exclusion zones remove the original motif.
 if(stage.id===0&&!props.some(p=>p.kind==='barrel')){
  const b=beats.find(q=>q.name==='rest'&&q.section>=1)||beats.find(q=>q.name==='warm'&&q.section>=1)||beats.find(q=>q.section>=1);
  if(b)replaceBeat(b,'barrels');
 }
 // Mandatory recovery beat: protect at least one real empty encounter zone.
 if(!beats.some(b=>b.name==='rest')){const b=beats.find(q=>q.section>=1&&q.name==='warm')||beats.find(q=>q.section>=1&&['fence','wreck','rubble','checkpoint','cargo','horde','coast'].includes(q.name));if(b)replaceBeat(b,'rest')}
 // Dedicated supply stations supplement cache motifs. Their cadence stays difficulty-sensitive.
 const interval=stage.supply*(difficulty==='nightmare'?1.65:difficulty==='hard'?1.3:1);
 for(let x=1200,n=0;x<stage.end-500;x+=interval,n++){
  const px=Math.round(x);if(safe(px,30)&&!beats.some(b=>b.name==='rest'&&px>=b.start&&px<=b.end)&&!pickups.some(q=>Math.abs(q.x-px)<400)&&!props.some(q=>Math.abs(q.x-px)<90))pickups.push({kind:n%3===1?'ammo':'canister',x:px,event:null});
 }
 // Dense difficulty scores can generate more cache motifs despite larger station spacing.
 // Cap the combined primary-road supply budget, not just station cadence.
 if(difficulty!=='normal'){
  const reference=compileEncounters(stage,sections,difficulty==='hard'?'normal':'hard',assemblies).pickups.length;
  const limit=Math.max(0,Math.min(reference-1,Math.floor(reference*(difficulty==='hard'?.84:.82))));
  if(pickups.length>limit){pickups.sort((a,b)=>a.x-b.x);const keep=new Set(Array.from({length:limit},(_,i)=>pickups[Math.floor((i+.5)*pickups.length/limit)]));for(let i=pickups.length-1;i>=0;i--)if(!keep.has(pickups[i]))pickups.splice(i,1)}
 }
 return {props,infected,pickups,beats};
}
export function beatAt(beats,x){return beats.find(b=>x>=b.start&&x<=b.end)||null}
