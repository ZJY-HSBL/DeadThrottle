export const VEHICLES=[
{id:'hatch',en:'Scrap Hatchback',zh:'废旧轿车',price:0,mass:1,power:1,tank:1,grip:1,armor:0,boost:1,ammo:1,wheelbase:55,radius:23,bodyW:164,bodyH:43},
{id:'pickup',en:'Iron Pickup',zh:'铁甲皮卡',price:1800,mass:1.26,power:1.48,tank:1.38,grip:1.16,armor:1.5,boost:1.05,ammo:1.15,wheelbase:65,radius:27,bodyW:190,bodyH:46},
{id:'buggy',en:'Ridge Runner',zh:'山脊越野战车',price:4200,mass:1.10,power:1.65,tank:1.5,grip:1.42,armor:.6,boost:1.45,ammo:1,wheelbase:66,radius:30,bodyW:186,bodyH:38},
{id:'interceptor',en:'Interceptor',zh:'防暴追击车',price:7800,mass:1.35,power:1.9,tank:1.55,grip:1.18,armor:2.5,boost:1.35,ammo:1.3,wheelbase:67,radius:25,bodyW:194,bodyH:47},
{id:'truck',en:'Convoy Breaker',zh:'重装运输卡车',price:14500,mass:2.05,power:2.35,tank:2.25,grip:1.25,armor:5,boost:1.25,ammo:1.8,wheelbase:79,radius:32,bodyW:228,bodyH:56},
{id:'siege',en:'Siege Engine',zh:'终局装甲战车',price:26000,mass:2.55,power:3.2,tank:2.65,grip:1.38,armor:7,boost:1.7,ammo:2.2,wheelbase:85,radius:34,bodyW:244,bodyH:62}];
export function getVehicle(id){return VEHICLES.find(v=>v.id===id)||VEHICLES[0]}
export function selectVehicle(save,id){const v=VEHICLES.find(v=>v.id===id);if(!v)return false;if(!save.owned.includes(id)){if(save.cash<v.price)return false;save.cash-=v.price;save.owned.push(id)}save.vehicleUp??={};save.vehicleUp[save.vehicle]=save.up;save.vehicle=id;save.up=save.vehicleUp[id]??=Object.fromEntries(Object.keys(save.up).map(k=>[k,0]));return true}
