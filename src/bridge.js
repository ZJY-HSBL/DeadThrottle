import {isViaduct,deckOpening,fragileDeck} from './viaduct.js';
export const BRIDGE_STEP=55;
const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
export function bypassDepth(g,x){const depth=g.depth||155;if(x<g.start-500||x>g.end+720)return 0;if(x<g.start-20)return depth*smooth((x-g.start+500)/480);if(x<=g.end+170)return depth;return depth*(1-smooth((x-g.end-170)/550))}
export function makePiles(stage){const points=stage.id<2?[.33,.72]:[.19,.47,.78];return points.map((t,i)=>({x:Math.round(stage.end*t/55)*55,width:660,height:Math.min(96,48+stage.id*4+i*5)})).filter(p=>p.x>1600&&p.x<stage.end-1200&&!stage.gaps.some(g=>p.x+p.width/2>g.start-900&&p.x-p.width/2<g.end+900))}
export function pileHeight(p,x){const t=1-Math.abs(x-p.x)/(p.width/2);return p.height*smooth(t)}
export function bridgeSegments(stage,base){return stage.gaps.flatMap((g,index)=>{const start=g.start-495,end=g.end+110,missing=index%2===1;const out=[];for(let x=start;x<end;x+=BRIDGE_STEP){const r=Math.min(x+BRIDGE_STEP,end),center=(x+r)/2;const long=isViaduct(g);if(long?deckOpening(g,center):missing&&center>=g.start)continue;const a=base(x),b=base(r);out.push({x:center,y:(a+b)/2,w:Math.hypot(r-x,b-a)+2,h:16,angle:Math.atan2(b-a,r-x),weak:long?fragileDeck(g,center):center>=g.start&&center<g.end,group:index,long,mode:g.mode||'short'})}return out})}
export function bridgeTick(q,dt){if(q.state==='warning'){q.timer-=dt;if(q.timer<=0){q.state='falling';return 'release'}}else if(q.state==='falling'){q.timer-=dt;if(q.timer<=0){q.state='gone';return 'remove'}}return null}
