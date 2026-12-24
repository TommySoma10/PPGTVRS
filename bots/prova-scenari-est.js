/* Scenari e città di Norvegia, Repubblica Ceca e Romania: node bots/prova-scenari-est.js index.html */
require('../th.js')(process.argv[2]||'index.html',`
let bad=0;const ok=(c,t)=>{console.log((c?'OK ':'NO ')+t);if(!c)bad++};
const SC=['NO1993','NO2021','CZ1998','CZ2006','RO1996','RO2020'];
ok(SC.every(k=>C[k]&&C[k].parties.reduce((a,p)=>a+(p.seats||0),0)===C[k].seats&&C[k].regions.reduce((a,r)=>a+r.seats,0)===C[k].seats),'seggi di partenza e delle regioni giusti in sei scenari');
const eu=k=>{newGame(k,C[k].gov.pm,'now');return [isEU()?1:0,intlIn('nato')?1:0].join('')};
ok(SC.map(eu).join()==='01,01,00,11,00,11','Unione europea e NATO giuste alla partenza: '+SC.map(eu).join());
const go=(k,p,t)=>{newGame(k,p,'now');S.elecT=40;let seen=[];for(let i=0;i<90&&S.t<t;i++){S.elecT=40;S.modal=null;S.queue=[];act('endq');[S.modal,...(S.queue||[])].forEach(m=>{if(m&&(m.id==='eu94'||m.id==='urto97'||/NATO|Unione europea/.test(m.t||'')))seen.push(m.id||m.t)})}return seen};
let a=go('CZ1998','COD',-85);ok(a.some(x=>/NATO/.test(x))&&a.some(x=>/Unione/.test(x))&&isEU()&&intlIn('nato'),'la Repubblica Ceca entra nella NATO nel 1999 e nella UE nel 2004: '+a);
a=go('NO1993','NSP',-124);ok(a.includes('eu94'),'referendum norvegese del 1994');
let y=[0,0,0],N=60;['si','no','zit'].forEach((c,i)=>{for(let r=0;r<N;r++){newGame('NO1993','NAP','now');SC153.vota(c);y[i]+=S.eu94.y/N}});ok(y[0]>y[2]&&y[2]>y[1]&&y[2]>.45&&y[2]<.5,'la parte scelta sposta il voto: '+y.map(v=>(v*100).toFixed(1)).join(' / '));
a=go('RO1996','RPS',-114);ok(a.includes('urto97'),'terapia d’urto al governo');
const m=[0,1].map(k=>{let g=0,i=0,l=0;for(let r=0;r<20;r++){newGame('RO1996','RPS','now');S.elecT=60;SC153.urto(k);for(let q=0;q<20;q++){S.modal=null;S.queue=[];S.elecT=60;econStep();if(q===1)i+=E().i/20;if(q>15)l+=E().g/80}}return [i,l]});ok(m[1][0]>m[0][0]+5&&m[1][1]>m[0][1],'tutto subito: più prezzi oggi ('+m[1][0].toFixed(0)+'% contro '+m[0][0].toFixed(0)+'%), più crescita dopo ('+m[1][1].toFixed(1)+'% contro '+m[0][1].toFixed(1)+'%)');
newGame('RO1996','RCD','now');ok(S.gov.pmn&&S.gov.pmn.t==='ind'&&E().pol<=35&&MON135.D().sym==='lei','premier senza tessera e moneta dell’epoca');
newGame('NO1993','NAP','now');ok(!NO156.card(),'nel 1993 il fondo petrolifero non c’è ancora');newGame('NO2021','NAP','now');ok(/286%/.test(NO156.card()),'nel 2021 il fondo vale 286% del PIL');
const L=k=>{newGame(k,C[k].gov.pm,'now');return LAWS.filter(l=>l.base&&S.passed.includes(l.id)).length};ok(SC.every(k=>L(k)>=6),'leggi proprie in vigore: '+SC.map(L).join());
const T=Object.keys(C).filter(k=>C[k].city&&['NO','CZ','RO'].includes(C[k].cc));let e=[];T.forEach((k,n)=>{try{const ps=C[k].parties.filter(p=>!p.np);newGame(k,ps[n%ps.length].id,'camp');let g=0;while(S.screen==='campaign'&&g++<20){S.modal=null;S.queue=[];act('endweek')}act('toform');for(let h=0;S.screen==='formation'&&h<14;h++){S.modal=null;act('propose')}for(let q=0;q<4&&S.screen!=='over';q++){S.modal=null;S.queue=[];for(const t of ['pan','par','leg','ele','rap','eco']){S.tab=t;if(/NaN|undefined/.test(renderGov()))e.push(k+t)}act('endq')}}catch(x){e.push(k+x.message)}});ok(T.length===45&&!e.length,'45 città giocate, errori '+e.length+' '+e.slice(0,3));
ok(C.OSL.seats===59&&C.PRG.seats===65&&C.BUH.seats===55,'seggi veri di Oslo, Praga e Bucarest');
{let n=0;for(const k in SC153.FUORI){newGame(k,C[k].gov.pm,'now');SC153.FUORI[k].split(' ').forEach(id=>{if(!LAWS.some(l=>l.id===id)||LAWS.some(l=>l.id===id&&lawAvail(l)))n++})}ok(!n,'leggi fuori epoca ancora proponibili: '+n)}
{newGame('RO',C.RO.gov.pm,'now');const f=v=>{const l={};taxFx({...Object.fromEntries(taxItems().map(i=>[i.k,i.n])),...v},l);return l};const a=f({}),c=f({r1:20});ok(/per tutti/.test(a.name)&&Math.abs(a.rev)<.001&&c.rev>.05&&(c.g.imp||0)<0,'Romania: seconda aliquota al 20% rende '+c.rev.toFixed(2)+'% del PIL, «'+a.name+'»')}
console.log('FALLITE '+bad);
`)
