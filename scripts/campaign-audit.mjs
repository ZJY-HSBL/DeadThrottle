import {STAGES,DIFFICULTIES} from '../src/campaign.js';
import {makeWorld,STEP} from '../src/physics.js';
import {fresh,stats} from '../src/progression.js';
import {createRunMonitor,evaluateRun} from '../src/failure.js';
import {settleRun} from '../src/run-settlement.js';
import {prepareRun} from '../src/campaign-audit-policy.js';

const difficulty=process.argv[2]||'hard';
if(!Object.hasOwn(DIFFICULTIES,difficulty))throw new Error('Unknown difficulty: '+difficulty);
const save=fresh();save.difficulty=difficulty;
const maxAttempts=12,maxRuns=72;
const reports=[],cleared=[];
let previous=null;
for(const stage of STAGES){
  if(save.stage!==stage.id||save.unlocked<stage.id)break;
  let won=false;
  for(let attempt=1;attempt<=maxAttempts&&reports.length<maxRuns;attempt++){
    const cashBefore=save.cash,purchase=prepareRun(save,previous);
    const config=stats(save),build={vehicle:save.vehicle,up:{...save.up}};
    const w=makeWorld(config,stage,difficulty),m=createRunMonitor();
    m.progressAnchor=w.body.position.x;
    let reason=null,furthest=0,peak=0,steps=0,slow=0;
    try{
      for(;steps<Math.ceil(stage.timeLimit*60)+1&&!reason;steps++){
        const b=w.body,angle=Math.atan2(Math.sin(b.angle),Math.cos(b.angle));
        slow=Math.abs(b.velocity.x)<1.2?slow+STEP/1000:0;
        const near=stage.gaps.some(g=>b.position.x>=g.start-500&&b.position.x<=g.end+80);
        const boost=w.boost>0&&((near&&b.velocity.x<8)||slow>1.5||w.fuel<=0);
        w.update({up:true,boost,left:angle>.22,right:angle<-.22});
        furthest=Math.max(furthest,b.position.x-185);peak=Math.max(peak,b.velocity.x);
        reason=evaluateRun(m,{x:b.position.x,y:b.position.y,vx:b.velocity.x,vy:b.velocity.y,end:w.end,timeLimit:stage.timeLimit,pressureLimit:w.pressureLimit,integrity:w.integrity,nearby:w.nearby,upsideDown:Math.cos(b.angle)<-.35,throttle:w.fuel>0,fuel:w.fuel,boost:w.boost,elapsed:(steps+1)*STEP/1000},STEP/1000);
      }
      const result=settleRun(save,{stageId:stage.id,difficulty,reason:reason||'timeout',distance:furthest/10,kills:w.kills,propHits:w.propHits,collected:w.collected,integrity:w.integrity,integrityMax:w.integrityMax,fuel:w.fuel});
      const report={stage:stage.id+1,attempt,build,cashBefore,purchase,...result,stage:stage.id+1,cashAfter:save.cash,total:stage.meters,seconds:Math.round(steps/60),peakKmh:Math.round(peak*21.6),fuel:Math.round(w.fuel),boost:Math.round(w.boost),integrity:Math.round(w.integrity),stopX:Math.round(w.body.position.x),stopY:Math.round(w.body.position.y),stopAngle:Number(w.body.angle.toFixed(2)),nearbyProps:w.obstacles.filter(o=>!o.plugin.road.broken&&Math.abs(o.position.x-w.body.position.x)<180).map(o=>({kind:o.plugin.road.kind,dx:Math.round(o.position.x-w.body.position.x)})),nearbyBridge:w.bridges.filter(q=>Math.abs(q.x-w.body.position.x)<200).map(q=>({dx:Math.round(q.x-w.body.position.x),state:q.state}))};
      reports.push(report);previous=result;console.log(JSON.stringify(report));
      if(result.win){cleared.push(stage.id+1);won=true;break;}
    }finally{w.dispose();}
  }
  if(!won)break;
}
console.log('CAMPAIGN_AUDIT_SUMMARY '+JSON.stringify({difficulty,cleared,total:STAGES.length,runs:reports.length,cash:save.cash,owned:save.owned,vehicle:save.vehicle,up:save.up,blockedStage:cleared.length===STAGES.length?null:cleared.length+1,limits:{maxAttempts,maxRuns}}));
if(cleared.length!==STAGES.length)process.exitCode=1;
