/* more72 — statistiche finali, condivisione e replay, editor dei partiti completo */
(function(){
const wrapModal=h=>`<div class="modal" role="dialog" aria-modal="true"><div class="box">${h}</div></div>`;
const sgn=v=>{const r=Math.round(v*10)/10;return (r>0?'+':'')+fmt1(r===0?0:r)};
const arr=(d,th)=>d>th?'▲':d<-th?'▼':'•';
const cls=(d,th)=>d>th?'ok':d<-th?'ko':'muted';

/* ---------- istantanea di partenza ---------- */
const _ng=newGame;
newGame=function(){
 const r=_ng.apply(this,arguments);
 try{if(S&&S.sat&&!S.preview){S.sat0={...S.sat};S.econ0={g:E().g,u:E().u,i:E().i,def:E().def,debt:E().debt};S.share0={...computeShares().nat};S.seats0={...S.seats};S.t00=S.t}
  applyCustom2()}catch(e){console.log('ng72',e&&e.message)}
 return r;
};

/* ================= 10. STATISTICHE DELLA PARTITA ================= */
function momentRows(){
 const H=S.hist||[];if(H.length<3)return [];
 const d=[];for(let i=1;i<H.length;i++)d.push({i,t:H[i].t,v:(H[i].sh[S.me]||0)-(H[i-1].sh[S.me]||0)});
 const up=[...d].sort((a,b)=>b.v-a.v).slice(0,3).filter(x=>x.v>.002);const dn=[...d].sort((a,b)=>a.v-b.v).slice(0,3).filter(x=>x.v<-.002);
 const why=(t,v)=>window.momentWhy?momentWhy(t,v):'';
 return [...up.map(x=>({...x,s:why(x.t,x.v)})),...dn.map(x=>({...x,s:why(x.t,x.v)}))];
}
function statsCard(){
 const H=S.hist||[];if(H.length<2)return '';
 const last=H[H.length-1].sh;const top=Object.keys(last).filter(p=>S.P[p]&&!S.P[p].np&&!S.P[p].fixed).sort((a,b)=>last[b]-last[a]).slice(0,4);if(!top.includes(S.me))top.push(S.me);
 const labels=H.map(x=>seasonLabel(x.t));
 let h='<div class="card stack" style="max-width:640px;margin-top:12px"><div class="lbl">Bilancio della partita</div><h3>I sondaggi, trimestre per trimestre</h3>'+
  lineChart(top.map(p=>({n:S.P[p].name,c:col(p),v:H.map(x=>(x.sh[p]||0)*100)})),labels,{min:0,fmt:v=>Math.round(v)+'%'});
 const mr=momentRows();
 if(mr.length)h+='<div class="lbl" style="margin-top:6px">Momenti decisivi</div><div class="stack" style="gap:6px">'+mr.map(x=>`<div class="row sp wrapr" style="gap:8px;font-size:14px"><span style="flex:1;min-width:160px"><b>${esc(seasonLabel(x.t))}</b>${x.s?'<br><span class="note">'+esc(x.s)+'</span>':''}</span><span class="mono ${x.v>0?'ok':'ko'}">${x.v>0?'▲':'▼'} ${sgn(x.v*100)} punti</span></div>`).join('')+'</div>';
 if(S.share0&&S.sat0){
  const now=S.over&&S.lastRes&&S.lastRes.nat&&S.lastRes.t===S.t?S.lastRes.nat:computeShares().nat;const rows=[];
  rows.push(['Voti del tuo partito',pct(S.share0[S.me]||0),pct(now[S.me]||0),(now[S.me]||0)-(S.share0[S.me]||0),.003,0,100]);
  if(S.seats0)rows.push(['Seggi',S.seats0[S.me]||0,S.seats[S.me]||0,(S.seats[S.me]||0)-(S.seats0[S.me]||0),3,0,1]);
  if(S.econ0){[['Disoccupazione','u'],['Inflazione','i'],['Deficit','def']].forEach(([n,k])=>{if(S.econ0[k]!=null&&E()[k]!=null)rows.push([n,fmt1(S.econ0[k])+'%',fmt1(E()[k])+'%',E()[k]-S.econ0[k],.1,1,1])})}
  const gd=GROUPS.map(g=>({n:g.name,a:S.sat0[g.id],b:S.sat[g.id],d:S.sat[g.id]-S.sat0[g.id]})).sort((a,b)=>Math.abs(b.d)-Math.abs(a.d)).slice(0,3);
  h+='<div class="lbl" style="margin-top:6px">Dalla partenza a oggi</div><table class="tbl"><thead><tr><th></th><th class="r">Inizio</th><th class="r">Ora</th><th class="r">Δ</th></tr></thead><tbody>'+rows.map(([n,a,b,d,th,inv,pctDelta])=>{const good=inv?-d:d;const dd=pctDelta===100?sgn(d*100)+' pt':n==='Seggi'?(d>0?'+':'')+d:sgn(d);return `<tr><td>${n}</td><td class="r">${a}</td><td class="r">${b}</td><td class="r ${cls(good,th)}">${arr(good,th)} ${dd}</td></tr>`}).join('')+'</tbody></table>';
  h+='<div class="lbl" style="margin-top:6px">I gruppi che sono cambiati di più</div>'+gd.map(g=>`<div class="row sp" style="font-size:14px"><span>${esc(g.n)}</span><span class="mono ${cls(g.d,.5)}">${Math.round(g.a)} → ${Math.round(g.b)}</span></div>`).join('');
 }
 h+=`<div class="row wrapr" style="gap:8px;margin-top:10px"><button class="btn" data-a="shopen">Condividi la partita</button><button class="btn" data-a="rpopen">Rivedi la partita</button></div></div>`;
 return h;
}
const _ro=renderOver;
renderOver=function(){const h=_ro.apply(this,arguments);try{return h+statsCard()}catch(e){return h}};
const _st=stTab;
stTab=function(){const h=_st.apply(this,arguments);try{return h+(typeof h==='string'?'<div class="grid" style="margin-top:12px">'+statsCard()+'</div>':'')}catch(e){return h}};

/* ================= 11. CONDIVISIONE E REPLAY ================= */
function roleText(){
 if(!S.gov)return 'in attesa di un governo';
 if(S.gov.pm===S.me)return CO().pmTitle.toLowerCase()+' in carica';
 if(S.gov.cab.includes(S.me))return 'al governo';if(S.gov.sup.includes(S.me))return 'sostiene il governo';return 'all’opposizione';
}
const RT=s=>window.realText?realText(s):s;
function shareText(){
 const sh=computeShares().nat;const H=S.hist||[];
 return 'Palazzo e Piazza · '+CO().name+'\n'+RT(me().leader)+' · '+RT(me().name)+' ('+roleText()+')\n'+seasonLabel(S.t)+' · sondaggi '+pct(sh[S.me]||0)+' · '+(S.seats[S.me]||0)+' seggi\nPunti storici '+fmt0(careerScore())+(H.length?' · '+H.length+' trimestri registrati':'')+'\n'+(window.REALON&&REALON()?'Vicenda inventata, con nomi reali.':'Partiti e leader di fantasia.');
}
function roundRect(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function shareCanvas(){
 const W=1080,Hh=1350;const cv=document.createElement('canvas');cv.width=W;cv.height=Hh;const x=cv.getContext('2d');
 const dark=themeNow()==='dark';const bg=dark?'#0c131a':'#eaeef2',surf=dark?'#141e28':'#ffffff',ink=dark?'#e4eaf0':'#121c26',mut=dark?'#94a3b1':'#5a6876';
 x.fillStyle=bg;x.fillRect(0,0,W,Hh);
 const pc=col(S.me)||'#0d6b66';x.fillStyle=pc;x.fillRect(0,0,W,22);
 const FD='"Big Shoulders Display","Arial Narrow",Impact,sans-serif',FB='"IBM Plex Sans",system-ui,-apple-system,"Segoe UI",sans-serif',FM='"IBM Plex Mono",ui-monospace,Menlo,monospace';
 x.fillStyle=mut;x.font='500 28px '+FM;x.fillText('SIMULATORE POLITICO',64,92);
 x.fillStyle=ink;x.font='800 120px '+FD;x.fillText('PALAZZO',64,212);x.fillText('E PIAZZA',64,322);
 roundRect(x,64,372,W-128,330,24);x.fillStyle=surf;x.fill();
 x.fillStyle=mut;x.font='500 28px '+FM;x.fillText(CO().name.toUpperCase()+' · '+seasonLabel(S.t).toUpperCase(),104,444);
 x.fillStyle=pc;x.fillRect(104,468,28,28);x.fillStyle=ink;x.font='800 64px '+FD;x.fillText(RT(me().name),148,498);
 x.fillStyle=ink;x.font='400 34px '+FB;x.fillText(RT(me().leader)+' · '+roleText(),104,552);
 const sh=computeShares().nat;
 const stat=(lab,val,xx)=>{x.fillStyle=mut;x.font='500 24px '+FM;x.fillText(lab,xx,606);x.fillStyle=ink;x.font='800 80px '+FD;x.fillText(val,xx,680)};
 stat('SONDAGGI',pct(sh[S.me]||0),104);stat('SEGGI',String(S.seats[S.me]||0),400);stat('PUNTI STORICI',fmt0(careerScore()),660);
 // grafico
 const H=(S.hist||[]).map(h=>(h.sh[S.me]||0)*100);
 roundRect(x,64,742,W-128,430,24);x.fillStyle=surf;x.fill();
 x.fillStyle=mut;x.font='500 24px '+FM;x.fillText('I TUOI SONDAGGI NEL TEMPO',104,796);
 if(H.length>=2){const gx=104,gy=830,gw=W-208,gh=300;const mx=Math.max(...H)*1.15||1;
  x.strokeStyle=dark?'#283645':'#d3dbe3';x.lineWidth=2;for(let i=0;i<=3;i++){const yy=gy+gh-gh*i/3;x.beginPath();x.moveTo(gx,yy);x.lineTo(gx+gw,yy);x.stroke();x.fillStyle=mut;x.font='400 20px '+FM;x.fillText(Math.round(mx*i/3)+'%',gx,yy-6)}
  x.strokeStyle=pc;x.lineWidth=7;x.lineJoin='round';x.beginPath();H.forEach((v,i)=>{const px=gx+gw*i/(H.length-1),py=gy+gh-gh*v/mx;if(i)x.lineTo(px,py);else x.moveTo(px,py)});x.stroke();
  const lx=gx+gw,ly=gy+gh-gh*H[H.length-1]/mx;x.fillStyle=pc;x.beginPath();x.arc(lx,ly,12,0,7);x.fill();
  x.fillStyle=mut;x.font='400 22px '+FM;x.fillText(seasonLabel((S.hist[0]||{}).t),gx,gy+gh+34);const lt=seasonLabel(S.hist[S.hist.length-1].t);x.textAlign='right';x.fillText(lt,gx+gw,gy+gh+34);x.textAlign='left'}
 else{x.fillStyle=mut;x.font='400 30px '+FB;x.fillText('Il grafico comparirà dopo qualche trimestre.',104,900)}
 // chiusura
 x.fillStyle=ink;x.font='600 34px '+FB;x.fillText('Ce la fai a fare meglio?',64,1274);
 x.fillStyle=mut;x.font='400 24px '+FB;x.fillText(window.REALON&&REALON()?'Vicenda inventata, con nomi reali.':'Partiti e leader sono di fantasia.',64,1316);
 return cv;
}
function shareModalHtml(m){
 return `<div class="kick">Condividi</div><h2>La tua partita</h2><p class="note" style="margin:6px 0 10px">Su iPhone tieni premuta l’immagine per salvarla, oppure usa i pulsanti qui sotto.</p>${m.img?`<img src="${m.img}" alt="Riepilogo della partita" style="width:100%;border-radius:8px;border:1px solid var(--line)">`:'<p class="note">Immagine non disponibile in questo browser.</p>'}<div class="row wrapr" style="gap:8px;margin-top:10px"><button class="btn pri" data-a="shsend">Condividi</button><button class="btn" data-a="shcopy">Copia il testo</button><button class="btn" data-a="shdl">Scarica l’immagine</button></div><p class="note" id="shmsg" style="margin-top:8px">${esc(m.msg||'')}</p><pre class="mono" style="white-space:pre-wrap;font-size:12.5px;margin-top:8px;background:var(--raised);padding:8px;border-radius:5px">${esc(shareText())}</pre><button class="btn" data-a="mclose" style="width:100%;margin-top:10px">Chiudi</button>`;
}
function dataToBlob(u){const p=u.split(',');const b=atob(p[1]);const a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new Blob([a],{type:'image/png'})}
function saySh(t){const m=S&&S.modal;if(m&&m.kind==='share')m.msg=t;const e=document.getElementById('shmsg');if(e)e.textContent=t}
async function shSend(){
 const m=S.modal;if(!m||!m.img)return;
 try{const f=new File([dataToBlob(m.img)],'palazzo-e-piazza.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Palazzo e Piazza',text:shareText()});saySh('Condiviso.');return}
  if(navigator.share){await navigator.share({title:'Palazzo e Piazza',text:shareText()});saySh('Condiviso.');return}
 }catch(e){if(e&&e.name==='AbortError')return}
 saySh('La condivisione diretta non è disponibile qui: usa “Copia il testo” o “Scarica l’immagine”.');
}
function shCopy(){let ok=false;const t=shareText();try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).catch(()=>{});ok=true}}catch(e){}
 if(!ok){try{const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();ok=document.execCommand('copy');ta.remove()}catch(e){}}
 saySh(ok?'Testo copiato.':'Copia non riuscita: selezionalo a mano.')}
