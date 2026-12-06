// One continuous inland-to-coast evacuation corridor. Game distance uses 10 world px/m.
const rows=[
['Survivor Camp','幸存者营地',2000,[530,520,530,490,540,510,530],285,.23,.10,2400,'#c6a677','camp','sand'],
['Dust Highway','荒漠公路',2800,[530,480,550,430,565,455,530],245,.31,.15,2700,'#c49b64','desert','sand'],
['Dry Riverbed','干涸河谷',3500,[530,585,445,590,400,560,530],215,.42,.20,3000,'#b19a69','river','sand'],
['Black Ridge Road','黑石山道',4200,[530,365,570,380,580,395,530],200,.42,.24,3300,'#94877d','ridge','rock'],
['Broken Bridge Canyon','断桥峡谷',4800,[530,405,575,370,560,445,530],185,.48,.28,3600,'#a68a71','bridge','rock'],
['Foothill Checkpoint','山麓检查站',5500,[530,445,550,420,530,490,530],172,.59,.30,3900,'#9e9e77','checkpoint','road'],
['Industrial Ruins','工业废墟',6000,[530,480,550,440,560,475,530],158,.64,.32,4200,'#849897','factory','oil'],
['Rail Freight Yard','铁路货运场',6500,[530,510,550,470,535,485,530],145,.72,.34,4500,'#8b9391','rail','road'],
['Dead City','沦陷城区',7200,[530,485,565,425,550,475,530],132,.67,.38,4800,'#7a8995','city','road'],
['City Ring Road','城市环线',8000,[530,425,560,390,570,440,530],122,.72,.42,5100,'#8f8990','ring','oil'],
['Coastal Blockade','沿海封锁线',9000,[530,485,550,420,555,480,530],112,.75,.46,5500,'#77959b','coast','road'],
['Final Evacuation Port','最终撤离港',12000,[530,440,560,395,575,435,530],105,.78,.50,6200,'#667789','port','oil']
];
export const MAP_POINTS=[[9,19],[18,36],[28,25],[37,43],[46,24],[54,47],[64,37],[72,52],[81,42],[87,61],[76,75],[91,83]];
export const STAGES=rows.map(([en,zh,meters,heights,spacing,obstacles,heavy,supply,tint,theme,surface],id)=>{const end=185+meters*10;const gaps=id<2?[]:Array.from({length:id<5?2:id<9?3:4},(_,n)=>{const x=Math.round(end*(.23+n*.17)/55)*55;const width=55*(id<4?2:id<9?3:4)+(n%2)*55;return {start:x,end:x+width}});return {id,en,zh,meters,end,heights,spacing,obstacles,heavy,supply,tint,theme,surface,gaps,seed:12+id*719,bonus:350+id*240,pressure:1+id*.065,timeLimit:Math.ceil(meters/8)+180}});
export const DIFFICULTIES={normal:{en:'Normal',zh:'普通',density:1,damage:1,fuel:1,health:1,reward:1,supply:1},hard:{en:'Hard',zh:'困难',density:1.38,damage:1.5,fuel:1.24,health:1.3,reward:1.3,supply:1.3},nightmare:{en:'Nightmare',zh:'噩梦',density:1.75,damage:1.95,fuel:1.48,health:1.65,reward:1.65,supply:1.65}};
export function getStage(id=0){return STAGES[Math.max(0,Math.min(STAGES.length-1,Math.trunc(Number(id)||0)))]}
export function gapAt(stage,x){return stage.gaps.find(g=>x>=g.start&&x<g.end)}
export function baseGround(stage,x){const h=stage.heights;if(x<=650)return h[0];if(x>=stage.end-300)return h.at(-1);const q=(x-650)/(stage.end-950)*(h.length-1),i=Math.min(h.length-2,Math.floor(q)),t=q-i;const base=h[i]+(h[i+1]-h[i])*t*t*(3-2*t);const edge=Math.min(1,(x-650)/250,(stage.end-300-x)/250);return base+edge*(18*Math.sin(x/210+stage.id)+12*Math.sin(x/87)*Math.min(1,stage.id/5))}
export function stageGround(stage,x){const y=baseGround(stage,x);for(const g of stage.gaps){if(x>=g.start-260&&x<g.start)return y- Math.max(0,x-g.start+260)*.30;if(x>=g.start&&x<=g.end)return baseGround(stage,g.start)-78+(x-g.start)/ (g.end-g.start)*(baseGround(stage,g.end)+15-(baseGround(stage,g.start)-78));if(x>g.end&&x<g.end+120)return baseGround(stage,x)+15*(1-(x-g.end)/120)}return y}
export function encounterDensity(stage,x){const t=x/stage.end;return (t>.25&&t<.36)||(t>.63&&t<.75)||t>.88?1.65:1}
export function surfaceAt(stage,x){const t=x/stage.end;return stage.surface==='sand'&&Math.floor(t*9)%3===1?{traction:.64,drag:.00018,kind:'sand'}:stage.surface==='oil'&&Math.floor(t*12)%4===2?{traction:.48,drag:0,kind:'oil'}:{traction:1,drag:0,kind:'road'}}
export function completeStage(save,id,difficulty){if(id>save.unlocked||id<0||id>=STAGES.length)return 0;const k=Object.hasOwn(DIFFICULTIES,difficulty)?difficulty:'normal';const key=id+':'+k;const first=!save.cleared.includes(key);if(first)save.cleared.push(key);save.unlocked=Math.max(save.unlocked,Math.min(STAGES.length-1,id+1));return first?Math.round(STAGES[id].bonus*DIFFICULTIES[k].reward):0}
export function starsFor(win,integrity,fuel){return !win?0:integrity>=65&&fuel>0?3:integrity>=25?2:1}
