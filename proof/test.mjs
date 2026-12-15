import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { checkedBlob, limits, roughCut, rounds } from './replay.mjs';

test('validate bytes before code load, including a one-byte mutation', () => {
  const source=Buffer.from('project engine');
  const digest=createHash('sha256').update(source).digest('hex');
  assert.equal(checkedBlob(source,digest),source);
  assert.throws(()=>checkedBlob(Buffer.from('project enginE'),digest),/refusing/);
});

test('workshop compares only after revealing, also asks about two votes', () => {
  const states=[];
  rounds({peerView:r=>{states.push([r.stage,r.second]);return r;}},
    {compareResponses:()=>({n1:1,n2:1,rows:[{change:0}]})});
  assert.deepEqual(states,[['reveal',[2,1]],['discuss',[2,1]],['reveal',[1,1]]]);
});

test('mismatch must be genuine, unrelated failures should stop the replay', () => {
  assert.throws(()=>roughCut({timeline(){throw new Error('bad input');}}), /bad input/);
});

test('comparison includes the control and both budgets', () => {
  const pairs=[];
  limits({parse:()=>[{id:1},{id:2}],compare:(a,b,t)=>{pairs.push([a.id,b.id,t]);return {reasons:[]};}},'');
  assert.deepEqual(pairs,[[1,2,20],[1,2,60],[1,1,20]]);
});

test('proof pages use identical disclosures and pinned evidence',()=>{
  const data=JSON.parse(readFileSync(new URL('sources.json',import.meta.url)));
  for (const file of ['README.md','README.zh-CN.md']){
    const guide=readFileSync(new URL(file,import.meta.url),'utf8');
    assert.equal(guide.match(/<summary>/g).length,3);
    for(const [repo,pin] of Object.entries(data)) {
      for(const path of Object.keys(pin.files))
        assert.ok(guide.includes('https://github.com/HankGuo/'+repo+'/blob/'+pin.commit+'/'+path));
    }
    for (const [,target] of guide.matchAll(/\]\((\.[^)]+)\)/g)) {
      assert.ok(existsSync(new URL(target,import.meta.url)),target);
    }
    for (const text of ['41.7','75','60%','proof/replay.mjs ..']) assert.ok(guide.includes(text));
  }
});