function dl(name,url){const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove()}
function shDl(){const m=S.modal;if(!m||!m.img)return;try{dl('palazzo-e-piazza.png',m.img);saySh('Immagine scaricata.')}catch(e){saySh('Download non riuscito: tieni premuta l’immagine per salvarla.')}}
function shOpen(){let img=null;try{img=shareCanvas().toDataURL('image/png')}catch(e){console.log('share',e&&e.message)}openModal({kind:'share',img})}
/* replay */
function rpFrame(m){
 const H=S.hist||[];const f=H[Math.min(m.i,H.length-1)];if(!f)return '<p class="note">Nessun dato da rivedere.</p>';
 const ids=Object.keys(f.sh).filter(p=>S.P[p]&&!S.P[p].np&&!S.P[p].fixed).sort((a,b)=>f.sh[b]-f.sh[a]).slice(0,7);if(!ids.includes(S.me))ids.push(S.me);
 const mx=Math.max(...ids.map(p=>f.sh[p]||0),.01);
 const ev=(S.chron||[]).filter(x=>x.t===f.t).slice(-4).map(x=>x.s);
 return `<h3 style="margin:6px 0">${esc(seasonLabel(f.t))}</h3><div class="stack" style="gap:6px">${ids.map(p=>`<div class="row" style="gap:8px"><span style="width:62px;font-size:13px;${p===S.me?'font-weight:600':''}">${esc(lab(p))}</span><div class="meter" style="flex:1;height:14px"><i style="width:${Math.max(1,(f.sh[p]||0)/mx*100)}%;background:${col(p)}"></i></div><span class="mono" style="width:48px;text-align:right;font-size:13px">${pct(f.sh[p]||0)}</span></div>`).join('')}</div>${f.ap!=null?`<p class="note" style="margin-top:8px">Gradimento del governo: ${f.ap}</p>`:''}${ev.length?'<div class="lbl" style="margin-top:8px">Cosa succedeva</div><div class="log" style="max-height:none">'+ev.map(s=>`<div>${esc(s)}</div>`).join('')+'</div>':''}`;
}
let RPT=null;
function rpHtml(m){
 const n=(S.hist||[]).length;
 return `<div class="kick">Replay</div><h2>Rivedi la partita</h2><div id="rp-body">${rpFrame(m)}</div><input type="range" min="0" max="${Math.max(0,n-1)}" value="${m.i}" data-rp="1" style="width:100%;margin-top:10px;accent-color:var(--accent)" aria-label="Trimestre"><div class="row wrapr" style="gap:8px;margin-top:8px"><button class="btn pri" data-a="rpplay">${m.play?'Pausa':'Avvia'}</button><button class="btn" data-a="rpjson">Scarica i dati</button><button class="btn" data-a="mclose">Chiudi</button></div>`;
}
function rpUpdate(){const m=S.modal;if(!m||m.kind!=='replay')return;const b=document.getElementById('rp-body');if(b)b.innerHTML=rpFrame(m);const s=document.querySelector('input[data-rp]');if(s&&+s.value!==m.i)s.value=m.i}
function rpStop(){if(RPT){clearInterval(RPT);RPT=null}}
function rpPlay(){const m=S.modal;if(!m||m.kind!=='replay')return;const n=(S.hist||[]).length;
 if(m.play){m.play=0;rpStop();render();return}
 if(m.i>=n-1)m.i=0;m.play=1;rpStop();RPT=setInterval(()=>{const q=S&&S.modal;if(!q||q.kind!=='replay'){rpStop();return}if(q.i>=n-1){q.play=0;rpStop();render();return}q.i++;rpUpdate()},900);render()}
