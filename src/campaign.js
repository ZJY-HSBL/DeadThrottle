// Authored terrain control points, in normalized route coordinates; distances are game metres.
const rows=[
['Dust Highway','荒漠公路',850, [530,520,490,545,505,530,480,530], 245,.23,.12,1500,'#c49b64'],
['Broken Overpass','断桥引道',1050,[530,520,410,550,430,560,475,530],210,.32,.15,1650,'#b9a38a'],
['Dry Riverbed','干涸河谷',1250,[530,565,455,585,420,555,465,530],180,.35,.18,1800,'#b19a69'],
['Freight Yard','货运场',1400,[530,505,535,510,545,495,525,530],160,.65,.20,1950,'#929789'],
['Quarantine Gate','隔离封锁线',1550,[530,490,540,445,550,500,465,530],145,.58,.27,2100,'#a5a977'],
['Black Ridge','黑石山脊',1700,[530,400,560,380,570,420,490,530],165,.43,.24,2250,'#a58c83'],
['Industrial Ruins','工业废墟',1850,[530,495,555,430,540,490,555,530],135,.68,.30,2400,'#899b9b'],
['Dead City','沦陷城区',2000,[530,515,470,550,460,540,480,530],120,.62,.34,2550,'#85929b'],
['Ash Canyon','灰烬峡谷',2150,[530,590,395,580,365,555,410,530],135,.53,.36,2700,'#aa7961'],
['Military Line','军事封锁区',2300,[530,500,545,470,535,425,565,530],115,.76,.40,2850,'#8b9971'],
['Last Convoy','末日车队',2450,[530,455,555,400,560,450,545,530],105,.70,.44,3000,'#827e91'],
['Final Evacuation','最终撤离',2600,[530,385,585,375,560,410,495,530],95,.77,.48,3200,'#8c777d']
];
export const STAGES=rows.map(([en,zh,meters,heights,spacing,obstacles,heavy,supply,tint],id)=>({id,en,zh,meters,end:185+meters*10,heights,spacing,obstacles,heavy,supply,tint,seed:12+id*719,bonus:220+id*110,pressure:1+id*.035}));
export const DIFFICULTIES={normal:{en:'Normal',zh:'普通',density:1,damage:1,fuel:1,health:1,reward:1,supply:1},hard:{en:'Hard',zh:'困难',density:1.23,damage:1.3,fuel:1.15,health:1.18,reward:1.25,supply:1.24},nightmare:{en:'Nightmare',zh:'噩梦',density:1.48,damage:1.65,fuel:1.3,health:1.38,reward:1.55,supply:1.5}};
export function getStage(id=0){return STAGES[Math.max(0,Math.min(STAGES.length-1,Math.trunc(Number(id)||0)))]}
export function stageGround(stage,x){const h=stage.heights;if(x<=650)return h[0];if(x>=stage.end-300)return h.at(-1);const q=(x-650)/(stage.end-950)*(h.length-1),i=Math.min(h.length-2,Math.floor(q)),t=q-i;return h[i]+(h[i+1]-h[i])*t*t*(3-2*t)}
export function encounterDensity(stage,x){const t=x/stage.end;return (t>.25&&t<.36)||(t>.63&&t<.75)||t>.88?1.55:1}
export function completeStage(save,id,difficulty){if(id>save.unlocked||id<0||id>=STAGES.length)return 0;const k=DIFFICULTIES[difficulty]?difficulty:'normal';const key=id+':'+k;const first=!save.cleared.includes(key);if(first)save.cleared.push(key);save.unlocked=Math.max(save.unlocked,Math.min(STAGES.length-1,id+1));return first?Math.round(STAGES[id].bonus*DIFFICULTIES[k].reward):0}
