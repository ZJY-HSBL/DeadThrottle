// Timers use simulation seconds, never wall-clock time.
export function createRunMonitor(){return {stopped:0,stuck:0,overturned:0,pressure:0,progressAnchor:0}}
export function evaluateRun(m,s,dt){
 if(s.x>=s.end)return 'victory';
 if(!Number.isFinite(s.x)||!Number.isFinite(s.y)||s.y>900||s.x< -300)return 'wreck';
 if(s.integrity<=0)return 'overrun';
 const slow=Math.abs(s.vx)<.55&&Math.abs(s.vy)<.85;
 m.stopped=slow?m.stopped+dt:0;
 const progress=s.x-m.progressAnchor;
 if(progress>35){m.progressAnchor=s.x;m.stuck=0}
 else if(s.throttle&&Math.abs(s.vx)<1.2)m.stuck+=dt;
 else if(!s.throttle)m.stuck=Math.max(0,m.stuck-dt*.5);
 m.overturned=s.upsideDown&&slow?m.overturned+dt:0;
 m.pressure=s.nearby>0&&Math.abs(s.vx)<1.2?m.pressure+dt:Math.max(0,m.pressure-dt*2);
 if(m.pressure>=(s.pressureLimit??4.5))return 'overrun';
 if(m.overturned>=4)return 'rollover';
 if(s.fuel<=0&&s.boost<=0&&m.stopped>=2.2)return 'fuel';
 if(m.stuck>=9)return 'stuck';
 if(s.elapsed>=(s.timeLimit??240))return 'timeout';
 return null;
}
