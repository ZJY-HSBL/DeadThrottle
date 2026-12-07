// Authored route chapters, in geographical order. Buildings are traversable
// foreground/background structures; overhead collision only, no invisible wall.
const rows=[
[['Repair camp','维修营地','camp','fence'],['Abandoned village','废弃村庄','village','wreck'],['Supply road','补给公路','shed','crate'],['Perimeter breach','营地出口','gate','fence']],
[['Service station','加油站','station','wreck'],['Sand highway','荒漠高速','shed','barrel'],['Traffic blockade','堵塞车队','station','wreck'],['River approach','河谷入口','gate','rubble']],
[['Dry channel','干涸河床','culvert','rubble'],['Waterworks','水利设施','factory','pipe'],['Canyon crossing','峡谷穿越','culvert','rubble'],['Mountain approach','山区入口','shed','wreck']],
[['Mountain road','盘山公路','shed','rubble'],['Mining tunnel','矿山隧道','tunnel','pipe'],['Cliff route','悬崖公路','culvert','rubble'],['Canyon descent','峡谷引道','gate','wreck']],
[['Bridge approach','高架引道','gate','concrete'],['Broken viaduct','断桥群','bridge','rubble'],['Canyon service road','峡谷便道','culvert','wreck'],['Mountain exit','山脉出口','bridge','concrete']],
[['Quarantine camp','隔离营地','camp','fence'],['Inspection lanes','检查通道','gate','barricade'],['Military outpost','军事哨站','gate','wreck'],['Industrial approach','工业区入口','shed','concrete']],
[['Chemical plant','化工厂','factory','pipe'],['Assembly hall','生产车间','warehouse','cargo'],['Tank farm','储罐区','factory','barrel'],['Industrial exit','工业出口','warehouse','wreck']],
[['Rail crossing','铁路道口','gate','wreck'],['Container yard','集装箱区','warehouse','cargo'],['Freight terminal','货运仓库','warehouse','pipe'],['City approach','城市入口','village','wreck']],
[['Commercial street','商业街','village','wreck'],['Residential blocks','居民区','village','rubble'],['Underpass','地下通道','tunnel','wreck'],['Ring road access','环线入口','bridge','barricade']],
[['Elevated road','高架公路','bridge','wreck'],['Road tunnel','隧道','tunnel','concrete'],['Traffic interchange','交通枢纽','bridge','wreck'],['Coastbound highway','沿海引道','gate','barricade']],
[['Coastal road','海岸公路','shed','wreck'],['Military line','军事防线','gate','concrete'],['Sea crossing','跨海大桥','bridge','rubble'],['Port approach','港口入口','warehouse','cargo']],
[['Customs gate','海关检查区','gate','barricade'],['Port warehouse','港口仓库','warehouse','cargo'],['Crane yard','吊机区','factory','pipe'],['Evacuation pier','撤离码头','bridge','wreck']]
];
export function routeSections(stage){const r=rows[stage.id]||rows[0],span=stage.end-185;return r.map(([en,zh,structure,prop],i)=>({id:i,en,zh,structure,prop,start:185+span*i/r.length,end:185+span*(i+1)/r.length}))}
export function sectionAt(sections,x){return sections.find(s=>x>=s.start&&x<s.end)||sections[x<sections[0].start?0:sections.length-1]}
export function nearGap(stage,x,buffer=240){return stage.gaps.some(g=>x>=g.start-buffer&&x<=g.end+buffer)}
export function routeEvents(stage,difficulty='normal'){const sections=routeSections(stage),structures=[],props=[];const density=difficulty==='nightmare'?1.7:difficulty==='hard'?1.35:1;for(const s of sections){const span=s.end-s.start;
for(const fraction of [.16,.44,.72]){const x=Math.round(s.start+span*fraction);if(!nearGap(stage,x,900)&&!(stage.piles||[]).some(p=>Math.abs(p.x-x)<p.width/2+550)&&x>1100&&x<stage.end-750)structures.push({x,w:s.structure==='tunnel'?620:460,kind:s.structure,section:s.id})}
const count=Math.max(3,Math.round(span/2300*density));for(let i=0;i<count;i++){const x=Math.round(s.start+span*(.08+.84*(i+.5)/count));for(let j=0;j<(difficulty==='nightmare'?3:2);j++){const px=x+j*155;if(px>1100&&px<stage.end-500&&!nearGap(stage,px,820)&&!(stage.piles||[]).some(p=>Math.abs(p.x-px)<p.width/2+180))props.push({x:px,kind:j===0?s.prop:(i%2?'crate':'fence')})}}}return {sections,structures,props}}
export function roofGeometry(structure,ground){let min=Infinity;for(let x=structure.x-structure.w/2;x<=structure.x+structure.w/2;x+=20)min=Math.min(min,ground(x));min=Math.min(min,ground(structure.x+structure.w/2));return {x:structure.x,y:min-210,w:structure.w,h:18,clearance:201}}
