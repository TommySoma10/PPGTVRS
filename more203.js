/* ===== v184: gli otto temi di un partito =====
   Due partiti con la stessa linea generale possono pensarla in modo diverso sul clima o sulle tasse.
   Ogni tema parte dai tre assi del partito e poi si sposta secondo la sua famiglia politica e i valori del leader.
   Conta in tre posti: il voto sulle leggi, la voglia di governare insieme, gli elettori quando se ne parla nel dibattito. */
(function(){
/* n nome · a argomento del dibattito (AGENDA) · l argomenti di legge · x asse della legge · m peso dei tre assi · le due parti */
const T=[
 {k:'tas',n:'Tasse',a:0,l:['tax'],x:'e',m:[1,0,0],p:['più tasse ai ricchi','meno tasse']},
 {k:'soc',n:'Stato sociale',a:7,l:['pen','san','cas','fam','spe'],x:'e',m:[1,0,0],p:['più aiuti pubblici','più privato']},
 {k:'lav',n:'Lavoro',a:1,l:['lav'],x:'e',m:[1,0,0],p:['più tutele','più flessibilità']},
 {k:'dir',n:'Diritti civili',a:4,l:['dir'],x:'s',m:[0,1,0],p:['nuovi diritti','tradizione']},
 {k:'sic',n:'Sicurezza',a:3,l:['sic','giu'],x:'s',m:[0,.75,.25],p:['più garanzie','mano dura']},
 {k:'imm',n:'Immigrazione',a:2,l:['imm'],x:'v',m:[0,.3,.7],p:['accoglienza','frontiere chiuse']},
 {k:'mon',n:'Rapporti col mondo',a:5,l:['dif','ban','ist','imp'],x:'v',m:[0,0,1],p:['cooperazione','prima la nazione']},
 {k:'cli',n:'Clima',a:6,l:['ene','amb'],x:'s',m:[.35,.45,.2],p:['prima il clima','prima la produzione']}];
const I=Object.fromEntries(T.map((t,i)=>[t.k,i])),AX={e:0,s:1,v:2};
/* spostamenti per famiglia politica: valgono tutti quelli riconosciuti */
const F=[[/verd|ecolog|ambient/,{cli:-4,imm:-1}],[/social(?!e)|socialist|laburist|comunis|sinistra radical|sindacal|operai/,{lav:-2.5,soc:-1.5}],[/liberal|libertar|riformis/,{tas:2,lav:1.5,dir:-1.5}],[/cristian|cattolic|popolar/,{soc:-2,dir:2}],
 [/nazional|sovran|identit|patriot|destra radical|estrema destra/,{imm:2,mon:1,sic:1}],[/destra social|populis/,{soc:-2,sic:1}],[/agrar|contadin|rural|centrist/,{cli:2.5}],[/conservat/,{sic:1.5,tas:1}],[/europeis/,{mon:-2}],[/region|autonom|indipend|separat/,{tas:1,imm:-.5}],[/animal/,{cli:-4}],[/pensionat/,{soc:-4}],[/pirat|digital/,{dir:-3}]];
const V={eco:{tas:1.5},lav:{lav:-2},soc:{soc:-2},dir:{dir:-1.5},sic:{sic:2.5},amb:{cli:-2.5},eur:{mon:-2.5},sov:{mon:2,imm:1},fam:{dir:2.5},leg:{sic:1},lib:{dir:-2}};
const SP=new WeakMap();
/* sp = quanto il partito si scosta, tema per tema, da quello che direbbe la sua linea generale */
function sp(P){const c=SP.get(P);if(c&&c.f===P.fam&&c.v===P.val&&c.n===(P.val||[]).length&&c.e===P.pos)return c.o;const o=T.map(()=>0),f=String(P.fam||'').toLowerCase(),pos=P.pos||[0,0,0],su=(d,k)=>Object.keys(d).forEach(x=>o[I[x]]+=d[x]*k);
 F.forEach(r=>{if(r[0].test(f))su(r[1],1)});
 (P.val||[]).forEach(v=>{const d=V[v];if(!d)return;/* chi ha l'ambiente o il lavoro tra i suoi valori ma sta dall'altra parte li difende a modo suo */
  su(d,(v==='amb'&&pos[1]>4)||(v==='lav'&&pos[0]>4)||(v==='dir'&&pos[1]>4)||(v==='eco'&&pos[0]<-2)?0:1)});
 for(let i=0;i<o.length;i++)o[i]=clamp(o[i],-5,5);SP.set(P,{f:P.fam,v:P.val,n:(P.val||[]).length,e:P.pos,o});return o}
const di=P=>{const o=sp(P);return T.map((t,i)=>clamp(t.m.reduce((a,m,j)=>a+m*P.pos[j],0)+o[i],-10,10))};
const parte=(i,v)=>Math.abs(v)<1.5?'a metà strada':T[i].p[v<0?0:1];
const vero=p=>!!(S&&S.P&&S.P[p]&&S.P[p].pos&&!S.P[p].np&&!S.P[p].fixed&&p!=='TEC');
/* ---------- le leggi ---------- */
const TL=new Map();
/* di che tema è una legge e da che parte tira: [tema, forza da −1 a 1] */
function tema(l){if(!l||!l.pos||l.elec||l.inst||String(l.id)[0]==='_')return null;const k=LTH.of(l);let i=TL.get(k);if(i===undefined){i=T.findIndex(t=>t.l.includes(k));TL.set(k,i)}if(i<0)return null;const a=l.pos[T[i].x]||0;return Math.abs(a)<1?null:[i,clamp(a/4,-1,1)]}
const K={legge:.4,patto:.9,voto:.011};
const _su=support;support=function(p,l){const s=_su.apply(this,arguments);if(typeof s!=='number'||!vero(p)||(S.vover&&l&&S.vover[l.id]&&p===S.me))return s;const t=tema(l);return t?s+clamp(sp(S.P[p])[t[0]]*t[1]*K.legge,-2,2):s};
/* ---------- governare insieme: conta la distanza sui temi, oltre a quella generale ---------- */
const lont=(p,f)=>{const a=di(S.P[p]),b=di(S.P[f]);return a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0)/a.length};
/* in media zero: chi litiga sui temi è più lontano, chi li condivide più vicino */
const patto=(p,f)=>clamp(-(lont(p,f)-dist(p,f)-1)*K.patto*5/3,-6,6);
const _wi=willing;willing=function(p,f){const w=_wi.apply(this,arguments);return !w||p===f||!vero(p)||!vero(f)?w:clamp(w+patto(p,f),1,100)};
/* ---------- gli elettori: ogni gruppo ha i suoi temi, e pesano di più quando sono caldi ---------- */
const GS={gio:{cli:-3,dir:-1.5,lav:-1},lav:{lav:-3,soc:-1.5},cet:{tas:2,mon:-1},pen:{soc:-3,sic:2},imp:{tas:3,lav:3,cli:1.5},rur:{cli:2,imm:1,soc:-1},stu:{cli:-3,dir:-2,soc:-1},pre:{lav:-3,tas:1.5},dip:{soc:-2.5,lav:-1.5},agr:{cli:4,tas:1}};
const GV={};GROUPS.forEach(g=>GV[g.id]=T.map(t=>(GS[g.id]||{})[t.k]||0));
let wm=null;const caldi=()=>{const q=S.issues;if(!q)return null;let z=0;for(let i=0;i<8;i++)z+=q[i]||0;if(wm&&wm.q===q&&wm.z===z&&wm.a===q[0]&&wm.b===q[4])return wm.w;wm={q,z,a:q[0],b:q[4],w:T.map(t=>z?(q[t.a]||0)*8/z:1)};return wm.w};
/* quanto i temi avvicinano un gruppo a un partito */
const presa=(P,g)=>{const o=sp(P),v=GV[g],w=caldi();let s=0;if(!v)return 0;for(let i=0;i<8;i++)if(v[i]&&o[i])s+=o[i]*v[i]*(w?w[i]:1);return s*K.voto};
/* le partite cominciate prima della 184 tengono i conti di prima sugli elettori: niente salti nei sondaggi */
let nuova=0;const _ut=util;util=function(p,g,r){const u=_ut.apply(this,arguments);return S&&(S.tm203||nuova)&&p&&p.pos&&!p.np&&!p.fixed?u+presa(p,g.id):u};
const _ng=newGame;newGame=function(){nuova=1;try{const r=_ng.apply(this,arguments);if(S)S.tm203=1;return r}finally{nuova=0}};
GUIDE131.push(()=>[['Gli otto temi','Due partiti con la stessa linea possono pensarla in modo diverso su tasse, Stato sociale, lavoro, diritti, sicurezza, immigrazione, rapporti col mondo e clima. Dipende dalla famiglia politica e dai valori del leader: un partito verde è più netto sul clima, uno agrario difende la produzione. I temi contano in tre momenti. Quando si vota una legge su quel tema, il partito è più favorevole o più contrario. Quando si tratta per un governo, chi è lontano sui temi accetta meno volentieri. E quando un tema è caldo nel dibattito, i gruppi sociali che ci tengono si avvicinano a chi la pensa come loro e si allontanano dagli altri.']]);
window.TEMI203={T,sp,di,parte,tema,lont,patto,presa,K,GV};
})();