function rpJson(){try{const o={partito:me().name,leader:me().leader,paese:CO().name,storico:(S.hist||[]).map(h=>({t:seasonLabel(h.t),sondaggi:h.sh,gradimento:h.ap})),cronologia:(S.chron||[]).map(c=>({t:seasonLabel(c.t),testo:c.s}))};
 const u=URL.createObjectURL(new Blob([JSON.stringify(o,null,1)],{type:'application/json'}));dl('palazzo-replay.json',u)}catch(e){}}
if(typeof document!=='undefined')document.addEventListener('input',e=>{if(e.target&&e.target.dataset&&e.target.dataset.rp){const m=S.modal;if(m&&m.kind==='replay'){m.i=+e.target.value;m.play=0;rpStop();const b=document.getElementById('rp-body');if(b)b.innerHTML=rpFrame(m)}}});

/* ================= 12. EDITOR DEI PARTITI COMPLETO ================= */
const _util=util;
util=function(p,g,r){const v=_util(p,g,r);return p.aff?v+(p.aff[g.id]||0):v};
function applyCustom2(){
 if(!S||!S.P)return;const c=loadCustom();let ch_=false;
 Object.keys(c).forEach(id=>{const P=S.P[id];if(!P||typeof c[id]!=='object'||Array.isArray(c[id]))return;
  if(Array.isArray(c[id].pos)&&c[id].pos.length===3){P.pos=c[id].pos.map(x=>clamp(Math.round(x),-10,10));P.fam=famFromPos(P.pos);ch_=true}
  if(c[id].aff){P.aff={...c[id].aff};ch_=true}
  if(typeof c[id].tgt==='number'&&!P.fixed){P.tgt=c[id].tgt;ch_=true}});
 (c.newp||[]).forEach(o=>{const P=S.P[o.id];if(P&&c[o.id]&&Array.isArray(c[o.id].pos))P.pos=c[o.id].pos.map(x=>clamp(Math.round(x),-10,10))});
 if(ch_&&(S.preview||!S.hist||S.hist.length===0)){try{calibrate()}catch(e){}}
}
const AFFN=GROUPS.map(g=>g.id);
function cxHtml(m){
 const ids=S.plist.filter(p=>!S.P[p].fixed&&!S.P[p].np);if(!m.p||!S.P[m.p])m.p=ids.includes(S.me)?S.me:ids[0];const P=S.P[m.p];const c=(loadCustom()[m.p])||{};
 const pos=P.pos;const aff=P.aff||{};
 const sl=(key,i,lab,sub,min,max,step,val,fmt)=>`<div class="sl"><label for="cx-${key}">${lab} <span class="note">${sub}</span></label><span class="d">${fmt(val)}</span><input id="cx-${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-cx="${key}"></div>`;
 let h=`<div class="kick">Personalizza</div><h2>Programma e base elettorale</h2><p class="note" style="margin:6px 0 10px">Sposta le posizioni del partito sui tre assi e scegli quali gruppi sociali lo votano di più. ${S.preview?'La quota di partenza si può cambiare adesso.':'In partita le modifiche valgono da subito; la quota di partenza si cambia dalla schermata iniziale.'}</p><select data-cx="party" style="width:100%;min-height:42px;border:1px solid var(--line);border-radius:5px;padding:6px 8px;background:var(--raised);color:var(--ink);font:inherit;margin-bottom:10px">${ids.map(p=>`<option value="${esc(p)}" ${p===m.p?'selected':''}>${esc(S.P[p].name)} · ${esc(S.P[p].leader)}</option>`).join('')}</select><div class="row" style="gap:8px;margin-bottom:8px">${sym(m.p,true)}<div><b>${esc(P.name)}</b><br><span class="note">${esc(P.fam||'')}</span></div></div>`;
 h+='<div class="lbl">Programma</div><div class="stack" style="gap:6px">'+[0,1,2].map(i=>sl('pos'+i,i,AXES[i],`${AXLAB[i][0]} ↔ ${AXLAB[i][1]}`,-10,10,1,pos[i],v=>(v>0?'+':'')+v)).join('')+'</div>';
 h+='<div class="lbl" style="margin-top:12px">Base elettorale (gruppi che lo votano di più)</div><div class="stack" style="gap:6px">'+GROUPS.map(g=>sl('aff:'+g.id,0,esc(g.name),'',-1.5,1.5,.1,+(aff[g.id]||0).toFixed(1),v=>(v>0?'+':'')+(+v).toFixed(1))).join('')+'</div>';
 if(S.preview||!S.hist.length)h+='<div class="lbl" style="margin-top:12px">Quota di partenza</div><div class="stack" style="gap:6px">'+sl('tgt',0,'Sondaggi iniziali','%',.5,45,.5,+(P.tgt||5).toFixed(1),v=>(+v).toFixed(1)+'%')+'</div>';
 const lg=m.lg||{shape:'circle',txt:(P.ab||lab(m.p)||P.name).slice(0,3).toUpperCase()};m.lg=lg;
 h+=`<div class="lbl" style="margin-top:12px">Genera un simbolo</div><div class="row wrapr" style="gap:8px"><select data-cx="lgshape" style="min-height:40px;border:1px solid var(--line);border-radius:5px;padding:4px 8px;background:var(--raised);color:var(--ink);font:inherit">${[['circle','Cerchio'],['square','Quadrato'],['shield','Scudo'],['star','Stella']].map(([k,n])=>`<option value="${k}" ${lg.shape===k?'selected':''}>${n}</option>`).join('')}</select><input type="text" data-cx="lgtxt" value="${esc(lg.txt)}" maxlength="3" style="width:90px;min-height:40px;border:1px solid var(--line);border-radius:5px;padding:4px 8px;background:var(--raised);color:var(--ink);font:inherit" aria-label="Lettere"><button class="btn sm" data-a="cxlogo">Crea simbolo</button></div>`;
 h+=`<div class="row wrapr" style="gap:8px;margin-top:14px"><button class="btn sm" data-a="cxreset">Ripristina programma e base</button></div><button class="btn pri" data-a="cxback" style="width:100%;margin-top:12px">Fatto</button>`;
 return h;
}
function cxSet(key,val){
 const m=S.modal;if(!m||m.kind!=='cusx')return;const id=m.p;const P=S.P[id];if(!P)return;
 const c=loadCustom();c[id]=c[id]||{};
 if(key==='party'){m.p=val;return}
 if(key.startsWith('pos')){const i=+key.slice(3);const pos=[...(c[id].pos||P.pos)];pos[i]=clamp(Math.round(+val),-10,10);c[id].pos=pos;P.pos=pos.slice();P.fam=famFromPos(P.pos)}
 else if(key.startsWith('aff:')){const g=key.slice(4);const aff={...(c[id].aff||P.aff||{})};aff[g]=+(+val).toFixed(1);if(!aff[g])delete aff[g];c[id].aff=aff;P.aff={...aff}}
 else if(key==='tgt'){c[id].tgt=+val;P.tgt=+val}
 else if(key==='lgshape'){m.lg.shape=val;return}
 else if(key==='lgtxt'){m.lg.txt=String(val).toUpperCase().slice(0,3);return}
 saveCustom(c);
 if(key==='tgt'||(S.preview&&(key.startsWith('pos')||key.startsWith('aff:')))){try{calibrate()}catch(e){}}
}
function drawLogo(shape,txt,color){
 const N=128,cv=document.createElement('canvas');cv.width=cv.height=N;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,N,N);x.fillStyle=color||'#0d6b66';
 if(shape==='circle'){x.beginPath();x.arc(64,64,54,0,7);x.fill()}
 else if(shape==='square'){roundRect(x,14,14,100,100,14);x.fill()}
 else if(shape==='shield'){x.beginPath();x.moveTo(20,16);x.lineTo(108,16);x.lineTo(108,66);x.quadraticCurveTo(108,102,64,118);x.quadraticCurveTo(20,102,20,66);x.closePath();x.fill()}
 else{x.beginPath();for(let i=0;i<10;i++){const r=i%2?26:58,a=-Math.PI/2+i*Math.PI/5;x.lineTo(64+Math.cos(a)*r,66+Math.sin(a)*r)}x.closePath();x.fill()}
 x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='800 '+(txt.length>2?34:42)+'px "Big Shoulders Display","Arial Narrow",Impact,sans-serif';x.fillText(txt,64,shape==='star'?70:66);
 return cv.toDataURL('image/jpeg',.92);
}
if(typeof document!=='undefined')document.addEventListener('change',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.cx;if(!k||!S)return;cxSet(k,e.target.value);render()});
const _npf=newPartyForm;
newPartyForm=function(){const h=_npf.apply(this,arguments);return `<button class="btn" data-a="cxopen" style="width:100%;margin-bottom:10px"><b>Programma e base elettorale</b><span>Posizioni sugli assi, gruppi che lo votano, quota iniziale e simbolo generato</span></button>`+h};

