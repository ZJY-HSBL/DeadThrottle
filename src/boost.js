// Matter uses velocity per 60 Hz base step, not metres per second.
export function boostProfile(level=0,vehicle={boost:1}){const n=Math.max(0,Math.min(10,Math.trunc(level)||0));return {level:n,capacity:n?(2+.55*(n-1))*vehicle.boost:0,target:n?Math.min(15.8,(8.8+.69*n)*Math.sqrt(vehicle.boost)):0,acceleration:n?.19+.035*n:0}}
export function boostForce(profile,forwardSpeed,mass,dt=1000/60){if(!profile.level)return 0;const a=Math.max(0,Math.min(profile.acceleration,(profile.target-forwardSpeed)*.19));return mass*a/(dt*dt)}
