// Never use a mutable branch, working-tree bytes or a web download as demo code.
// Read only the five approved blobs from full local Git clones. No npm install.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { deepStrictEqual } from 'node:assert';

const data = name => JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'));
const expected = data('./sources.json');
const sources = [
  ['open-meetup','server/src/peer.ts','host.mts'],
  ['open-meetup','client/src/peer.ts','client.mts'],
  ['video-studio','renderer/story.js','story.cjs'],
  ['agent-matrix','web/run-engine.js','engine.cjs'],
  ['agent-matrix','test/paired-runs.json','paired.json'],
];

export function checkedBlob(bytes, digest) {
  if (createHash('sha256').update(bytes).digest('hex') !== digest)
    throw new Error('Unexpected content: refusing to load the module.');
  return bytes;
}

function snapshot(root, tmp) {
  for (const [repo, file, name] of sources) {
    const pin = expected[repo];
    if (!/^[a-f0-9]{40}$/.test(pin.commit)) throw new Error('Invalid pin');
    const bytes = execFileSync('git',
      ['--no-replace-objects','-C',resolve(root,repo),'cat-file','blob',pin.commit+':'+file],
      { timeout: 8000, maxBuffer: 1000000, env: { ...process.env, GIT_NO_LAZY_FETCH:'1', GIT_ALLOW_PROTOCOL:'' } });
    writeFileSync(join(tmp,name), checkedBlob(bytes, pin.files[file]), {flag:'wx', mode:0o600});
  }
}

export function rounds(host, client) {
  const base = {
    id:1, prompt:'Ready?', options:['A','B'], first:[1,3], second:[2,1], stage:'reveal', closed:false,
  };
  const compare = state => client.compareResponses(host.peerView(state));
  const revealed = compare(base);
  return {
    duringDiscussion:compare({...base, stage:'discuss'}),
    first:revealed.n1, second:revealed.n2,
    changeAInPercentagePoints:revealed.rows[0].change,
    secondRoundWithTwoVotes:compare({...base,second:[1,1]}),
  };
}

export function roughCut(story) {
  const planned = [4,6,5], measured = [1,1.25,0.9];
  const shots = planned.map((seconds, i) => ({
    pick: '00000000-0000-4000-b000-00000000000'+i, seconds,
  }));
  const files = shots.map(({pick},i) => ({file:pick+'.webm', seconds:measured[i]}));
  const clips = story.timeline({shots},files).tracks.children[0].children;
  let rejected = false;
  try { story.timeline({shots}, [files[0], files[0], files[2]]); }
  catch (error) {
    if (!error.message.includes('媒体与已选版本不符')) throw error;
    rejected = true;
  }
  return {
    planned, measured, fps:clips[0].source_range.duration.rate,
    frames:clips.map(c => c.source_range.duration.value),
    rejectedStalePick:rejected,
  };
}

export function limits(engine, paired) {
  const [a,b] = engine.parse(paired);
  const review = engine.compare(a,b,20);
  return {
    wallMs:[a.wallMs,b.wallMs], tokens:[a.tokens,b.tokens], errors:[a.errors,b.errors],
    reasonsAt20:review.reasons, reasonsAt60:engine.compare(a,b,60).reasons,
    control:engine.compare(a,a,20).reasons,
  };
}

export async function replay(root) {
  const tmp = mkdtempSync(join(tmpdir(),'hank-proof-'));
  try {
    snapshot(root,tmp);
    const load = name => import(pathToFileURL(join(tmp,name)).href);
    return {
      meetup:rounds(await load('host.mts'),await load('client.mts')),
      video:roughCut((await load('story.cjs')).default),
      agents:limits((await load('engine.cjs')).default,readFileSync(join(tmp,'paired.json'),'utf8')),
    };
  } finally {
    rmSync(tmp,{recursive:true, force:true});
  }
}

if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  if (process.argv.length!==3) {
    console.error('Usage: node proof/replay.mjs <directory containing the three full Git clones>');
    process.exitCode=2;
  } else {
    try {
      const output = await replay(process.argv[2]);
      deepStrictEqual(output, data('./expected.json'));
      console.log(JSON.stringify(output,null,2));
    } catch (error) {
      console.error('Replay incomplete. Check pins, full clones, Node 24+ and expected results.',error.message);
      process.exitCode=1;
    }
  }
}
