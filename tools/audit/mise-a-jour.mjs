/* un téléphone qui a l'ancienne version (avec ses données) reçoit la nouvelle : node tools/audit/mise-a-jour.mjs ANCIEN_DIST NOUVEAU_DIST SORTIE */
import http from "node:http"; import {readFileSync, existsSync, mkdtempSync, rmSync, writeFileSync} from "node:fs"; import {join, extname} from "node:path"; import {spawn} from "node:child_process";
const [old, neu, here] = process.argv.slice(2), MT={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".webmanifest":"application/json",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".woff2":"font/woff2"};
let dist=old,cut=false;const srv=http.createServer((q,r)=>{if(cut){r.destroy();return;}const p=decodeURIComponent(new URL(q.url,"http://x").pathname),f=join(dist,p==="/"?"index.html":p);if(!existsSync(f)){r.writeHead(404);r.end();return;}r.writeHead(200,{"content-type":MT[extname(f)]||"application/octet-stream"});r.end(readFileSync(f));}).listen(4327,"127.0.0.1");
const prof=mkdtempSync(join(here,"prof-"));/* dossier du navigateur, effacé à la fin */
const edge=spawn("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",["--headless=new","--remote-debugging-port=9347","--user-data-dir="+prof,"--no-first-run","--mute-audio","about:blank"],{stdio:"ignore"}),W=ms=>new Promise(r=>setTimeout(r,ms));
for(let i=0;i<40;i++){try{await fetch("http://127.0.0.1:9347/json/version");break;}catch{await W(250);}}
let ok=true;const say=(b,t)=>{if(!b)ok=false;console.log((b?"✓ ":"✗ ")+t);};
try{
 const t=await(await fetch("http://127.0.0.1:9347/json/new?about:blank",{method:"PUT"})).json(),ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const m=new Map(),errs=[];
 ws.onmessage=e=>{const d=JSON.parse(e.data);if(d.id){m.get(d.id)?.(d);m.delete(d.id);}else if(d.method==="Runtime.exceptionThrown")errs.push((d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text).slice(0,160));};
 const s=(method,params={})=>new Promise(r=>{m.set(++id,r);ws.send(JSON.stringify({id,method,params}));}),ev=async x=>(await s("Runtime.evaluate",{expression:x,awaitPromise:true,returnByValue:true})).result?.result?.value;
 const wait=async(x,ms=20000)=>{const a=Date.now();while(Date.now()-a<ms){if(await ev(x))return true;await W(100);}return false;},open=async()=>{await s("Page.navigate",{url:"http://localhost:4327/"});await W(300);const r=await wait("!!window.__app");if(!cut)await ev("navigator.serviceWorker.register('sw.js').then(()=>1,()=>0)");return r;};   // l'app ne l'installe pas elle-même sur localhost
 await s("Runtime.enable");await s("Page.enable");await s("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-transparency",value:"no-preference"}]});await s("Page.setDownloadBehavior",{behavior:"deny"});await s("Emulation.setDeviceMetricsOverride",{width:393,height:852,deviceScaleFactor:1,mobile:true});
 await open();
 /* une collection comme celle d'un vrai utilisateur */
 await ev(`(()=>{const al=i=>({id:String(1440000000+i),t:"Disque "+i,a:["Fela Kuti","Air","Tatsuro Yamashita"][i%3],cover:null,year:1970+i,src:"apple"});const S=(k,v)=>localStorage.setItem("ph17:"+k,JSON.stringify(v));
  S("onboarding",{seen:true,at:1,install:"later",tour:"done"});S("lang","fr");S("side",[0,1,2,3,4].map(al));S("owned",[5,6,7].map(al));S("wantv",[8,9].map(al));
  S("log",Array.from({length:40},(_,i)=>({k:"a"+i+"|t"+i,t:Date.now()-i*8e7,a:"Artiste "+i,al:"Album "+i,cover:null,y:1960+i,c:["NG","FR","JP"][i%3],sc:["afrobeat","frenchtouch","citypop"][i%3],g:null})));localStorage.setItem("ph17auth:email","essai@exemple.test");})()`);
 await open();await ev("__app.go('coll')");await W(900);
 const snap="(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^ph17(auth)?:/.test(k))o[k]=localStorage.getItem(k)}return JSON.stringify(o)})()",xp="document.querySelector('.pxp b,.pstat b')?.textContent";
 say(await wait("navigator.serviceWorker.getRegistration().then(r=>!!r?.active)"),"ancienne version installée ("+await ev("[...document.scripts].map(x=>x.src).join().match(/(index|app)[^/]*\\.js/)?.[0]")+")");
 const a=JSON.parse(await ev(snap)),xa=await ev(xp);
 dist=neu;await open();await W(4000);await open();await ev("__app.go('coll')");await W(900);
 const want=readFileSync(join(neu,"index.html"),"utf8").match(/index-[\w-]+\.js/)[0];say((await ev("[...document.scripts].map(x=>x.src).join()")).includes(want),"nouvelle version affichée ("+want+")");
 const b=JSON.parse(await ev(snap)),lost=Object.keys(a).filter(k=>!(k in b)),chg=Object.keys(a).filter(k=>k in b&&a[k]!==b[k]);
 say(!lost.length,Object.keys(a).length+" données d'avant toujours là"+(lost.length?" SAUF "+lost:""));say(!chg.filter(k=>!/resume|set$|daily|seen/.test(k)).length,"contenu identique"+(chg.length?" (réglages réécrits : "+chg+")":""));say(xa===await ev(xp),"XP identique : "+xa+" → "+await ev(xp));
 const shot=await s("Page.captureScreenshot",{format:"jpeg",quality:60});writeFileSync(join(here,"apres.jpg"),Buffer.from(shot.result.data,"base64"));
 say(await wait(`caches.keys().then(async ks=>{for(const k of ks)if((await (await caches.open(k)).keys()).some(r=>r.url.includes("${want}")))return true;return false})`),"nouvelle version gardée sur le téléphone");
 cut=true;srv.closeAllConnections();const z=Date.now();say(await open(),"hors ligne : s'ouvre en "+(Date.now()-z)+" ms");
 say(!errs.length,"aucune erreur"+(errs.length?" : "+errs.join(" | "):""));
}finally{edge.kill();srv.closeAllConnections();srv.close();setTimeout(()=>{try{rmSync(prof,{recursive:true,force:true,maxRetries:8,retryDelay:250});}catch{}process.exit(ok?0:1);},400);}
