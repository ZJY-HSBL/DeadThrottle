import test from 'node:test';import assert from 'node:assert/strict';import {fresh,buy,reward,restore,stats} from '../src/progression.js';
test('purchase is atomic and cannot overspend',()=>{const s=fresh();assert.equal(buy(s,'engine'),true);assert.equal(s.cash,30);assert.equal(buy(s,'engine'),false);assert.equal(s.up.engine,1)});
test('fuel upgrade changes capacity',()=>{const s=fresh();const f=stats(s).fuel;buy(s,'fuel');assert.ok(stats(s).fuel>f)});
test('invalid saves reset and levels clamp',()=>{assert.deepEqual(restore('{'),fresh());assert.equal(restore(JSON.stringify({cash:100,up:{fuel:99}})).up.fuel,10)});
test('reward includes new record bonus',()=>{assert.ok(reward(300,1,100)>reward(300,1,300));assert.equal(reward(0,0,0),0)});