/* ---------- modali e azioni ---------- */
const _rm=renderModal;
renderModal=function(){
 if(S&&S.modal){const m=S.modal;
  if(m.kind==='share')return wrapModal(shareModalHtml(m));
  if(m.kind==='replay')return wrapModal(rpHtml(m));
  if(m.kind==='cusx')return wrapModal(cxHtml(m));
 }
 return _rm.apply(this,arguments);
};
const _act=act;
act=function(a,v){
 if(a==='shopen'){shOpen();render();return}
 if(a==='shsend'){shSend();return}
 if(a==='shcopy'){shCopy();return}
 if(a==='shdl'){shDl();return}
 if(a==='rpopen'){S.modal={kind:'replay',i:0,play:0};render();return}
 if(a==='rpplay'){rpPlay();return}
 if(a==='rpjson'){rpJson();return}
 if(a==='cxopen'){const back=S.preview?'cusprev':'cusopen';S.ui.cxback=back;S.modal={kind:'cusx',p:null};render();return}
 if(a==='cxback'){if(S.preview){S.modal={kind:'custom'};render();return}S.modal=null;act('cusopen');return}
 if(a==='cxreset'){const m=S.modal;if(m&&m.kind==='cusx'){const c=loadCustom();if(c[m.p]){delete c[m.p].pos;delete c[m.p].aff;delete c[m.p].tgt;saveCustom(c)}const o=(CO().parties||[]).find(x=>x.id===m.p)||((c.newp||[]).find(x=>x.id===m.p));if(o){if(o.pos)S.P[m.p].pos=[...o.pos];S.P[m.p].fam=famFromPos(S.P[m.p].pos);if(o.tgt!=null)S.P[m.p].tgt=o.tgt}delete S.P[m.p].aff;if(S.preview){try{calibrate()}catch(e){}}}render();return}
 if(a==='cxlogo'){const m=S.modal;if(m&&m.kind==='cusx'&&m.lg){try{const u=drawLogo(m.lg.shape,m.lg.txt||'?',S.P[m.p].color);setCustom(m.p,'logo',u);setCustom(m.p,'logoW',1)}catch(e){}}render();return}
 return _act.apply(this,arguments);
};
window.UTIL72={statsCard,shareCanvas,shareText,rpFrame,applyCustom2,drawLogo};
})();
