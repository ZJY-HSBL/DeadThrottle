// Camera is display-only: never mutates the world or changes the physics step.
export const VIEW={w:1280,h:720};
const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
export function cameraTarget(body,ground,end){const {x,y}=body.position,v=body.velocity||{x:0,y:0};const look=clamp(v.x*5,0,110),ahead=ground(x+180+look);const focusY=clamp(y*.82+(ahead-60)*.18, y-40,y+40);return {x:clamp(x-(365-look),0,Math.max(0,end-900)),y:clamp(focusY-405,-170,240)}}
export function followCamera(previous,target,dt=1/60){const a=1-Math.exp(-Math.max(0,Math.min(.1,dt))*5.2),b=1-Math.exp(-Math.max(0,Math.min(.1,dt))*7);return {x:previous.x+(target.x-previous.x)*a,y:previous.y+(target.y-previous.y)*b}}
export function routeFraction(x,end){return clamp((x-185)/Math.max(1,end-185),0,1)}
