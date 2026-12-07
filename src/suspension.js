// Hard limits on axle motion in chassis-local coordinates. The wheel may
// compress or extend, but may not cross the mount or enter the roof.
export function axleTravel(local,mount){return {x:Math.max(mount.x-7,Math.min(mount.x+7,local.x)),y:Math.max(mount.y+15,Math.min(mount.y+30,local.y))}}
