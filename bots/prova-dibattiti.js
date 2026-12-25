/* Dibattiti (v166): ogni imprevisto e ogni scelta, dibattiti interi in epoche diverse, niente TV prima del 1955. node bots/prova-dibattiti.js index.html */
require('../th.js')(process.argv[2],`let bad=0,n=0,ev=0,dib=0;const no=x=>{bad++;console.log('NO',x)};const {X,scelte,esito,byId}=TV169;
const go=(k,i)=>{const P=C[k].parties.filter(p=>!p.np&&!p.fixed);newGame(k,P[i%Math.min(4,P.length)].id,'camp')};const ids={};const testo=h=>h.replace(/<[^>]*>/g,' ');
/* interi */
const TY={};for(const k of ['UK1945','IT1948','DE1972','IT1992','IT2008','GR2015','FR2022','US2008','JP2012','CA1993','IT','UK','MI'].filter(k=>C[k]))for(let r=0;r<14;r++){go(k,r);if(r>9)S.t+=6;if(!S.camp){no('niente campagna '+k);break}if(r%2)openDebate();else{const riv=rivalsFor(1);openTV('duel',riv);TV169.prepara(S.modal)}const m=S.modal;if(!m||!m.p9){no('non parte '+k);break}dib++;let g=0;
 m.qs.forEach(q=>{if(!TV169.okQ(DEB[q],q))no('domanda fuori epoca '+k+' '+DEB[q].q)});if(new Set(m.qs).size!==3)no('domande doppie');
 while(S.modal===m&&g++<60){const h=renderModal(),t=testo(h);n++;if(/undefined|NaN|null|\\[object/.test(t))no('testo '+k+' '+m.st+' '+(m.ev9&&m.ev9.id));if(TV169.yr()<1955&&/\\bTV\\b|telecamer|televisi/i.test(t))no('TV prima della TV '+k+' '+(m.ev9&&m.ev9.id)+' '+t.match(/.{0,30}(\\bTV\\b|telecamer|televisi).{0,20}/i)[0]);
  const b=[...h.matchAll(/data-a="(tv[a-z0-9]*)"(?: data-v="([^"]*)")?/g)];if(!b.length){no('senza uscita '+k+' '+m.st);break}const x=b[Math.floor(Math.random()*b.length)];act(x[1],x[2])}
 if(S.modal===m)no('non finisce '+k);m.x9.forEach(e=>{ids[e.id]=(ids[e.id]||0)+1;ev++;if(!e.res)no('imprevisto senza esito '+e.id)});if(m.x9.length<2)no('pochi imprevisti '+k+' '+m.x9.length);TY[k]=(TY[k]||0)+m.x9.length;
 if(!isFinite(m.sc)||!isFinite(S.P[S.me].ch))no('numeri '+k)}
/* ognuno, ogni scelta, molte volte */
const tab=[];X.forEach(x=>{const y=Math.max(x.v0||2005,1946),k=x.id==='fatto'?'IT2008':x.v1&&x.v1<1960?'IT1948':'IT2008';go(k,0);S.t=(Math.min(y+1,x.v1||2050)-2026)*4;if(x.id==='fatto')S.t=-60;const a=[];
 for(let c=0;c<3;c++){let s=0;for(let r=0;r<120;r++){const m={riv:rivalsFor(3),rs:{},sc:0,ev9:{id:x.id,r:rivalsFor(3)[r%3],d:x.d?x.d():null}};if(scelte(m.ev9).length!==3)no('scelte '+x.id);esito(m,c);n++;if(!m.ev9.res||m.ev9.res.length<8||/undefined|NaN/.test(m.ev9.res+x.x(m,m.ev9.r,m.ev9)))no('esito '+x.id+c);if(!isFinite(m.sc)||Math.abs(m.sc)>.5)no('punti '+x.id+c);s+=m.sc}a.push(s/120)}
 tab.push([x.id,...a.map(v=>v.toFixed(2))].join(' '));if(!x.dyn&&Math.max(...a)>.34)no('scelta troppo facile '+x.id+' '+Math.max(...a).toFixed(2))});
console.log('valore medio delle scelte:',tab.join(' | '));const all=tab.flatMap(t=>t.split(' ').slice(1).map(Number));console.log('media di tutte',(all.reduce((a,b)=>a+b,0)/all.length).toFixed(3));
for(const i of ['en2','bk3','ep2','sc3','fl3','di2'])if(evById(i).cond())no('tappa sciolta '+i);
console.log('dibattiti',dib,'imprevisti',ev,'diversi',Object.keys(ids).length,'su',X.length);console.log('dibattiti, controlli:',n,'FALLITE',bad)`);
