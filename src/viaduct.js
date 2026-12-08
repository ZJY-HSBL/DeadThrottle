// Dual-level authored encounters. Distances and elevations are game coordinates.
export const DECK_CATEGORY=4;
export function longGap(stageId,g,index){if(stageId<6||index!==2)return g;const mode=stageId<8?'intact':stageId%2===0?'broken':'fragile';return {...g,end:g.start+55*(24+(stageId-6)*2),mode,depth:210}}
export const isViaduct=g=>Boolean(g?.mode);
export function viaductAt(stage,x){return stage.gaps.find(g=>isViaduct(g)&&x>=g.start-495&&x<=g.end+110)}
export function deckOpening(g,x){return g.mode==='broken'&&x>=g.start+165&&x<g.start+385}
export function fragileDeck(g,x){return g.mode==='fragile'&&x>=g.start+220&&x<g.start+495}
export function laneAt(stage,base,pos,previous='road'){const g=viaductAt(stage,pos.x);if(!g)return 'road';const dy=pos.y-base(pos.x);if(dy>12||previous==='lower')return 'lower';return 'upper'}
export function deckMask(mask,lane){return lane==='lower'?((mask&~DECK_CATEGORY)>>>0):((mask|DECK_CATEGORY)>>>0)}
export function dualEncounters(stage,base,ground){const out=[];for(const g of stage.gaps.filter(isViaduct)){const width=g.end-g.start;for(const lane of ['upper','lower']){const y=lane==='upper'?base:ground;for(const [i,fraction] of [.42,.70,.86].entries()){const x=Math.round(g.start+width*fraction);if(lane==='upper'&&(deckOpening(g,x)||fragileDeck(g,x)))continue;out.push({kind:'infected',lane,x:x-95,y:y(x-95)-34});out.push({kind:'prop',prop:lane==='upper'?(i===1?'barrel':'crate'):(i===1?'barrel':'wreck'),lane,x,y:y(x)});}
const x=Math.round(g.start+width*.58);out.push({kind:'pickup',prop:lane==='upper'?'ammo':'canister',lane,x,y:y(x)-18})}}
return out}
