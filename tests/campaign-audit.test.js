import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,restore,reward} from '../src/progression.js';
import {STAGES} from '../src/campaign.js';
import {settleRun} from '../src/run-settlement.js';
import {prepareRun} from '../src/campaign-audit-policy.js';

const run=(s,overrides={})=>settleRun(s,{stageId:s.stage,difficulty:s.difficulty,reason:'fuel',distance:300,kills:2,propHits:3,collected:1,integrity:50,integrityMax:100,fuel:0,...overrides});
test('failed run uses actual economy and does not unlock a stage',()=>{
 const s=fresh(),r=run(s);
 assert.equal(r.cash,Math.floor((reward(300,2,0)+12)*1.3));
 assert.equal(s.cash,120+r.cash);assert.equal(s.day,2);assert.equal(s.unlocked,0);assert.equal(s.stageBest[0],300);
 assert.equal(run(s).cash,Math.floor((reward(300,2,300)+12)*1.3));
});
test('first victory advances, awards stars, and cannot repeat its clear bonus',()=>{
 const s=fresh(),r=run(s,{reason:'victory',distance:STAGES[0].meters,integrity:80,fuel:1});
 assert.equal(r.bonus,Math.round(STAGES[0].bonus*1.3));assert.equal(s.stage,1);assert.equal(s.unlocked,1);assert.equal(s.stars[0],3);
 s.stage=0;assert.equal(run(s,{reason:'victory',distance:STAGES[0].meters}).bonus,0);
 assert.deepEqual(restore(JSON.stringify(s)).cleared,s.cleared);
});
test('audit starts untouched and purchases only with earned or initial cash',()=>{
 const s=fresh();assert.equal(prepareRun(s,null),null);assert.equal(s.cash,120);
 const p=prepareRun(s,{reason:'fuel'});assert.ok(p);assert.equal(s.cash,120-p.cost);
 s.cash=0;assert.equal(prepareRun(s,{reason:'stuck'}),null);
});
test('vehicle purchase preserves previous upgrade state and starts new car at zero',()=>{
 const s=fresh();s.cash=2300;s.up.engine=2;s.up.fuel=2;
 const p=prepareRun(s,{win:true,reason:'victory'});assert.equal(p.id,'pickup');assert.equal(s.cash,500);
 assert.equal(s.vehicleUp.hatch.engine,2);assert.equal(s.up.engine,0);
});
