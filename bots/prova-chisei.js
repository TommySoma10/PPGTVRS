/* Chi sei: leader in carica, tu con il tuo nome, deputato che scala, attivista. node bots/prova-chisei.js index.html [N=8] */
const arg=(k,d)=>(process.argv.find(a=>a.startsWith(k+'='))||k+'='+d).slice(k.length+1),N=+arg('N',8),DF=arg('DIFF','easy,norm,hard');
require('../th.js')(process.argv[2]||'index.html',`
let bad=0;const N=${N},ok=(c,t)=>{console.log((c?'OK ':'NO ')+t);if(!c)bad++};
const set=(cid,pid,mode,who,bg,n,diff)=>{SETUP.cid=cid;SETUP.pid=pid;SETUP.mode=mode;SETUP.who=who;SETUP.diff=diff||'norm';SETUP.me154={n:n||'',age:41,bg:bg||'sin'};act('start');initPrel()};
set('IT','PDP','camp','io','tv','Ada Prova');ok(me().leader==='Ada Prova'&&me().age===41&&S.rival.name===C.IT.parties.find(p=>p.id==='PDP').leader&&S.unity<65&&S.screen==='campaign','tu al posto del leader: nome, età, unità '+Math.round(S.unity)+', rivale '+S.rival.name);
set('IT','PDP','now','ldr');ok(me().leader===C.IT.parties.find(p=>p.id==='PDP').leader&&!S.min125,'leader in carica invariato');
set('IT','PDP','now','dep','dir','Ada Prova');{const a=S.min125;ok(a&&a.scal&&S.me==='ZZ'&&S.P.PDP.leader===C.IT.parties.find(p=>p.id==='PDP').leader&&S.P.PDP.ch===C.IT.parties.find(p=>p.id==='PDP').ch&&a.f===17,'deputato: il leader vero resta al suo posto, iscritti '+a.f)}
ok(!/NaN|undefined/.test(renderAI())&&/disabled/.test(renderAI().match(/data-v="congr"[^>]*/)[0]),'schermata pulita, congresso chiuso all’inizio');
const RIS={};let err=[],PM=0;
function gioca(cid,pid,mode,bg,diff,sem){set(cid,pid,mode,'dep',bg,'',diff);const t0=S.t;let w=0,pe=0,voti=0,fuori=0;
 for(let q=0;q<64&&S.min125&&!S.over;q++){let g=0;while(S.modal&&g++<12){const m=S.modal;
   if(m.kind==='cong125'&&!m.res){const o=MIN125.SP().sort((x,y)=>y[2]-x[2])[0];act('d125','disc:'+o[0]);if(S.modal&&/Non è/.test(S.modal.t))pe++}
   else if(m.kind==='scn125'&&!m.res)act('d125','sc:'+(sem?Math.floor(RNG()*2):0));else{if(/voto/.test(m.kk||''))voti++;act('mclose')}
   if(!S.min125){w=1;break}}
  if(!S.min125){w=1;break}const h=render?SC154.screen():'';if(/NaN|undefined/.test(h))err.push(cid+' schermata');
  const a=S.min125;if(a.out)fuori=1;const ord=a.deb?['critica','giro','aula','leale','patto']:['patto','giro','critica','aula','leale'];const dn=computeShares().nat[a.p]<a.v0-.004;let L=ord.filter(k=>k!=='critica'||(dn&&!a.min)).filter(k=>k!=='aula'||!a.out);if(sem)L=Object.keys(MIN125.MV).sort(()=>RNG()-.5);
  for(const k of L)if(S.min125.n>0)act('d125','mv:'+k);
  if(SC154.libero(a)&&MIN125.prob(.06)>=(sem?.25:.5)){act('d125','congr');continue}act('d125','avanti')}
 while(S.modal&&S.modal.res)act('mclose');
 return {w,q:(S.t-t0)/4,pe,voti,fuori,pm:w&&S.gov&&S.gov.pm===S.me?1:0}}
const Q=[['IT','PDP','now'],['DE','SDA','camp'],['UK','CON','now'],['RO','RPN','now'],['CZ1998','COD','camp'],['ES','PSE','now']];
for(const diff of '${DF}'.split(','))for(const sem of [0,1]){let w=0,y=0,pe=0,vo=0,fu=0,pm=0,n=0;for(let r=0;r<N;r++){const q=Q[r%Q.length];try{const x=gioca(q[0],q[1],q[2],['dir','sin','tv','pro','att'][r%5],diff,sem);n++;w+=x.w;if(x.w)y+=x.q;pe+=x.pe;vo+=x.voti;fu+=x.fuori;pm+=x.pm;
   if(x.w){for(let k=0;k<6&&!S.over;k++){S.modal=null;S.queue=[];if(S.screen==='campaign'){act('endweek');continue}if(S.screen==='results'){act('toform');continue}if(S.screen==='formation'){act('propose');continue}const h=(S.gov.pm===S.me?renderGov():renderAI());if(/NaN|undefined/.test(h))err.push(q[0]+' dopo');act('endq')}}}catch(e){err.push(q[0]+' '+e.stack.split('\\n').slice(0,3).join('|'))}}
 console.log(diff,sem?'a caso':'ragionato','arriva alla guida',w+'/'+n,'in anni',(y/Math.max(1,w)).toFixed(1),'congressi persi',pe,'voti',vo,'senza seggio in',fu,'subito premier',pm);RIS[diff+sem]=w/n}
ok(!err.length,'errori '+err.length+' '+err.slice(0,3).join(' ; '));if(RIS.easy0!=null&&RIS.norm0!=null)ok(RIS.easy0>=.7&&RIS.norm0>=.5,'chi gioca bene ci arriva quasi sempre');
set('IT','PDP','now','dep','dir','Ada Prova');act('d125','vai');act('d125','molla154');ok(S.modal&&S.modal.kind==='dopo125'&&S.me==='PDP','lasciare la scalata apre le altre strade');
{let nI=0,nD=0,cit=0;const e2=[];Object.keys(C).filter(k=>!C[k].custom).forEach((k,ix)=>{const c=C[k];if(c.city&&ix%7)return;const p=c.parties.filter(x=>!x.fixed&&(x.seats||0)>=3)[ix%3]||c.parties[0];if(!p)return;
 for(const w of ['io','dep'])for(const m of c.scen?['camp']:['camp','now']){try{set(k,p.id,m,w,'pro','Ada Prova');const L=S.P[w==='io'?S.me:(S.min125||{}).p];if(w==='io'){if(L.leader!=='Ada Prova'||S.rival.name!==p.leader)e2.push(k+' io '+L.leader+' '+S.rival.name);nI++;if(/NaN|undefined/.test(S.screen==='campaign'?renderCampaign():renderGov()))e2.push(k+' io testo')}
  else if(c.city){if(S.min125)e2.push(k+' città');cit++}else{if(!S.min125||L.leader!==p.leader||S.over)e2.push(k+' dep '+(L&&L.leader)+' '+p.leader);nD++;S=JSON.parse(JSON.stringify(S));for(let q=0;q<9&&S.min125;q++){while(S.modal){const a=S.modal;if(a.kind==='scn125'&&!a.res)act('d125','sc:0');else act('mclose')}const h=renderAI()+SC154.panel();if(/NaN|undefined/.test(h))e2.push(k+' dep testo '+h.match(/.{40}(NaN|undefined).{20}/)[0]);act('d125','avanti')}if(!S.min125)e2.push(k+' uscito')}}catch(x){e2.push(k+' '+w+' '+x.stack.split('\\n').slice(0,2).join('|'))}}});
 ok(!e2.length&&nI>40&&nD>40,'tutti i Paesi e gli scenari: con il tuo nome '+nI+', da deputato '+nD+' (salva e ricarica, 9 trimestri), città '+cit+', errori '+e2.length+' '+[...new Set(e2)].slice(0,8).join(' ; '))}
console.log('FALLITE '+bad);
`)
