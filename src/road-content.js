export const PROPS=Object.freeze({plank:{w:245,h:12,density:.00048,breakAt:12},crate:{w:40,h:40,density:.0012,breakAt:4.6},barrel:{w:32,h:45,density:.0018,breakAt:8},barricade:{w:66,h:32,density:.0018,breakAt:6.8},concrete:{w:76,h:24,density:.0025,breakAt:Infinity},wreck:{w:102,h:34,density:.0012,breakAt:9},fence:{w:50,h:48,density:.0008,breakAt:3.6},rubble:{w:72,h:25,density:.0028,breakAt:9},pipe:{w:48,h:32,density:.0025,breakAt:10},cargo:{w:92,h:34,density:.0011,breakAt:8}});
export function propKind(v){return v<.43?'crate':v<.70?'barrel':v<.90?'barricade':'concrete'}
export function impactDamage(kind,speed){const p=PROPS[kind];return p&&Number.isFinite(p.breakAt)?Math.max(0,speed-2)/p.breakAt:0}
export function pickupAmount(kind,capacity){return kind==='canister'?Math.min(12,capacity*.22):kind==='ammo'?8:0}
export function advanceGait(phase,dx){return (phase+Math.abs(dx)*Math.PI*2/38)%(Math.PI*2)}
