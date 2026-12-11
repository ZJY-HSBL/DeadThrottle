import {reward} from './progression.js';
import {STAGES,DIFFICULTIES,completeStage,starsFor} from './campaign.js';

// Shared by live gameplay and the headless campaign audit. No simulated bonus.
export function settleRun(save,{stageId,difficulty,reason,distance,kills,propHits,collected,integrity,integrityMax,fuel}){
  const stage=STAGES[stageId], win=reason==='victory', day=save.day;
  distance=Math.max(0,Math.min(stage.meters,Math.floor(distance)));
  const prev=save.stageBest[stageId]||0;
  const bonus=win?completeStage(save,stageId,difficulty):0;
  const stars=starsFor(win,integrity/integrityMax*100,fuel);
  if(win)save.stars[stageId]=Math.max(save.stars[stageId]||0,stars);
  const cash=Math.floor((reward(distance,kills,prev)+propHits*4)*DIFFICULTIES[difficulty].reward)+bonus;
  save.stageBest[stageId]=Math.max(prev,distance);
  save.best=Math.max(save.best,distance);
  save.cash+=cash;save.day++;
  if(win)save.stage=Math.min(save.unlocked,stageId+1);
  return {win,reason,distance,kills,cash,day,props:propHits,pickups:collected,stage:stageId,bonus,stars};
}
