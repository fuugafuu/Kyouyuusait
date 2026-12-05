'use strict';
const {createHmac,createHash,timingSafeEqual}=require('node:crypto');
const FILES=[{
 id:'ninjabrain',label:'ニンジャブレインボットのダウンロードツール',
 details:'Windows用。Ninjabrain Botのバージョンを選んで、公式配布元からダウンロードできます。',
 env:'NINJABRAIN_TOOL_ZIP',name:'ninjabrain-bot-tool.zip',suspended:true
}];
const {catalogue}=require('../lib/ninjabrain-catalog.cjs');
function official(rows){
 const choices=rows.map((r,i)=>'<option value="'+r.version+'">'+r.version+(i===0?'（最新）':'')+'</option>').join('');
 return '<article><div class="tag">公式配布 ・ JAR</div><h2>ニンジャブレインボットのダウンロードツール</h2><p>バージョンを選んでボタンを押すと、作者の公式JAR本体（.jar）が直接ダウンロードされます。ZIPではないので展開は不要です。</p><form action="/api/portal" method="get"><input type="hidden" name="op" value="jar"><label for="jar-version">Botのバージョン</label><select id="jar-version" name="version" required>'+choices+'</select><br><button type="submit">公式JARをダウンロード</button></form><a class="guide-jump" href="#guide">↓ ダウンロードしたあとの使い方</a></article>';
}
const GUIDE=`<article id="guide" aria-labelledby="guide-title">
<div class="tag">WINDOWS ・ MINECRAFT JAVA EDITION</div>
<h2 id="guide-title">初めての使い方</h2>
<ol class="steps">
<li><strong>JARを開く</strong><p>Windowsの「ダウンロード」フォルダにある <code>Ninjabrain-Bot-（バージョン）.jar</code> をダブルクリック。ZIPではないので、展開は不要です。小さなBotのウィンドウが開いたら、そのままにします。</p></li>
<li><strong>マイクラをいつもどおり起動する</strong><p>公式ランチャーで <b>Java Edition</b> を起動し、要塞を探したいワールドに入ります。Botは別のアプリなので、ランチャーに追加する必要はありません。</p></li>
<li><strong>エンダーアイを投げて、向きを記録する</strong><p>地上でエンダーアイを手に持って右クリック。投げた場所から動かず、飛んでいる目の中心に照準を合わせ、<kbd>F3</kbd> を押しながら <kbd>C</kbd> を一回押します。マイクラが位置と向きをコピーし、Botがそれを読み取ります。</p></li>
<li><strong>別の場所でもう一度測る</strong><p>最初に目が飛んだ方向に対して横へ移動し、同じ手順でもう一度測ります。Botに要塞の候補が出たら、確率の高い行の <b>XとZ</b> を目安に移動します。候補が割れているときは、別の位置でもう一度測ります。</p></li>
</ol>
<details><summary>JARを開いてもBotが出ない</summary><p>Windowsに対応するJavaが必要です。Javaが入っている場合は、JARがあるフォルダでターミナルを開き、<code>java -jar "Ninjabrain-Bot-1.5.2.jar"</code> を実行します。ファイル名は実際にダウンロードした版に置き換えてください。「java が見つからない」と出る場合はJavaの導入や設定を確認します。セキュリティ警告が出た場合は、無視して実行しないでください。</p></details>
<details><summary>F3＋CでBotに何も出ない</summary><p>Botを起動したまま、チャット欄などを閉じてマイクラのゲーム画面で押します。ノートPCでF3が効かない場合は、<kbd>Fn</kbd> も押してみてください。</p></details>
<p class="ref"><a href="https://github.com/Ninjabrain1/Ninjabrain-Bot#quick-start">作者の公式ガイド</a></p>
</article>`;
const STYLE=`
:root{color-scheme:dark;--bg:#0b1017;--panel:#151e29;--text:#f3f7fc;--sub:#b9c8d9;--green:#99f4c9;--line:#334152}
*{box-sizing:border-box}body{margin:0;min-height:100svh;display:grid;place-items:center;padding:24px;font:16px/1.65 system-ui,sans-serif;background:radial-gradient(ellipse at top left,#162d39,var(--bg) 52%);color:var(--text)}
main{width:min(100%,45rem);padding:clamp(23px,5vw,48px);border:1px solid var(--line);border-radius:26px;background:var(--panel);box-shadow:0 22px 64px #0006}
.brand{font-weight:800;color:var(--green);font-size:.85rem;letter-spacing:.14em}h1{font-size:clamp(1.75rem,6vw,2.65rem);line-height:1.2;margin:.4rem 0 1rem}p{margin:.7rem 0;color:var(--sub)}h2{line-height:1.4;margin:0;font-size:1.13rem}label{display:block;margin:22px 0 6px;font-weight:650}
input,select,button,.button{font:inherit;min-height:48px;border-radius:12px;padding:9px 16px}input,select{border:1px solid var(--line);background:var(--bg);color:var(--text);width:100%}button,.button{border:0;color:#071b13;background:var(--green);cursor:pointer;font-weight:800;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;margin-top:14px}.quiet{color:var(--sub);background:transparent;border:1px solid var(--line);font-weight:600}
a{color:var(--green)}article{padding:20px;border-radius:17px;border:1px solid var(--line);margin:22px 0 0}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #8acbff;outline-offset:3px}.error{color:#ffb7ab}
.steps{padding-left:1.5rem;margin:1.15rem 0}.steps li{padding-left:.35rem;margin:0 0 1.05rem}.steps li::marker{font-weight:750;color:var(--green)}.steps p{margin:.2rem 0}
code{font-size:.91em;overflow-wrap:anywhere}kbd{padding:.02em .32em;border:1px solid var(--line);border-radius:.32em;background:var(--bg);font-family:inherit}
details{border-top:1px solid var(--line);padding:.75rem 0}summary{cursor:pointer;font-weight:650}summary:focus-visible{outline:3px solid #8acbff;outline-offset:3px}.ref{font-size:.9rem}
.guide-jump{display:inline-block;margin-top:.7rem}#guide{scroll-margin-top:1.2rem}.tag{font-size:.75rem;color:var(--green);font-weight:800;letter-spacing:.06em}
`;
function html(body,title='Kyouyuusait'){
 return '<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>'+STYLE+'</style></head><body><main><div class="brand">KYOUYUUSAIT</div>'+body+'</main></body></html>';
}
function send(res,status,body,type='text/html; charset=utf-8'){res.statusCode=status;res.setHeader('Content-Type',type);res.end(body);}
function sig(key,val){return createHmac('sha256',key).update(val).digest('base64url')}
function equal(a,b){const digest=v=>createHash('sha256').update(v).digest();return timingSafeEqual(digest(a),digest(b));}
function signedIn(req,key,pwd){
 const parts=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('__Host-ky_session='))?.slice(18).match(/^(\d{10})\.([\w-]{43})$/);
 if(!parts)return false;
 const until=Number(parts[1]);const now=Math.floor(Date.now()/1000);
 return now<until&&until<=now+43200&&equal(parts[2],sig(key,parts[1]+':'+pwd));
}
function cookie(value,maxAge){return '__Host-ky_session='+value+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+maxAge;}
function redirect(res,location,c){if(c)res.setHeader('Set-Cookie',c);res.setHeader('Location',location);res.statusCode=303;res.end();}
function login(bad=false){
 return html('<h1>ファイル共有</h1><p>共有されたパスワードで入ってください。</p>'+(bad?'<p class="error" role="alert">パスワードが違います。</p>':'')+'<form method="post" action="/login"><label for="password">パスワード</label><input id="password" name="password" type="password" autocomplete="current-password" maxlength="128" required><button type="submit">入る</button></form>');
}
async function form(req){
 if(!String(req.headers['content-type']).startsWith('application/x-www-form-urlencoded'))return null;
 if(typeof req.body==='string')return req.body.length<=1024?new URLSearchParams(req.body):null;
 if(req.body&&typeof req.body==='object')return new URLSearchParams(Object.entries(req.body).filter(([,v])=>typeof v==='string'));
 let data='';for await (const chunk of req){data+=chunk;if(data.length>1024)return null;}return new URLSearchParams(data);
}
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store, max-age=0');
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('X-Robots-Tag','noindex, nofollow');
 res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; form-action 'self' https://github.com https://release-assets.githubusercontent.com https://objects.githubusercontent.com; frame-ancestors 'none'; base-uri 'none'");
 const pwd=process.env.PORTAL_PASSWORD,key=process.env.PORTAL_SIGNING_KEY;
 if(!pwd||!key||key.length<32)return send(res,503,html('<h1>準備中</h1><p>共有サイトの設定がまだ完了していません。</p>'));
 const url=new URL(req.url,'https://example.invalid');
 const param=name=>typeof req.query?.[name]==='string'?req.query[name]:url.searchParams.get(name);
 const route=param('op')||({'/login':'login','/logout':'logout','/':'home','/api/portal':'home'}[url.pathname]||(url.pathname.startsWith('/download/')?'download':'unknown'));
 const isAuthed=signedIn(req,key,pwd);
 if(req.method==='POST'&&req.headers['sec-fetch-site']==='cross-site')return send(res,403,html('<h1>操作できません</h1>'));
 if(route==='login'&&req.method==='POST'){
  const f=await form(req);const supplied=f?.get('password');
  if(!supplied||supplied.length>128||!equal(supplied,pwd))return send(res,401,login(true));
  const until=String(Math.floor(Date.now()/1000)+43200);
  return redirect(res,'/',cookie(until+'.'+sig(key,until+':'+pwd),43200));
 }
 if(route==='logout'&&req.method==='POST')return redirect(res,'/',cookie('',0));
 if(req.method!=='GET'&&req.method!=='HEAD')return send(res,405,html('<h1>操作できません</h1>'));
 if(route==='jar'){
  if(!isAuthed)return send(res,401,login());
  const version=param('version');
  if(!/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(version||''))return send(res,404,html('<h1>このバージョンは見つかりません</h1><p><a href="/">ファイル共有に戻る</a></p>'));
  const selected=(await catalogue()).find(r=>r.version===version);
  if(!selected)return send(res,404,html('<h1>このバージョンは見つかりません</h1><p><a href="/">ファイル共有に戻る</a></p>'));
  return redirect(res,selected.url);
 }
 if(route==='download'){
  if(!isAuthed)return send(res,401,login());
  const id=param('id')||url.pathname.split('/').pop(),file=FILES.find(x=>x.id===id);
  if(file?.suspended)return send(res,410,html('<h1>EXEは配布停止中</h1><p><a href="/">公式JARのダウンロードに戻る</a></p>'));
  if(!file||!process.env[file.env])return send(res,404,html('<h1>ファイルがありません</h1>'));
  const zip=Buffer.from(process.env[file.env],'base64');
  if(zip.length<22||zip.readUInt32LE(0)!==0x04034b50)return send(res,503,html('<h1>ファイルの準備中です</h1>'));
  res.setHeader('Content-Disposition','attachment; filename="'+file.name+'"');
  res.setHeader('Content-Length',String(zip.length));
  return send(res,200,req.method==='HEAD'?undefined:zip,'application/zip');
 }
 if(route!=='home')return send(res,404,html('<h1>ページがありません</h1>'));
 if(!isAuthed)return send(res,200,login());
 const cards=FILES.filter(file=>!file.suspended&&process.env[file.env]).map(file=>'<article><div class="tag">WINDOWS ・ ZIP</div><h2>'+file.label+'</h2><p>'+file.details+'</p><a class="button" href="/download/'+file.id+'">ZIPをダウンロード</a></article>').join('');
 return send(res,200,html('<h1>共有ファイル</h1><p>必要なファイルだけをダウンロードできます。</p>'+(official(await catalogue())+GUIDE+cards)+'<form method="post" action="/logout"><button class="quiet" type="submit">ログアウト</button></form>'));
};
