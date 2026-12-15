import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { once } from 'node:events';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { marked } = await import(process.env.MARKED_MODULE || 'marked');
const root = new URL('../', import.meta.url);
const files = new Set(['/README.md','/README.zh-CN.md','/proof/README.md','/proof/README.zh-CN.md']);
const srv = createServer((req,res)=>{
  const path=req.url;
  if(!files.has(path) && !/^\/assets\/(flagship\/)?[a-z0-9_-]+\.(png|webp|jpg)$/.test(path)){
    res.writeHead(404).end();return;
  }
  const bytes=readFileSync(new URL(path.slice(1),root));
  if(files.has(path)){
    res.setHeader('content-type','text/html; charset=utf-8');
    res.end('<style>img{max-width:100%}body{overflow-wrap:anywhere}</style>'+marked.parse(bytes.toString()));
  } else res.end(bytes);
});
srv.listen(0,'127.0.0.1');
await once(srv,'listening');
const origin='http://127.0.0.1:'+srv.address().port;
let browser;
try {
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  for(const width of [375,1280]) {
    const page=await browser.newPage({viewport:{width,height:860}});
    const fail=[];
    page.on('pageerror',error=>fail.push(error.message));
    await page.route('**/*', route => {
      if(new URL(route.request().url()).origin===origin) return route.continue();
      fail.push(route.request().url());return route.abort();
    });
    for(const name of ['README.md','README.zh-CN.md']){
      await page.goto(origin+'/'+name);
      assert.equal(await page.locator('img').evaluateAll(elems=>elems.every(e=>e.naturalWidth>0)),true);
      await page.locator('a[href="./proof/'+name+'"]').click();
      await page.waitForURL(origin+'/proof/'+name);
      const panels=page.locator('details');
      assert.equal(await panels.count(),3);
      for(let i=0;i<3;i++){
        const panel=panels.nth(i);
        assert.equal(await panel.locator('p').first().isVisible(),false);
        await panel.locator('summary').click();
        assert.ok((await panel.innerText()).includes(['41.7','75','60%'][i]));
        assert.ok(await panel.locator('a[href*="/blob/"]').first().isVisible());
      }
      await page.locator('a[href="../'+name+'"]').last().click();
      await page.waitForURL(origin+'/'+name);
      console.log('PASS',width,name,'→ all decisions → profile');
    }
    assert.deepEqual(fail,[]);
    await page.close();
  }
} finally { await browser?.close();srv.close(); }
