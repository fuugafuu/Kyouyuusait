'use strict';
const repo='Ninjabrain1/Ninjabrain-Bot';
const releases='https://github.com/'+repo+'/releases';
function asset(tag,name,url){
  if(!/^v?\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(tag||''))return null;
  const version=tag.replace(/^v/,'');
  if(name!=='Ninjabrain-Bot-'+version+'.jar'||url!==releases+'/download/'+tag+'/'+name)return null;
  return {version,url};
}
function sorted(rows){
  const map=new Map(rows.filter(Boolean).map(r=>[r.version,r]));
  return [...map.values()].sort((a,b)=>a.version.localeCompare(b.version,'en',{numeric:true})*-1);
}
function parse(upstream){
  return sorted((Array.isArray(upstream)?upstream:[]).slice(0,100).flatMap(r=>{
    if(!r||r.draft!==false||r.prerelease!==false||!Array.isArray(r.assets))return [];
    return r.assets.slice(0,40).map(a=>a&&asset(r.tag_name,a.name,a.browser_download_url));
  }));
}
const fallback=sorted([{"tag":"1.5.2","name":"Ninjabrain-Bot-1.5.2.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.5.2/Ninjabrain-Bot-1.5.2.jar"},{"tag":"1.5.1","name":"Ninjabrain-Bot-1.5.1.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.5.1/Ninjabrain-Bot-1.5.1.jar"},{"tag":"1.5.0","name":"Ninjabrain-Bot-1.5.0.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.5.0/Ninjabrain-Bot-1.5.0.jar"},{"tag":"1.4.3","name":"Ninjabrain-Bot-1.4.3.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.4.3/Ninjabrain-Bot-1.4.3.jar"},{"tag":"1.4.2","name":"Ninjabrain-Bot-1.4.2.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.4.2/Ninjabrain-Bot-1.4.2.jar"},{"tag":"1.4.1","name":"Ninjabrain-Bot-1.4.1.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.4.1/Ninjabrain-Bot-1.4.1.jar"},{"tag":"1.4.0","name":"Ninjabrain-Bot-1.4.0.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.4.0/Ninjabrain-Bot-1.4.0.jar"},{"tag":"1.3.2","name":"Ninjabrain-Bot-1.3.2.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.3.2/Ninjabrain-Bot-1.3.2.jar"},{"tag":"1.3.1","name":"Ninjabrain-Bot-1.3.1.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.3.1/Ninjabrain-Bot-1.3.1.jar"},{"tag":"1.3.0","name":"Ninjabrain-Bot-1.3.0.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.3.0/Ninjabrain-Bot-1.3.0.jar"},{"tag":"1.2.0","name":"Ninjabrain-Bot-1.2.0.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.2.0/Ninjabrain-Bot-1.2.0.jar"},{"tag":"1.1.0","name":"Ninjabrain-Bot-1.1.0.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.1.0/Ninjabrain-Bot-1.1.0.jar"},{"tag":"1.0.1","name":"Ninjabrain-Bot-1.0.1.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.0.1/Ninjabrain-Bot-1.0.1.jar"},{"tag":"1.0.0","name":"Ninjabrain-Bot-1.0.0.jar","url":"https://github.com/Ninjabrain1/Ninjabrain-Bot/releases/download/1.0.0/Ninjabrain-Bot-1.0.0.jar"}].map(a=>asset(a.tag,a.name,a.url)));
let result=fallback,until=0,pending;
async function catalogue(){
  if(process.env.KYOUYUUSAIT_TEST_CATALOG==='1')return fallback;
  if(Date.now()<until)return result;
  if(!pending)pending=(async()=>{
    try{
      const r=await fetch('https://api.github.com/repos/'+repo+'/releases?per_page=40',{headers:{'Accept':'application/vnd.github+json','User-Agent':'Kyouyuusait'},signal:AbortSignal.timeout(2800),redirect:'error'});
      if(!r.ok)throw Error('unavailable');
      const rows=parse(await r.json());if(!rows.length)throw Error('empty catalogue');
      result=rows;until=Date.now()+600000;
    }catch{until=Date.now()+60000;}
    return result;
  })().finally(()=>{pending=null;});
  return pending;
}
module.exports={releases,asset,parse,catalogue};
