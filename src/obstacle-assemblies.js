// Authored encounter layouts. All dimensions are game-world pixels.
// Ramp planks and supports are separate dynamic bodies; the approach end has a breakaway hinge. No hidden collision slope.
export const ASSEMBLY_TYPES=['ramp','crate-stack','wreck-stack'];
export function assemblyLayouts(stage,ground){
 const out=[],end=stage.end;
 const planned=stage.id<2?[[.14,'ramp'],[.57,'crate-stack']]:[[.13,'ramp'],[.39,'crate-stack'],[.69,'wreck-stack'],[.84,'ramp']];
 for(const [fraction,kind] of planned){
  for(const offset of [0,550,-550,1100,-1100,1650,-1650]){
   const x=Math.round(end*fraction+offset);if(x<1500||x+650>end-800||out.some(a=>Math.abs(a.x-x)<1200))continue;
   if(stage.gaps.some(g=>x+650>g.start-950&&x-400<g.end+950)||(stage.piles||[]).some(p=>x+650>p.x-p.width/2-200&&x-400<p.x+p.width/2+200))continue;
   const base=ground(x);if([0,40,100,180,240,300,360,420].some(dx=>Math.abs(ground(x+dx)-base)>30))continue;
   if(Math.abs(ground(x+240)-ground(x))>25)continue;
   out.push({id:out.length,kind,x});break;
  }
 }
 return out;
}
export function assemblyParts(layout,ground){
 const {x,kind}=layout;
 if(kind==='ramp'){
  const right=x+245,h=stageSupportHeight(layout),w=58,top=ground(right)-h;
  // Plank bottom face connects the road to the support's top.
  const a={x,y:ground(x)-2},b={x:right+10,y:top-2},angle=Math.atan2(b.y-a.y,b.x-a.x),len=Math.hypot(b.x-a.x,b.y-a.y),thick=12;
  const mid={x:(a.x+b.x)/2+Math.sin(angle)*thick/2,y:(a.y+b.y)/2-Math.cos(angle)*thick/2};
  return [{role:'support',kind:'crate',x:right,y:ground(right)-h/2-1,w,h,density:.00085},{role:'deck',kind:'plank',...mid,w:len,h:thick,angle,density:.00048}];
 }
 if(kind==='crate-stack'){const h=30,w=52,y=ground(x);return [{role:'base',kind:'crate',x,y:y-h/2-1,w,h,density:.0008},{role:'top',kind:'crate',x:x+5,y:y-h*1.5-2,w,h,density:.00065},{role:'base',kind:'crate',x:x+95,y:ground(x+95)-h/2-1,w,h,density:.00085}]}
 const w=120,h=27,y=ground(x);return [{role:'base',kind:'wreck',x,y:y-h/2-1,w,h,density:.0007},{role:'base',kind:'wreck',x:x+116,y:ground(x+116)-h/2-1,w,h,density:.00075},{role:'top',kind:'wreck',x:x+62,y:Math.min(y,ground(x+116))-h*1.5-2,w,h,density:.0006}];
}
function stageSupportHeight(layout){return layout.id===0?32:44}
export function supportFailed(support,original){return support.plugin.road.broken||Math.abs(support.position.x-original.x)>support.plugin.road.w*.42||Math.abs(support.angle-original.angle)>.30||Math.abs(support.position.y-original.y)>support.plugin.road.h*.55}
export function inAssemblyZone(layouts,x){return layouts.some(a=>x>=a.x-290&&x<=a.x+570)}

// A ramp hinge is not a permanent pole joint. A steep deck must release.
export function steepPlank(angle){return Math.abs(Math.sin(angle))>Math.sin(.58)}
export function plankWearRate(angle,force,armor){return steepPlank(angle)?1.8+Math.max(0,force)*14+Math.max(0,armor)*.09:0}
