'use strict';
const assert=require('node:assert/strict');
const test=require('node:test');
const http=require('node:http');
const {once}=require('node:events');
const portal=require('../api/portal');
test('login, malformed attempts, authenticated download and logout',async()=>{
 const zip=Buffer.from('504b0304000000000000000000000000000000000000','hex');
 process.env.PORTAL_PASSWORD='temporary-test-only';
 process.env.PORTAL_SIGNING_KEY='t'.repeat(48);
 process.env.NINJABRAIN_TOOL_ZIP=zip.toString('base64');
 const srv=http.createServer((req,res)=>portal(req,res));srv.listen(0,'127.0.0.1');await once(srv,'listening');
 const base='http://127.0.0.1:'+srv.address().port;
 const get=(u,opts={})=>fetch(base+u,{redirect:'manual',...opts});
 const post=(u,body,cookie)=>get(u,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded',...(cookie?{cookie}:{})},body});
 try{
  let r=await get('/');assert.equal(r.status,200);assert.match(await r.text(),/パスワード/);
  for(const path of ['/download/ninjabrain','/api/portal?op=download&id=ninjabrain'])assert.equal((await get(path)).status,401);
  assert.equal((await post('/login','password=wrong')).status,401);
  r=await post('/login','password=temporary-test-only');assert.equal(r.status,303);assert.equal(r.headers.get('location'),'/');
  const cookie=r.headers.get('set-cookie').split(';')[0];assert.match(r.headers.get('set-cookie'),/Secure; HttpOnly; SameSite=Strict/);
  assert.match(await (await get('/',{headers:{cookie}})).text(),/ニンジャブレインボットのダウンロードツール/);
  assert.equal((await get('/download/ninjabrain',{headers:{cookie:cookie.slice(0,-3)+'xyz'}})).status,401);
  r=await get('/download/ninjabrain',{headers:{cookie}});assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'application/zip');assert.deepEqual(Buffer.from(await r.arrayBuffer()),zip);
  assert.equal((await get('/download/missing',{headers:{cookie}})).status,404);
  r=await post('/logout','',cookie);assert.match(r.headers.get('set-cookie'),/Max-Age=0/);
  delete process.env.PORTAL_PASSWORD;assert.equal((await get('/')).status,503);
 }finally{srv.close();}
});
