import test from 'node:test';import assert from 'node:assert/strict';import {createRunMonitor,evaluateRun} from '../src/failure.js';
const normal={x:185,y:470,vx:0,vy:0,end:22500,integrity:100,nearby:0,upsideDown:false,throttle:false,fuel:10,boost:0,elapsed:0};
function simulate(s,seconds){const m=createRunMonitor();m.progressAnchor=s.x;let reason=null;for(let i=0;i<seconds*60&&!reason;i++)reason=evaluateRun(m,s,1/60);return reason}
test('fuel exhaustion allows coasting and then ends the stopped run',()=>{assert.equal(simulate({...normal,fuel:0,vx:2},5),null);assert.equal(simulate({...normal,fuel:0},3),'fuel');assert.equal(simulate({...normal,fuel:0,boost:2},3),null)});
test('stalled under throttle loses, ordinary idle does not',()=>{assert.equal(simulate({...normal,throttle:true},10),'stuck');assert.equal(simulate(normal,10),null)});
test('nearby infected overrun immobilized vehicle, moving remains safe',()=>{assert.equal(simulate({...normal,nearby:1},5),'overrun');assert.equal(simulate({...normal,nearby:1,vx:3},5),null)});
test('overturned or destroyed vehicle loses, destination wins',()=>{assert.equal(simulate({...normal,upsideDown:true},5),'rollover');assert.equal(simulate({...normal,integrity:0},1),'overrun');assert.equal(simulate({...normal,x:22500},1),'victory')});
