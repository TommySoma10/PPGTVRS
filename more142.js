/* ===== v152: effetti controllati ed emendamenti pensati per ogni tipo di legge ===== */
(function(){
const BY=new Map(LAWS.map(l=>[l.id,l]));
const law=id=>BY.get(id)||LAWS.find(x=>x.id===id);
const TH=l=>LTH.of(l);
const nz=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'`]/g,' ');

/* ---------- 1. effetti sbagliati corretti ---------- */
const FIX={
 cIT_tosap:{rev:-.006},
 amnistia:{g:{gio:1,stu:1.5,cet:.5,pen:-2,rur:-3}},
 zucchero:{g:{lav:-1,pen:-1,imp:-1,cet:1.5,gio:.5}},
 cBE_taxes:{g:{lav:-2,cet:-3,imp:-2,pre:1.5,dip:1}},
 finpartiti:{cost:.005},
 br_UK4:{g:{gio:4,stu:4,imp:3,cet:3,rur:-4,pen:-4,lav:-1},pos:{e:0,s:-1,v:-7},cost:.3,d:'Il Regno Unito chiede di rientrare nell’Unione: torna il mercato unico, tornano anche il contributo al bilancio europeo e la libera circolazione.'},
 br_SE4:{d:'Abroga l’aliquota del 25%: l’imposta resta, ma scende al 20%.'},
 br_JP1:{rev:-2.2,d:'Abroga l’aumento al 10%: l’imposta resta, ma torna al 5%.'},
 br_CH3:{rev:-3.2,g:{pre:3,lav:3,pen:2,imp:1,dip:-3},d:'Abolisce del tutto l’imposta sul valore aggiunto: alla Confederazione mancano circa 3 punti di PIL l’anno.'},
 nato:{d:'Il traguardo fissato dai Paesi NATO, da raggiungere in cinque anni.'}
};
Object.entries(FIX).forEach(([id,o])=>{const l=law(id);if(l)Object.assign(l,o)});
/* le grandi prestazioni non spariscono dall’oggi al domani: il risparmio scritto è solo la parte immediata */
LAWS.forEach(l=>{if(l.rep&&(l.cost||0)<=-.6&&!/già in corso/.test(l.d||''))l.d=(l.d||'')+' Vale per il futuro: le prestazioni già in corso restano, perciò il risparmio immediato è solo una parte della spesa.'});

/* i calcolatori usavano, per i Paesi aggiunti dopo, numeri rimasti a misura della Germania o del Regno Unito */
const EDU={US:[19,24,11000],JP:[3.6,6.1,3600],CA:[2.2,2.5,7000],CH:[.28,.56,1400],NO:[.3,.64,0],CZ:[1.4,1.35,0],BR:[1.35,47,0],KR:[2.9,5.1,5900],AR:[2.1,11.8,0],AU:[1.05,2.3,11000],NZ:[.17,.35,7800],AL:[.11,.34,1000],SM:[.001,.0036,900],LU:[.008,.11,800],IS:[.02,.066,500],AD:[.002,.011,900],MT:[.018,.062,400],RO:[2.8,2.9,0],SE:[.36,.75,0],DK:[.29,.45,0],FI:[.3,.36,0],AT:[.4,.36,40],BE:[.52,.78,1000],IE:[.25,.55,3000]};
Object.entries(EDU).forEach(([c,[u,p,f]])=>{const d=CAL2[c],k=CALD[c];if(!d)return;d.ust=u;d.pup=p;if(c!=='JP')d.fee=f;const uk=c==='US'||c==='CA',r=d.pop/(uk?68:84);if(k&&k.pMin)k.pMin=+(k.pMin*r).toFixed(3);if(d.rt)d.rt=+(d.rt*r).toFixed(2)});
/* accorciare le attese costa visite ed esami, non tutto l’ospedale */
healthModel=(f=>function(id,v,lv){const m=f(id,v,lv);if(id==='attese'){m.cost*=.36}return m})(healthModel);
/* Germania: senza la legge il livello scenderebbe verso il 46,5%. Prima la garanzia al 48% risultava un taglio e scontentava i pensionati */
if(typeof pensModel==='function'){pensModel=(f=>function(id,v,lv){return f(id,id==='de_rente'&&v?{...v,liv:(v.liv||48)+1.5}:v,lv)})(pensModel);
 AMD.de_rente.post=(v,l)=>{const m=pensModel('de_rente',v,l.lv);l._calc=bn2pct(m.b);const x=Math.max(0,(v.liv||48)-46.5);addG(l,{pen:1.8*x,lav:x,gio:-.7*x,imp:-.7*x})}}
/* la spesa militare di partenza è quella del bilancio del Paese, una sola per tutte le leggi */
defModel=(f=>function(v){try{const b=CO().spend.dif;if(b>0)DEFB[CID()]=+b.toFixed(2)}catch(e){}return f(v)})(defModel);

/* ---------- 2. voci corrette ---------- */
const IT=(id,k)=>{const A=AMD[id];return A&&A.it.find(x=>typeof k==='string'&&x.k===k||k instanceof RegExp&&k.test(x.nm))};
const set=(id,k,o)=>{const it=IT(id,k);if(!it){(window.AMD142_MISS=window.AMD142_MISS||[]).push(id+':'+k);return}Object.assign(it,o)};
const P=s=>{const e={g:{},pos:{}};s.split(/\s+/).filter(Boolean).forEach(t=>{const m=t.match(/^([A-Za-z]+)([+-]?[.\d]+)$/);if(!m)return;const k=m[1],v=+m[2];if(k==='c')e.cost=v;else if(k==='r')e.rev=v;else if(k==='C')e.fc=v;else if(k==='R')e.fr=v;else if(k==='soft')e.soft=v;else if(k==='gp')e.x={gpot:v};else if(k==='e'||k==='s'||k==='v')e.pos[k]=v;else e.g[k]=v});return e};
set('gpa',/già nati/,{nm:'Riconoscimento dei figli già nati'});
set('gpa',/Altruistica/,{nm:'Consentita solo la forma altruistica, senza compenso'});
set('ricfam',/Tempo massimo/,{e:P('rur+.06 pen+.05 gio-.05 stu-.05')});
set('ricfam',/reddito più basso/,{e:P('gio+.3 stu+.2 rur-.4 pen-.3 v-.4')});
set('ricfam',/genitori/,{e:P('gio+.2 lav+.2 rur-.4 pen-.2 v-.4 c.0005')});
set('ordini',/tirocinio/,{e:P('gio-.4 stu-.4 cet+.3')});
set('votostranieri',/residenza/,{e:P('pen+.15 rur+.12 gio-.12 stu-.12 v+.15')});
set('microplastiche',/adeguamento/,{e:P('imp+.3 cet-.25 gio-.2')});
set('sorteggiocsm',/mandato/,{e:P('dip+.15 cet-.15')});
set('comunitaen',/Soglia dei comuni/,{nm:'Ammessi anche i comuni medi, non solo i piccoli'});
set('rsa',/Tetto alla retta/,{n:2200,d:2200,e:P('pen-.0015 lav-.001 c-.00003')});
set('olimpiadi',/^Sede/,{nm:'Gare diffuse in più città, non in una sola',tg:1,d:0,n:undefined,min:undefined,max:undefined,step:undefined,u:undefined,e:P('rur+.5 cet+.2 C+.05')});
set('altavelS',/Tracciato/,{nm:'Tracciato interno, più lungo ma vicino a più paesi',tg:1,d:1,n:undefined,min:undefined,max:undefined,step:undefined,u:undefined});
set('lisaero',/^Sede/,{nm:'A Santarém invece che ad Alcochete: costa meno, ma è più lontano',tg:1,d:0,n:undefined,min:undefined,max:undefined,step:undefined,u:undefined,e:P('rur+.4 cet-.4 c-.02')});
set('ricercat',/Ricercatori assunti/,{e:P('stu+.00012 gio+.00005 gp.0000003 c.000008')});
set('giustiziaonline',/Assunzioni/,{e:P('dip+.03 cet+.01 gp.0001 c.0004')});
set('tirocini',/Compenso/,{n:0,e:P('gio+.0025 stu+.0025 imp-.0025 c.000005')});
set('nidi',/Posti garantiti/,{n:33,min:35});
set('immig',/asilo accelerata/,{max:182});
set('educciv',/Ore/,{min:9});
set('altavel',/Velocità/,{step:10});
set('airline',/Quota/,{min:21,max:91});
set('bigliettounico',/Prezzo/,{min:14,max:79});
set('amnistia',/Rinuncia/,{e:P('v+.5 pen+.3 rur+.4 gio-.2')});
set('de_rente','liv',{n:48,d:48,min:48,max:52});set('finevita',/@@/,{});
AMD142_MISS.pop();
/* voci che non cambiavano nulla: ora hanno un effetto coerente con il testo */
const add=(id,k,s)=>{const it=IT(id,k);if(!it){(window.AMD142_MISS=window.AMD142_MISS||[]).push(id+':'+k);return}const n=P(s),e=it.e=it.e||{};e.g={...(e.g||{}),...n.g};e.pos={...(e.pos||{}),...n.pos};if(n.cost!=null)e.cost=n.cost;if(n.rev!=null)e.rev=n.rev;if(n.x)e.x={...(e.x||{}),...n.x}};
[['autonomia',/Clausola di rev/,'cet+.3 rur+.2'],['autonomia',/Materie/,'imp+.06 rur-.05 dip-.05'],['autonomia',/Fondo di pereq/,'rur+.8 lav+.2'],['autonomia',/Livelli ess/,'rur+.6 pen+.4 lav+.3'],
['matrimonio',/luoghi di culto/,'gio+.2 stu+.2 rur-.3 pen-.2'],['sfiducia',/scioglimento/,'imp+.2 rur+.2 stu-.3'],['sfiducia',/solo al premier/,'imp+.3 cet-.2'],['sfiducia',/automatiche/,'gio+.3 pen-.2'],['sfiducia',/Bilancio/,'imp+.3 cet+.2'],
['catasto',/Anni per/,'cet+.08 pen+.08 lav-.05'],['euro',/Senza condizioni/,'lav+.3 cet-.3 imp-.2'],['euro',/risorse proprie/,'cet+.2 gio+.2 rur-.2'],['euro',/proporzionale/,'imp+.2 rur+.2'],['notte',/Recepimento/,'cet+.2 dip+.2 imp-.1'],
['presidenzialismo',/Durata/,'rur-.15 stu+.15'],['presidenzialismo',/Un solo/,'cet+.2 stu+.3'],['sanzioni',/Beni russi/,'cet+.3 gio+.2 imp-.2'],['sanzioni',/flotta/,'cet+.2 imp-.2'],
['leva',/donne/,'stu-.5 gio-.4 cet+.3'],['de_atom',/Referendum/,'cet+.3 gio+.4 imp-.3'],['incandidabilita',/Elenco/,'cet+.3 imp-.2'],['fr_49',/bilancio/,'cet+.3 gio-.3'],['fr_49',/censura/,'gio+.3 lav+.2 cet-.2'],['fr_49',/sette anni/,'rur+.3 stu-.3'],
['echr',/Referendum/,'cet+.4 gio+.3 rur-.2'],['conflitto',/Partecipazione/,'imp+.03 stu-.03'],['conflitto',/Blind/,'cet+.3 gio+.2 imp-.4'],['confisca',/venduti/,'cet+.3 imp+.2 gio-.2 r.005'],
['mandati',/pausa/,'gio+.3 cet+.3 rur-.2'],['mandati',/consiglieri/,'rur+.3 gio-.3 cet-.2'],['ucraina',/difensive/,'gio+.3 pen+.2 cet-.2'],['ucraina',/parlamentare/,'gio+.3 stu+.2 cet+.2'],['ucraina',/Addestr/,'cet+.2 rur-.2'],
['oro',/Rinvio/,'cet+.4 rur-.3'],['oro',/BCE/,'cet+.4 imp+.2 rur-.4'],['spread',/Dotazione/,'pen+.02 imp-.015'],['spread',/Coordinato/,'cet+.4 rur-.2'],['spread',/Limite/,'imp+.3 cet+.2 pen-.2'],
['elettrodotti',/Mercato/,'cet+.2 imp+.3 rur-.1'],['elettrodotti',/Accumuli/,'imp+.04 gio+.03'],['roma',/rifiuti/,'cet+.4 pen+.3 rur-.1'],['roma',/Fondi/,'cet+.0006 lav+.0006 rur-.0004'],
['fr_prop',/sbarramento/,'cet+.15 stu-.15 gio-.1'],['fr_prop',/Premio/,'imp+.3 cet+.2 gio-.4'],['fr_prop',/Circoscr/,'rur+.5 cet-.1'],
['financ',/solidariet/,'rur+.6 lav+.3 imp-.2'],['financ',/tutte le/,'imp+.3 cet+.2 rur-.4'],['financ',/Agenzia/,'imp+.2 dip-.4 rur-.3'],['financ',/regime/,'rur+.3 dip+.2 soft.3'],
['es_monarc',/consultivo/,'pen+.4 rur+.3 stu-.4'],['es_monarc',/due terzi/,'pen+.5 rur+.4 stu-.5'],['es_monarc',/Anni/,'pen+.15 stu-.2'],['es_monarc',/Assemblea/,'stu+.4 gio+.3 pen-.3'],
['es_cat',/fiscale/,'imp+.3 rur-.6 pen-.3'],['es_cat',/lingua/,'stu+.3 cet+.1 rur-.3'],['es_cat',/Fondo/,'rur+.6 pen+.2'],['es_cat',/Referendum/,'stu+.5 gio+.4 rur-.6 pen-.5'],
['indyref',/55%/,'pen+.5 imp+.3 gio-.4'],['indyref',/Anni/,'imp+.15 gio-.2'],['indyref',/rientro/,'gio+.4 stu+.5 imp+.2 pen-.3'],['uk_lords',/regionale/,'rur+.5 cet+.1'],['uk_lords',/nazioni/,'rur+.3 stu+.2'],['uk_lords',/Membri/,'cet-.002 dip+.001'],
['pl_aborto',/Referendum/,'pen+.4 rur+.4 gio-.5 stu-.5'],['pl_trib',/Consiglio/,'cet+.4 stu+.3 rur-.3'],['pl_trib',/Veto/,'gio+.3 cet+.2 pen-.3'],
['rdc',/Offerte/,'pre+.2 lav+.1 imp-.2 cet-.15'],['reddito',/Offerte/,'pre+.2 lav+.1 imp-.2 cet-.15'],['reddito',/residenza/,'pen+.06 rur+.08 stu-.08 gio-.05'],
['prezzoen',/Durata/,'pen+.3 lav+.3 imp+.1 cet-.1'],['tempopieno',/Priorità/,'rur+.6 pre+.3'],['flussi',/stagionali/,'agr+.6 imp+.3 rur-.1'],['nato',/deficit/,'dip+.2 pen+.2 imp+.1'],['spesadif',/deficit/,'dip+.2 pen+.2 imp+.1'],
['spesadif',/Acquisti/,'cet+.3 imp-.2'],['ridocnoleggio',/vecchie/,'pen+.2 cet+.2'],['univ',/Borse per/,'rur+.3 pre+.2'],['sicurezzalav',/preavviso/,'lav+.4 imp-.4'],['cultura',/musica/,'gio+.3 stu+.3'],['vivienda',/prelazione/,'gio+.4 pre+.2 imp-.3 c.0005'],['bigliettounico',/App con/,'gio+.3 stu+.2 pen-.3']].forEach(a=>add(...a));
set('autostrade',/Gare/,{nm:'Nessun passaggio allo Stato: gare per scegliere nuovi gestori'});
set('sizewell',/modulari/,{nm:'Piccoli reattori modulari al posto di quelli grandi'});
set('uk_water',/Multe/,{nm:'Nessun passaggio allo Stato: solo multe pesanti a chi inquina'});
set('tredicesima',/ISEE/,{nm:'Non conta per avere sussidi e agevolazioni'});
set('zecca',/Soglia/,{e:P('imp+.012 pre+.008 c.0001')});set('zecca',/banche/,{e:P('imp+.4 cet-.3 c-.01')});set('tfr',/fondi pensione/,{e:P('cet+.6 r-.006')});set('tfr',/Tassazione/,{e:P('lav+.4 r-.006')});
set('notai',/licenze/,{e:P('gio+.02 cet-.025 c.00005')});set('notai',/Indennizzo/,{e:P('cet+.8 c.004')});set('abolprov',/Risparmio/,{min:.05,d:.1,n:.1,max:.3,nm:'Taglio dei costi della politica',e:P('dip-3 lav+2 cet+1 c-.05')});
set('redditobase',/Solo sotto/,{e:P('pre-.2 imp+.3 cet-.2 c-.0008')});set('redditobase',/Sostituisce/,{e:P('pre-.3 pen-.3 imp+.3 c-.001')});
{const s=(id,g,pos)=>{const l=law(id);if(l)l.g={...(l.g||{}),...g}};s('autonomia',{imp:1.5,cet:1,rur:-1,dip:-1,pen:-.5});s('financ',{imp:.5,cet:.3,rur:-1.5,pen:-.8,dip:-.4});s('indyref',{gio:1.5,stu:2,pen:-1.5,imp:-1.5})}
/* il biglietto gratuito per età contava i miliardi, non le persone: nei Paesi grandi l’effetto esplodeva */
if(AMD.bigliettounico){AMD.bigliettounico.post=(v,l)=>{const m=tplModel(v),q=v.gra?1.9:0;l._calc=m.cost;const s=(49-v.pre)*.05;addG(l,{lav:s+q*.6,gio:s+q*.6,stu:s+q*.6,pen:q*.7,rur:v.rur?.6:-.3});l.x={...(l.x||{}),gpot:(l.x&&l.x.gpot||0)+m.riders*.00004}}}
if(AMD.tempopieno){const p=AMD.tempopieno.post;AMD.tempopieno.post=(v,l)=>{const d0=(l.g||{}).dip||0;p(v,l);const d=(l.g.dip||0)-d0;l.g.dip=d0+4*Math.tanh(d/8)}}
defLv=function(l){const P=parOf(l);if(!P)return null;return clamp(+(P.min+Math.round((P.d-P.min)/P.step)*P.step).toFixed(4),P.min,P.max)};
/* Ogni valore deve stare su uno scatto del cursore; quello che oggi non esiste non si mostra come «oggi 0» */
const G9=['gio','stu','lav','pre','pen','rur','agr','imp','cet','dip'];
const own=it=>it.k.slice(0,2)!=='m_';
const isAcc=(it,k)=>{const d=Object.getOwnPropertyDescriptor(it,k);return !!(d&&d.get)};
let nTuned=0,nCut=0;
Object.entries(AMD).forEach(([id,A])=>(A.it||[]).forEach(it=>{if(it.tg||!own(it)||isAcc(it,'d')||it.min==null)return;
 const st=it.step||1,r=x=>+x.toFixed(4);
 if(!Number.isInteger(+((it.max-it.min)/st).toFixed(4)))it.max=r(it.min+Math.floor((it.max-it.min)/st+1e-9)*st);
 if(it.d!=null){const d=r(it.min+Math.round((clamp(it.d,it.min,it.max)-it.min)/st)*st);it.d=clamp(d,it.min,it.max)}
 const e=it.e;if(!e||!e.g)return;const R=it.max-it.min,m=Math.max(0,...Object.values(e.g).map(Math.abs))*R;if(!m)return;
 const sc=f=>{e.g=Object.fromEntries(Object.entries(e.g).map(([k,x])=>[k,x*f]))};
 /* cursori che non spostavano nulla: ora la differenza tra il minimo e il massimo si sente */
 if(m<.7){const f=Math.min(60,.9/m),d0=it.d!=null?it.d:it.n;if(it.n<it.min||it.n>it.max||it.n!==d0)it._n0=it.n,it.n=d0;sc(f);nTuned++}
 else if(m>5){sc(5/m);nCut++}}));
window.AMD142={tuned:nTuned,cut:nCut};
/* difesa: si parte da quanto si spende già */
{const it=IT('spesadif','pil');if(it){const b=()=>{try{return CO().spend.dif||1.8}catch(e){return 1.8}},r1=x=>Math.round(x*10)/10;
 Object.defineProperty(it,'min',{get:()=>r1(b()+.1),configurable:true});Object.defineProperty(it,'max',{get:()=>r1(Math.max(4,b()+1.5)),configurable:true});
 Object.defineProperty(it,'d',{get:()=>r1(Math.max(b()+.4,Math.min(2.5,b()+.9))),configurable:true});Object.defineProperty(it,'n',{get:()=>r1(b()),configurable:true})}}

/* ---------- 3. che tipo di legge è ---------- */
const K0=new Map(),KF={pens68:'sv',ticket:'sg',flussi:'-',cittad:'-',immig:'-',salmin:'-',affitti:'-',de_miet:'-',de_rente:'sp',fr_retraite:'sp',iva:'sg'};
function kind(l){if(K0.has(l.id))return K0.get(l.id);const g=l.g||{},A=AMD[l.id],par=PAR[l.id],c=l.cost||0,r=l.rev||0,t=TH(l),n=nz(l.name),calc=!!(A&&A.post);
 const mon=calc?({tax:1,imp:1}[t]?0:1):0;
 const k={t,n,g,city:!!l.loc,abr:!!l.rep,sp:c>0||(!c&&!r&&mon&&!/dopo|ingressi/.test(n)),sv:c<0,tx:r>0||(calc&&/patrim|succ|minimum|fr_isf|fumo/.test(l.id)),sg:r<0||(calc&&/^(ires|iva|ivaridotta|cuneo|flat)$/.test(l.id)),
  bc:Math.abs(c)||(calc?.04:0),br:Math.abs(r)||(calc?.04:0),
  works:t==='ope'||/(metropolitana|autostrada (nord|tirren|pedem)|treno veloce|corridoio|trasferimento d acqua|centrale nucleare|nuovi reattori|nuov[aei] .*(linea|linee|metro|tram|ferrovi|autostrad|aeroport|ospedal|reattor|central|rigassif|stadi)|ampliamento|raddoppio|costruzion|cantier|termovaloriz|bonific|dighe|rete idrica|acquedott|depurator|elettrodott|parchi eolic|centomila case|edilizia popolare|wohnbau|risanamento della rete|corridoio ferrov|ponte ferrov|seconda linea|terza linea)/.test(n),
  ban:/(diviet|stop a|limit[ei]|stretta|obblig|moratoria|bando|blocco dei|tetto a|freno|regole|congelamento|requisiz|esproprio)/.test(n),
  build:/(edilizia|case popolari|housing|nuove case|centomila case|wohnbau|alloggi|case a canone|parco pubblico|studentat|allmannyttan|costi? controlad|piano (casa|per la casa)|piano straordinario per la casa)/.test(n)};
 k.rent=t==='cas'&&!k.build&&/(affitt|loyers|rent|mietendeckel|notti|turistic|alojament|proprietari|locais)/.test(n);
 k.money=k.sp||k.sv||k.tx||k.sg;const F=KF[l.id];if(F){k.sp=k.sv=k.tx=k.sg=false;if(F!=='-')k[F]=true;k.money=F!=='-'}K0.set(l.id,k);return k}
window.LK142=kind;

/* ---------- 4. moduli per argomento: [chiave, testo, effetti, quando ha senso, parole che lo rendono un doppione] ----------
   C e R sono quote della spesa e del gettito della legge: così una legge piccola ha voci piccole. */
const PENS=/pension|vecchiaia|previdenz|quota|retraite|aow/;
const MOD={
tax:[['bassi','Esenti i redditi più bassi','R-.1 pre+.6 lav+.4',k=>k.tx&&!(k.g.imp<=-3)&&!/aliquota|carbonio|co2|voli|robot|plastica|zucch|sigarett|lusso|dazi|successione|patrimon/.test(k.n),/bass[io]|esen/],
 ['picc','Franchigia per le piccole imprese','R-.1 imp+.6 cet+.2',k=>k.tx&&k.g.imp<0&&!/patrimon|successione|banc|multinaz|soggiorno|tourist|sejour|sfitti|vuote|abbandon|lusso|addizionale|fortuna|immobil/.test(k.n),/piccol|soglia|franchig/],
 ['serv','Gettito destinato a sanità e scuola','c0 pen+.4 stu+.4 dip+.2 lav+.2 FR.3',k=>k.tx,/gettito|incass/],
 ['evas','Controlli incrociati contro chi non paga','R+.08 lav+.3 imp-.3 pre-.2',k=>k.tx,/controll|evas|elus|paradis/],
 ['medi','Solo per i redditi medio-bassi','R+.35 pre+.4 lav+.3 cet-.7',k=>k.sg&&!(k.g.imp>=3)&&!/carburant|accise|bevande|assorbenti|pane|alimentar|iva|tari\b|borghi|piccoli comuni/.test(k.n),/reddit|soglia|tetto/],
 ['inv','Solo per chi investe o assume','R+.3 lav+.4 imp-.6',k=>k.sg&&k.g.imp>=3,/invest|assum|reinvest/],
 ['cop','Compensato tagliando gli sconti fiscali meno utili','R+.35 imp-.4 cet-.3',k=>k.sg,/copert|compens|agevolaz/],
 ['arre','Rate più lunghe per chi è in difficoltà','R-.05 pre+.4 imp+.2',k=>/condono|rottamazione|stralcio|pace fiscale/.test(k.n),/rat[ae]/]],
imp:[['occ','Aiuti solo a chi non licenzia','lav+.6 imp-.3',k=>(k.sp||k.sg)&&k.g.imp>0,/licenz|occupaz|dipendent/],
 ['quo','Quota riservata alle piccole imprese','imp+.3 rur+.2 cet+.1',k=>(k.sp||k.sg)&&k.g.imp>0&&!/negoz|botteg|mercat|coworking|piccole|pmi|artigian|cooperativ/.test(k.n),/piccol|pmi|artigian/],
 ['res','Fondi da restituire se l’azienda lascia il territorio','lav+.4 rur+.2 imp-.3',k=>k.sp&&k.g.imp>0&&!/mercat|botteg|vita notturna|eventi|turism|cooperativ|catastrof/.test(k.n),/restitu|delocal/],
 ['uno','Uno sportello unico per tutte le pratiche','C+.05 imp+.4 gio+.1 dip-.1',k=>k.g.imp>0&&!/sportello/.test(k.n),/sportello|burocra|online/],
 ['ada','Due anni di tempo per adeguarsi','imp+.6 cet-.2 soft.3',k=>k.g.imp<0&&!k.money,/anni|gradual/],
 ['der','Nessuna deroga su sicurezza e ambiente','lav+.3 gio+.3 stu+.2 imp-.4',k=>k.g.imp>0&&!k.sp,/sicurez|ambient/]],
ban:[['vig','Vigilanza della banca centrale','cet+.4 imp-.1',k=>/banc|moneta|credito|pagament|cashback|commissioni|fondo sovrano/.test(k.n),/vigil|bce|banca centrale/],
 ['pic','Tutela speciale per i piccoli risparmiatori','pen+.5 cet+.3 imp-.2',k=>/banc|titoli|btp|risparm|fondo sovrano|oro|auree/.test(k.n),/risparmi/],
 ['esc','Esclusi dai tagli sanità e scuola','C+.3 pen+.6 stu+.5 dip+.4 e-.4',k=>k.sv||/spending|pareggio|debito|indebitamento/.test(k.n),/sanit|scuol|esclus/],
 ['quo','Allo Stato resta una quota di controllo','lav+.5 dip+.3 imp-.4 R-.2 e-.6',k=>/privatizz/.test(k.n),/quota|control/],
 ['rel','Relazione al Parlamento ogni sei mesi','cet+.3 stu+.2',k=>true,/relazione|parlament|trasparen/]],
lav:[['mic','Esonero per le aziende sotto i quindici dipendenti','imp+.6 rur+.2 lav-.4',k=>k.g.imp<0,/piccol|micro|esoner|dipendenti/],
 ['for','Formazione pagata durante l’orario di lavoro','C+.12 lav+.4 gio+.3 imp-.1',k=>k.sp&&!/ferie|agile|tfr|dolori|burnout|mensa/.test(k.n),/formaz|corsi/],
 ['isp','Più ispettori del lavoro','c.004 lav+.4 imp-.3',k=>k.g.lav>0&&!/ispett/.test(k.n),/ispett|controll|sanzion/],
 ['con','Le regole si adattano nei contratti di categoria','lav+.2 imp+.4',k=>k.g.imp<0,/contratt|accord/],
 ['ind','Indennità più alta per chi perde il posto','c.012 lav+.6 pre+.4 imp-.1 e-.4',k=>k.g.lav<0,/indenn|sussid/],
 ['aut','Vale anche per chi lavora in proprio','C+.1 pre+.3 imp+.2 gio+.2',k=>k.g.lav>0&&/congedo|disoccup|ammortizz|formazione|cassa integ|welfare|burnout|dolori/.test(k.n),/autonom|partite iva/]],
san:[['ter','Più servizi nelle zone lontane dagli ospedali','C+.1 rur+.6 agr+.3 pen+.1',k=>k.sp&&!/isole/.test(k.n),/territor|aree|piccoli comuni|isole|rural/],
 ['per','Assunzioni di personale sanitario','C+.15 dip+.5 pen+.2',k=>k.sp&&!/stipendi/.test(k.n),/assun|personale|organic|medici/],
 ['pri','Anche nelle strutture private convenzionate','C-.05 imp+.3 cet+.3 dip-.4 lav-.1 e+.4',k=>k.sp&&!/privat|pronto|medic|farmac|dipendent|cassa malati/.test(k.n),/privat|convenz/],
 ['pre','Prenotazione unica per telefono e online','C+.03 cet+.3 pen+.2 gio+.1',k=>k.sp&&/visit|esam|attes|screen|piano|dent|psicolog|salute|sanit|ticket|specialist/.test(k.n),/prenot|online|digital|cup/],
 ['inf','Campagna di informazione nelle scuole e dai medici','c.0005 cet+.2 gio+.2 stu+.1',k=>!k.sp,/informaz|campagna/],
 ['ese','Esenzione per ragioni mediche certificate','pen+.2 rur+.3 cet-.1',k=>/vaccin|obbligo/.test(k.n)&&!k.sp,/esenz|esoner/]],
pen:[['usu','Esclusi i lavori pesanti','C+.15 lav+.8 cet-.1',k=>PENS.test(k.n)&&(k.sv||k.g.pen<-2||k.g.lav<-2),/pesant|usurant/],
 ['vic','Passaggio graduale per chi è vicino alla pensione','C+.12 pen+.7 lav+.3',k=>PENS.test(k.n)&&(k.sv||k.g.pen<-2),/gradual|vicin/],
 ['pre','Uscita prima per chi ha iniziato a lavorare da giovane','C+.1 lav+.6',k=>PENS.test(k.n)&&(k.sv||k.g.pen<-2),/iniziat|precoc|anticip/],
 ['bas','Riservato ai redditi medio-bassi','C-.25 pre+.4 cet-.6 pen-.2',k=>k.sp&&!/minim|povert|senzatetto|marginal|poveri|sinhogar|housing first|reddito|sussid|burger|universal|servizio civile|forni|bagni|volontar/.test(k.n),/reddit|isee|soglia|contribut/],
 ['inf','Importi adeguati ogni anno all’inflazione','C+.08 pen+.5 pre+.2',k=>k.sp&&/pension|assegn|reddito|sussid|fondo|indennit|caregiver/.test(k.n)&&!/fondi pensione|integrativ/.test(k.n),/inflaz|rivalut|indicizz/],
 ['spo','Domanda semplice con aiuto degli sportelli sociali','C+.02 pen+.3 pre+.3',k=>k.sp,/domand|sportell|semplic/],
 ['con','Controlli sulle domande per evitare abusi','C-.06 cet+.4 imp+.1 pre-.3',k=>k.sp&&/reddito|sussid|assegn|invalid|burger|minimo|bonus/.test(k.n),/controll|abus/],
 ['ass','Gestione insieme ad associazioni e volontari','C-.04 pen+.2 gio+.2 dip-.1',k=>k.sp&&/anzian|senzatetto|poveri|solitud|assistenz|portier|housing|sinhogar|servizio civile|infantil|marginal/.test(k.n),/associaz|volontar|terzo settore/]],
fam:[['bas','Importo più alto per i redditi bassi','C+.1 pre+.6 cet-.2',k=>k.sp&&/assegn|bonus|sussid|dote|fondo|famigli|natalit|congedo/.test(k.n),/reddit|isee|soglia/],
 ['ter','Aiuto più alto dal terzo figlio','C+.06 rur+.5 pen+.3 lav+.1 s+.2',k=>k.sp&&/assegn|bonus|sussid|figli|natalit|quoziente/.test(k.n)&&!/numeros|terzo f/.test(k.n),/terzo|numeros|figli/],
 ['aut','Vale anche per chi lavora in proprio','C+.08 imp+.3 pre+.2 gio+.2',k=>/congedo|maternit|assegn/.test(k.n)&&!/autonom/.test(k.n),/autonom|partite iva/],
 ['pri','Posti anche nei nidi privati convenzionati','C-.05 imp+.3 cet+.4 dip-.3 e+.3',k=>/asil|nid[oi]|kinder/.test(k.n)&&!/aziendal/.test(k.n),/privat|convenz/],
 ['lun','Orario lungo per chi lavora fino a sera','C+.1 lav+.6 dip-.1',k=>/asil|nid[oi]|kinder|centri estivi/.test(k.n),/orario|18|sera/],
 ['dis','Posti e personale per i bambini con disabilità','C+.05 pen+.2 cet+.3 lav+.2',k=>k.sp&&/asil|nid[oi]|kinder|centri estivi|estiv|sport/.test(k.n),/disab/],
 ['med','Mediazione familiare gratuita','c.0005 pen+.3 cet+.2 gio+.1',k=>/divorz|separaz/.test(k.n),/mediaz/],
 ['min','Tutela rafforzata per i figli minori','c.0003 pen+.4 rur+.2 cet+.2',k=>/divorz|separaz|adozion|maternita surrog/.test(k.n),/minor|figli/]],
scu:[['dif','Più fondi alle scuole dei quartieri difficili','C+.08 pre+.6 cet+.1',k=>k.sp&&!/universit|dottorat|ricercat|erasmus|debito|alloggi|mens[ae]|pasti|slot/.test(k.n),/difficil|dispers|perifer|disagi/],
 ['per','Assunzioni stabili invece di supplenti','C+.12 dip+.7 stu+.1',k=>k.sp&&!/stabilizz|stipendi|cellular|debito|alloggi|trasporti|libri|stabil/.test(k.n),/assun|stabil|insegnant|docent|person/],
 ['par','Parere di docenti, studenti e famiglie','stu+.4 dip+.4 pen+.1',k=>!/alloggi|trasporti|mensa|pasti|debito|slot|sicurezza|efficient/.test(k.n),/parere|consult|studenti e/],
 ['val','Risultati misurati e pubblicati ogni anno','C+.02 cet+.5 imp+.1 dip-.4',k=>k.sp&&!/mens[ae]|pasti|alloggi|libri|trasporti/.test(k.n),/valutaz|risultat|merit/],
 ['bor','Borse di studio per chi ha redditi bassi','C+.12 pre+.5 stu+.4',k=>/universit|dottorat|erasmus|its|tecnici superiori|licei/.test(k.n),/bors/],
 ['red','Tariffe in base al reddito','C-.12 pre+.3 cet-.4',k=>k.sp&&/mens[ae]|pasti|doposcuola|estiv|estate/.test(k.n)&&!/bassi|ridotta/.test(k.n),/reddit|isee|tariff|gratuit/],
 ['loc','Prodotti freschi del territorio','C+.06 agr+.6 rur+.4 cet+.2',k=>/mens[ae]|pasti/.test(k.n)&&!/chilometro|bio/.test(k.n),/chilometro|bio|territor|local/]],
cas:[['gio','Quota riservata a giovani e coppie con figli','gio+.6 lav+.2 pen-.2',k=>k.build&&!/giovani|studenti|under|infermier|anzian/.test(k.n),/giovan|coppie|figli/],
 ['vuo','Prima si recuperano gli edifici vuoti','C-.05 gio+.3 stu+.3 cet+.1 imp-.2',k=>k.build&&!/recuper|sfitt|vuot/.test(k.n),/recuper|vuot|sfitt|dismess/],
 ['ver','Case a basso consumo di energia','C+.08 gio+.3 stu+.3 cet+.1',k=>k.build,/energe|consumo|classe/],
 ['mis','Quartieri misti, con negozi e servizi','C+.03 cet+.3 imp+.3 pen+.1',k=>k.build&&k.sp,/servizi|mist|negoz/],
 ['pic','Esclusi i piccoli proprietari','cet+.7 pen+.4 gio-.3 stu-.3',k=>k.rent&&k.g.imp<0,/piccol|una sola|proprietar/],
 ['reg','Registro pubblico dei contratti e dei canoni','c.0004 cet+.3 gio+.2 imp-.2',k=>k.rent,/registr|codice|trasparen/],
 ['mor','Fondo che copre i canoni non pagati','c.004 cet+.6 pen+.3 pre+.2',k=>k.rent&&!/notti|turist|alojament|breve|brevi/.test(k.n),/moros|garanz|fondo/],
 ['mul','Multe a chi affitta in nero, usate per il fondo casa','r.001 gio+.3 lav+.2 imp-.3',k=>k.rent,/mult|sanzion|controll|nero/],
 ['soc','Aiuti concentrati sui redditi medio-bassi','C-.2 pre+.5 cet-.5',k=>(k.sp||k.sg)&&!k.build&&!k.rent&&!/sfratt|quartieri|sportello|moros/.test(k.n),/reddit|isee|soglia/]],
tra:[['sco','Sconti per studenti e anziani','C+.1 stu+.5 pen+.5 R-.05',k=>/abbonament|bigliett|trasporto pubblic|tariffa|passe|metro|bus|tram|treni|isole/.test(k.n)&&!/giovani|studenti|anzian/.test(k.n),/scont|gratis|student|anzian|gratuit/],
 ['ele','Solo mezzi elettrici o a basse emissioni','C+.12 gio+.4 stu+.3 imp-.1',k=>k.sp&&/bus\b|autobus|tram|linee|trasporto|merci|taxi|car sharing/.test(k.n)&&!/elettric/.test(k.n),/elettr|emission/],
 ['not','Corse anche di notte nel fine settimana','C+.08 gio+.6 stu+.4 lav+.2 pen-.1',k=>k.sp&&/bus\b|autobus|tram|metro|abbonament|bigliett|trasporto pubblic|treni regionali/.test(k.n),/nott|corse/],
 ['app','Controlli rafforzati sugli appalti','C+.01 cet+.4 imp-.2',k=>k.works,/appalt|antimafia|control/],
 ['pri','Una parte dei soldi arriva dai privati','C-.18 imp+.5 lav-.3 e+.5',k=>k.works&&!k.city,/privat|concession/],
 ['neg','Indennizzi ai negozi vicini ai cantieri','C+.02 imp+.5 cet+.1',k=>k.works,/indenn|negoz/],
 ['lav','Deroghe per chi lavora di notte e per le consegne','lav+.5 imp+.4 gio-.2',k=>k.ban||/30 km|trenta|limitazion|zona|zone/.test(k.n),/derog|esen|consegn/],
 ['edu','Campagna di sicurezza stradale nelle scuole','c.0005 pen+.3 cet+.2 gio+.1',k=>/strad|velocit|monopattin|30 km|trenta|codice/.test(k.n),/scuol|campagna|sicurez/]],
ope:[['app','Controlli rafforzati sugli appalti','C+.01 cet+.4 imp-.2',k=>true,/appalt|antimafia|control/],
 ['pri','Una parte dei soldi arriva dai privati','C-.18 imp+.5 lav-.3 e+.5',k=>k.sp&&!/scuole|cortil|periferi|perifer|barrios|antisismic|diga sull|viadotti/.test(k.n),/privat|concession/],
 ['com','Compensazioni ai territori attraversati','C+.04 rur+.7 pen+.2',k=>k.sp&&!k.city&&!/scuole|stadi|olimpiad/.test(k.n),/compens|indenn|esproprio|territor/],
 ['ver','Materiali riciclati e cantieri a basso impatto','C+.04 gio+.4 stu+.3 imp-.3',k=>k.sp,/ambient|sostenib|impatto|ricicl|verde/],
 ['res','Residenti consultati prima di aprire i cantieri','C+.01 cet+.3 pen+.3 imp-.1 soft.2',k=>k.city,/consult|resident|partecip/],
 ['cas','Una quota di case a canone calmierato','lav+.4 pre+.5 gio+.4 imp-.4 C+.05',k=>k.city&&/periferi|dismess|grattaciel|barrios|quartieri|piazza/.test(k.n),/case|canone|alloggi/]],
ene:[['bas','Aiuti in più alle famiglie con redditi bassi','C+.08 c.001 pre+.6 lav+.3',k=>(k.sp||k.tx)&&!/scuole|pubblici|colonnin|ricerca|reattor|nuclear|estraz|idrogen|cattura|eolic|obbligaz/.test(k.n),/reddit|isee|soglia|famigli/],
 ['com','Compensazioni ai comuni che ospitano gli impianti','C+.05 c.001 rur+.8',k=>/nuclear|reattor|eolic|rigassif|estraz|geoterm|idroelett|cattura|idrogeno|interconn|rinnovab|central|trivell|elettrodott/.test(k.n)&&!/uscita|divieto/.test(k.n),/compens|comuni|territor/],
 ['naz','Componenti prodotti nel Paese','C+.08 lav+.4 imp+.4 v+.2',k=>k.sp&&/fotovolt|solar|eolic|pannell|colonnin|rinnovab|reattor|nuclear|caldaie|green|idrogeno/.test(k.n),/prodott|naziona|filiera/],
 ['sic','Autorità di sicurezza indipendente','c.001 gio+.4 stu+.4 cet+.3 imp-.2',k=>/nuclear|reattor|central|estraz|trivell|cattura|rigassif|idrogeno/.test(k.n),/autorit|sicurez|indipend/],
 ['lav','Nuovo lavoro garantito a chi perde il posto','c.004 lav+.7 rur+.3',k=>/uscita|stop alle auto|carbone|benzina|transiz|miniere|divieto|voli/.test(k.n),/lavorator|riconvers|occupaz/],
 ['com2','Quote per comunità energetiche di quartiere','C+.04 rur+.4 gio+.3 cet+.2',k=>k.sp&&/fotovolt|solar|rinnovab|teleriscald|pannell/.test(k.n),/comunit/],
 ['clb','Risultati pubblicati ogni anno','cet+.4 stu+.2',k=>true,/pubblic|trasparen|valutaz|risultat/]],
amb:[['agr','Indennizzi agli agricoltori colpiti','c.003 C+.08 agr+.9 rur+.5',k=>k.g.agr<0,/indenn|agricolt|allevator|sostegn/],
 ['gra','Obblighi più severi solo per le grandi aziende','imp-.4 gio+.4 stu+.3 agr+.2 cet+.2',k=>k.ban||k.g.imp<-1,/grandi|obbligh/],
 ['gua','Più guardie ambientali e controlli','c.001 C+.03 gio+.3 cet+.3 imp-.2',k=>!/orti|cani|parchi giochi|unioni|fontan|repair|albero|ora legale|vino|animali domest|perequaz|pagamenti/.test(k.n),/controll|guardie|sanzion|carabinier/],
 ['gio','Priorità ai giovani agricoltori','gio+.4 agr+.3 pen-.1',k=>k.sp&&k.g.agr>0,/giovan|eta/],
 ['sos','Solo a chi usa metodi sostenibili','gio+.5 stu+.4 agr-.5 imp-.1',k=>k.sp&&k.g.agr>1,/sostenib|biolog|ambient/],
 ['scu','Progetti con le scuole','c.0004 stu+.4 gio+.3',k=>/alber|parch|orti|riparaz|repair|spreco|ricicl|raccolta|fondali|plastic|acqua|fontan|impollin|rifiut/.test(k.n),/scuol|educaz/],
 ['vol','Gestione insieme ad associazioni di quartiere','C-.05 cet+.3 pen+.2 dip-.1',k=>k.city&&/alber|orti|cani|parchi|repair|fontan|verdi|strade fresche/.test(k.n),/associaz|volontar/],
 ['man','Manutenzione garantita per dieci anni','C+.12 pen+.3 cet+.3',k=>k.sp&&/alber|parchi|acqued|idric|acqua|depurat|verdi|bonific|strade fresche|fontan|dissesto/.test(k.n),/manutenz/],
 ['tar','Tariffa agevolata per le famiglie numerose','C+.02 R-.08 lav+.4 pen+.3',k=>/tariffa|rifiut|differenziat|idric|acqua (di nuovo|pubbl)/.test(k.n)&&!/fontan/.test(k.n),/tariff|famigli/]],
sic:[['for','Formazione delle forze dell’ordine','c.001 C+.03 cet+.4 stu+.3 dip+.1',k=>true,/formaz|corsi/],
 ['pre','Prevenzione e servizi sociali nei quartieri','c.002 C+.1 gio+.5 pre+.4 pen-.1 s-.3',k=>!/protezione civile|vigili del fuoco|truffe|cyber/.test(k.n),/prevenz|sociali|recupero|educat/],
 ['rel','Relazione annuale al Parlamento','cet+.3 stu+.3',k=>!k.city,/relazione|parlament/],
 ['rec','Pene più alte per chi ci ricasca','v+.3 s+.2 pen+.5 rur+.4 gio-.3 stu-.3',k=>/pene|reat|baby|coltell|pirati|omicid|violen|stupro|femminic|usura|mafi|braccialetto|armi/.test(k.n),/recidiv|pene|aggravant/],
 ['vit','Aiuti e assistenza alle vittime','c.001 pen+.4 gio+.3 cet+.3',k=>/violen|stupro|femminic|usura|truffe|omicid|bullismo|odio|codice rosso|perseguita|bande|pirati/.test(k.n),/vittim|assistenza|centri/],
 ['pri','Immagini cancellate dopo pochi giorni','gio+.5 stu+.5 pen-.2 s-.2',k=>/telecamer|video/.test(k.n),/immagin|privacy|cancell|dati/],
 ['pers','Più personale','C+.15 dip+.5 pen+.3',k=>k.sp&&/protezione civile|vigili|cyber|sicurezza|antiterror/.test(k.n)&&!/assunz/.test(k.n),/personale|assun|organic|agenti/],
 ['com','Riunioni periodiche con i residenti','c.0003 pen+.3 cet+.3',k=>k.city,/resident|incontr/]],
giu:[['per','Più giudici e cancellieri','c.006 dip+.5 cet+.4 imp+.2',k=>!/whistle|denuncia|csm|sorteggio|costituzional|amnistia/.test(k.n),/assun|cancellier|giudici|personale/],
 ['pov','Avvocato gratuito per chi non può pagarlo','c.002 pre+.6 lav+.2',k=>!/patrocinio|csm|stipendi|sorteggio|tribunale costit/.test(k.n),/gratuit|patrocin|avvocat/],
 ['vit','Le vittime sono ascoltate e assistite','c.0007 pen+.4 gio+.3 cet+.2',k=>/pene|carcer|ergastol|prescriz|process|intercett|giustizia|amnistia/.test(k.n),/vittim/],
 ['fut','Vale solo per i fatti futuri','cet+.3 stu+.1 pen-.3 soft.2',k=>/pene|ergastol|prescriz|querel|class action|legittima/.test(k.n),/futur|retroatt/],
 ['mon','Tempi e risultati pubblicati ogni anno','c.0002 cet+.4 dip-.2',k=>true,/monitor|tempi|statistic|pubblic/],
 ['pri','Tutela dell’identità di chi parla','gio+.3 lav+.4 cet+.3 dip-.2',k=>/denuncia|whistle/.test(k.n),/identit|anonim/]],
imm:[['lin','Corsi di lingua e di regole comuni','c.003 gio+.3 stu+.3 lav+.1 v-.2',k=>!/test|classi di|corsi/.test(k.n),/lingua|corsi|integraz/],
 ['dis','Arrivi distribuiti in modo equo sul territorio','rur+.5 pen+.2 cet+.1',k=>/ingress|canali|accogli|asilo|corridoi|rifug|soccorso|stretta|lavoratori/.test(k.n),/distrib|quote|ripart/],
 ['tem','Risposte alle domande in tempi certi','c.003 cet+.4 imp+.2 rur+.1',k=>!/voto|frontier|soccorso|ong|freno/.test(k.n),/temp[io]|durata|rapid/],
 ['min','Tutele speciali per minori e famiglie','gio+.4 stu+.5 rur-.3 pen-.1 v-.4',k=>/rimpatr|espuls|asilo|stretta|frontier|barriera|legge sugli stranieri|ong|centri/.test(k.n),/minor|famigli/],
 ['ner','Controlli sulle aziende che assumono in nero','c.001 lav+.6 imp-.5 agr-.2',k=>/lavor|canali|ingress|stretta|permesso|bossi/.test(k.n),/nero|sfrutt|caporal/],
 ['giu','Giuramento sulla Costituzione','pen+.4 rur+.4 gio-.1 v+.2',k=>/cittadinanza|ius|voto/.test(k.n)&&!/onoraria/.test(k.n),/giurament|costituz/]],
dif:[['voto','Il Parlamento vota il rinnovo ogni anno','gio+.3 stu+.4 cet+.3 soft.2',k=>!/legittima|unione europea|palestina|bilateral/.test(k.n),/parlament|vota/],
 ['ind','Ricadute per l’industria del Paese','C+.05 imp+.5 lav+.4',k=>k.sp&&/caccia|armi|flotta|fregate|spesa|spese|droni|fondi alla difesa|esercito|industria|bundeswehr|confini|satellit/.test(k.n),/industr|ricadut|produz/],
 ['all','Acquisti insieme agli alleati','C-.07 cet+.3 v-.4 imp-.1',k=>k.sp&&/caccia|armi|flotta|fregate|spesa|fondi alla difesa|bundeswehr|esercito/.test(k.n)&&!/neutral/.test(k.n),/alleat|comun|europe/],
 ['dip','Fondi anche a diplomazia e cooperazione','c.003 gio+.5 stu+.5 rur-.1 v-.4',k=>!/legittima|aiuti allo|cooperaz|africa/.test(k.n),/diplomaz|cooperaz/],
 ['con','Controllo pubblico su come sono spesi i soldi','c.0005 cet+.5 lav+.2',k=>k.sp,/controll|trasparen|corruz/],
 ['civ','Si può scegliere il servizio civile','gio+.8 stu+.8 pen-.4 rur-.3 s-.4 v-.4',k=>/leva|servizio militare|servizio civile o/.test(k.n),/civile|obiezion/],
 ['ris','Risarcimenti e processo solo nei casi dubbi','c.0002 rur+.3 imp+.3 stu-.3',k=>/legittima/.test(k.n),/risarc/]],
dir:[['gar','Autorità di garanzia indipendente','c.001 cet+.4 stu+.3',k=>!/crocifisso|velo|cognome/.test(k.n),/garante|autorit|commission/],
 ['scu','Informazione nelle scuole','c.0008 gio+.4 stu+.4 rur-.3 pen-.3',k=>!/crocifisso|luoghi di culto|islam|velo|fine vita|eutanasia|morire|suicidio/.test(k.n),/scuol|informaz/],
 ['obi','Obiezione di coscienza per chi non è d’accordo','rur+.5 pen+.5 gio-.3 stu-.3 s+.5',k=>/abort|gravidanza|fine vita|eutanasia|morire|suicidio/.test(k.n),/obiezion/],
 ['leg','Aiuto legale gratuito a chi è discriminato','c.001 pre+.4 gio+.3 stu+.2',k=>/diritti|omotrans|uguaglian|disabil|genere|same|unioni|matrimon|discrimin|indigen/.test(k.n),/legale|ricors/],
 ['cur','Più cure palliative e sostegno psicologico','c.003 pen+.5 cet+.3',k=>/fine vita|eutanasia|morire|suicidio/.test(k.n),/palliat|psicolog/],
 ['pub','Regole uguali per tutte le religioni','gio+.3 stu+.4 cet+.3 rur-.3 v-.4',k=>/crocifisso|culto|islam|velo|chiesa/.test(k.n),/religion|confession/],
 ['fon','Lavori finanziati anche nei piccoli comuni','c.002 rur+.5 pen+.2',k=>/barriere|disabil/.test(k.n),/comuni/],
 ['lic','Vendita solo in negozi con licenza e lontano dalle scuole','pen+.6 cet+.4 gio-.2 r.001',k=>/cannabis|coffee/.test(k.n),/licenz|scuol|vendita/]],
cul:[['cen','Quota riservata ai piccoli centri','C+.05 rur+.6',k=>k.sp&&!k.city&&!/aree interne|tutti i comuni|local/.test(k.n),/piccol|aree|centri|quota/],
 ['gio','Ingresso o tariffa ridotta per i giovani','C+.06 gio+.5 stu+.5',k=>k.sp&&/muse|teatr|cinema|palestr|bibliot|stadio|sport/.test(k.n)&&!/gratuit|gratis/.test(k.n),/giovan|scont|gratis|ridott/],
 ['dat','Dati personali protetti e niente pubblicità mirata','c.0005 cet+.4 stu+.3 gio+.2 imp-.2',k=>/digital|social|wi-fi|cloud|ident|intelligenza|internet|oblio|telemark|sportello/.test(k.n),/dati|privacy|oblio/],
 ['anz','Aiuto di persona a chi non usa internet','c.001 C+.05 pen+.6 rur+.2',k=>/digital|ident|sportello|fatturaz|spid|scontrin/.test(k.n),/anzian|assistenz|sportell/],
 ['ass','Gestione affidata ad associazioni del territorio','C-.05 gio+.2 pen+.2 dip-.1',k=>k.sp&&/bibliot|palestr|impiant|sport|muse|musica|lingue|dialett/.test(k.n),/associaz|volontar/],
 ['ind','Direzione scelta per concorso, non dai partiti','cet+.5 stu+.4 dip+.1',k=>/television|tv pubblica|muse|cinema/.test(k.n),/nomin|direzion|concors|partiti/],
 ['neg','Rimborso ai piccoli negozi per i nuovi apparecchi','c.002 imp+.6 pre+.3',k=>/fatturaz|scontrin/.test(k.n),/rimbors|negoz/]],
ist:[['ref','Prima di partire decide un referendum','c.002 cet+.4 gio+.3 rur+.3 soft.4',k=>/mercato unico|cedu|catalog/.test(k.n),/referend/],
 ['leg','In vigore dalla prossima legislatura','dip+.2 cet+.2 soft.5',k=>/parlament|mandat|vitaliz|consiglier|indennit|voto|proporzional|preferenz|parita|elettoral|elezion|seggi|immunit|lord|senato|incandidab|sfiducia/.test(k.n),/legislatura/],
 ['cit','Consultazione pubblica prima delle regole','c.0003 gio+.3 cet+.3 stu+.2',k=>true,/consult|cittadin/],
 ['pub','Atti e spese pubblicati online','c.0002 cet+.4 stu+.3 dip-.1',k=>true,/online|pubblic|trasparen/],
 ['loc','Stesse regole anche per regioni e comuni','cet+.3 lav+.2 rur-.1 dip-.2',k=>/lobby|lobbist|conflitto|stipendi|vitaliz|trasparen|incandidab|documenti|rimborsi|indennit/.test(k.n),/region|comun|sindaci/],
 ['pos','Voto anche in anticipo e per posta','c.001 gio+.4 stu+.4 lav+.2 rur-.1',k=>/referendum|voto a|sedicen|fuorisede/.test(k.n)&&!/posta|corrispond/.test(k.n),/posta|online|digital|anticip/],
 ['civ','Educazione civica nelle scuole','c.0008 stu+.4 gio+.3 pen+.1',k=>/sedic|voto|referendum|petizion/.test(k.n),/civica|scuol/]],
pa:[['per','Nessun licenziamento tra i dipendenti pubblici','C+.05 dip+.7 cet-.3',k=>/abolizione|accorpament|fusione|dirigenz|burocraz|partecipate|enti|digitale|razionaliz/.test(k.n),/dipendent|personale|ricolloc/],
 ['obi','Obiettivi misurabili, pubblicati ogni anno','c.0002 cet+.5 imp+.1 dip-.3',k=>true,/obiettiv|valutaz|pubblic|misur/],
 ['pic','Fondo per i comuni più piccoli','c.002 C+.08 rur+.7 agr+.2',k=>!k.city&&!/capitale|dirigenz|bilinguism/.test(k.n),/piccol|perequaz|fondo/],
 ['spo','Uno sportello di persona in ogni zona','c.0008 C+.04 pen+.5 rur+.3',k=>k.city||/digital|burocraz|abolizione|fusione|accorpam|my number/.test(k.n),/sportell|persona/],
 ['int','Assistenza tecnica per spendere i fondi','c.001 C+.02 rur+.4 imp+.2',k=>/aree|borghi|federalis|regional|devolution|autonom|mezzogiorno|spopolat/.test(k.n),/tecnic|assistenz/],
 ['onl','Diretta online e proposte dei cittadini','c.0003 gio+.4 stu+.3 cet+.2',k=>k.city,/online|diretta/]]
};

/* dove una voce generica suonerebbe fuori posto */
const ONLY={'amb:sos':/agricolt|generazion|\bpac\b|pagamenti|allevator/,'san:pri':/visit|attes|screening|fondo|piano|dent|psicolog|fecondaz|pronto|specialist/,'san:inf':/vaccin|fumo|sigarett|zuccher|bevande|azzardo|organi|contraccez|alcol|cibo/,'tax:inv':/ires|irap|societa|corporation|impresa|imprese/,'sic:for':/agenti|polizi|sicurezza|strade|taser|telecamere|videosorv|baby|stupro|codice rosso|antiterror|sgomber|coltell|violen|odio|manifest|perquisiz|bande/,
 'sic:pre':/agenti|polizi|sicurezza|strade|baby|bande|coltell|daspo|occupat|antiterror|violen|codice rosso|stupro|mafi|droga|femminic|pirati/,'imm:lin':/ingress|canali|accogl|asilo|corridoi|cittadin|scholae|ius|permesso|rifug|lavorator|stretta|legge sugli/,'imm:min':/rimpatr|espuls|asilo|stretta|frontier|barriera|stranieri|ong/,
 'lav:for':/apprendist|formazione|disabil|piattaform|disoccup|ammortizz|primo lavoro|giovani|staffetta|tirocin/,'lav:isp':/precar|contratti a termine|subappalt|caporal|parita|piattaform|collettiv|salario|tirocin|zero ore|straordin|domenical|festiv|sicurezza sul/,
 'lav:mic':/settimana|agile|termine|parita|disconness|disabil|partecipaz|collettiv|domenical|ferie|orario|formazione/,'lav:con':/agile|parita|disconness|settimana|ferie|partecipaz|piattaform|orario|salario/,
 'san:ter':/piano|sanita|pronto|psicolog|mentale|screening|attes|dent|medic[oi]|ospedal|case (di|della)|cure|consultor|ssn|nhs|fondo sanitario/,'san:per':/piano|sanita|pronto|psicolog|mentale|ospedal|attes|case (di|della)|fondo sanitario|cure/,'san:pre':/visit|esam|attes|screen|piano|dent|psicolog|specialist/,
 'scu:dif':/tempo pieno|insegnant|estate|sport|sostegno|educativ|doposcuola|obbligo|stipendi|piano|classi|scuole/,'scu:per':/tempo pieno|sostegno|educativ|doposcuola|sport|obbligo|classi|estate|scuole|lingua|insegnamento/,'scu:par':/merito|sessual|religione|orientam|voti|programm|riforma|cellular|carriera|valutaz|obbligo|storia|educazione|tecnici/,
 'pen:inf':/minim|assegn|sussid|caregiver|garanzia|garantit|reddito|autosuff|burger|indennit|volontariato/,'pen:spo':/reddito|sussid|minim|caregiver|autosuff|anzian|burger|assegn|isee|poverta|invalid|residenze/,'pen:bas':/autosuff|anzian|caregiver|residenze|assisten/,
 'ene:bas':/pannell|fotovolt|solar|caldaie|case green|comunita|carbon|bollett|efficien|ristruttur|rinnovab/,'ene:lav':/uscita|stop alle auto|carbone|benzina|transiz|miniere/,'ene:clb':/piano|prezzo|tetto|incentiv|colonnin|case green|efficien|bollett|ricerca|clima|transiz|eolic/,'ene:naz':/fotovolt|solar|eolic|pannell|colonnin|rinnovab|reattor|nuclear|caldaie|green|idrogeno/,
 'amb:gua':/suolo|gabbia|pesticid|rifiut|spiagge|parchi|parco|fondali|plastic|aria|cacc|lup|orsi|allevam|inquin|pfas|microplast|etichett|venezia|foreste|boschi|pesca|natura|cauzion/,'amb:gio':/agricolt|generazion|terre|campagn|apicolt/,'amb:gra':/pesticid|gabbia|allevam|plastic|cauzion|aria|pfas|microplast|suolo|imballagg|inquin/,
 'tra:ele':/bus\b|autobus|traffico limitato|trasporto pubblico|car sharing|taxi/,'tra:lav':/traffico limitato|30 km|limitazion|zona|zone|camion/,'tra:edu':/monopattin|codice|velocit|patente|30 km|limite/,'tra:sco':/abbonament|bigliett|trasporto pubblic|metropol|bus|treni regionali|tariffa/,
 'dif:voto':/ucraina|missioni|leva|servizio|sanzion|basi|aiuti|africa|spesa|esercito|armi/,'dif:dip':/spesa|ucraina|palestina|sanzion|basi|esercito|flotta|caccia|missioni|armi/,'dif:con':/aiuti|ucraina|africa|spesa|armi|flotta|caccia|fondo/,
 'ist:cit':/riforma|elettorale|presiden|senato|capo dello|assemblee|partiti|lobby|conflitto|referendum|proporz|mandat|preferenz|voto|parlament|costituz|consigl/,'pa:pic':/concors|digital|federalis|fusione|province|perequaz|borghi|aree|servizi/,'giu:pov':/civil|process|separaz|difesa|giustizia|pene|carcer|tribunal|pace|cause|querel/,'giu:per':/process|civil|prescriz|carcer|tribunal|giustizia|pene|cause|stipendi|ergastol/,'giu:vit':/pene|carcer|ergastol|prescriz|stupro|amnistia/,
 'imp:quo':/ricerca|patent|export|turismo|industria|commess|appalt|fondo|incentiv|elettrodom|zone econ|banca/,'imp:occ':/industria|auto|semicondutt|acciai|export|zone econ|credito|ricerca|incentiv|patent|fondo|banca per/,'imp:der':/concorrenza|zone econ|sburocr|deregol|semplific/,'ban:pic':/banc|btp|titoli|risparm|obbligaz/,'ban:vig':/banc|moneta|credito|microcred|pagament|fondo sovrano/,
 'cul:cen':/muse|cinema|teatr|bibliot|banda|fibra|wi-fi|cultura|sport|musica|editoria|librer|festival/,'cul:anz':/digital|sportello|fatturaz|scontrin|identit/,'dir:gar':/cannabis|discrimin|omotrans|uguaglian|disabil|fine vita|eutanasia|diritti|indigen|genere|morire|suicidio/,'dir:scu':/omotrans|genere|cannabis|abort|sessual|uguaglian|discrimin|disabil|contraccez/,
 'cas:reg':/affitt|loyers|rent|miet|notti|alojament/,'cas:mor':/tetto|freno|affitti|canon/,'fam:bas':/bonus|assegn|sussid|dote|nascita|figli/};
const NOT142={'amb:scu':/pubblica|bacini/,'ist:pub':/mercato unico|cedu|catalog|monarchia|indipend/,'fam:aut':/surrog/,'lav:ind':/cervelli|talenti/,'imp:res':/marchio/,'tax:medi':/ires|irap|imprese|bollo/,'tax:picc':/transaz|cripto|robot|extra|contant/,'tax:serv':/rottamaz|condono|pace fiscale|stralcio/,'tax:bassi':/multinaz|precompil|fattur|scontrin|minima|pace|cripto|contant/,'lav:con':/omicidio/,'imp:occ':/start|botteg|elettrodom|marchio/,'imp:quo':/start|acciai|semicondutt/,'fam:pri':/gratuit/,'sic:rel':/confisca|coltell/,'san:pri':/stipendi/,'ene:com':/reattori in|uscita/,'ene:bas':/rigass|voli/,'scu:dif':/trasporti|medicina|merito|ricercat|libri/,'scu:per':/medicina|estate con/,'ban:rel':/moneta|cashback|banc|microcred/,'ist:leg':/distanza/,'imm:lin':/espuls|rimpatr/,'pen:spo':/pensionabile|quota|anticipat/,'pen:inf':/pensionabile|quota|anticipat/};
const okM=(m,t,K)=>{const q=t+':'+m[0];return !(ONLY[q]&&!ONLY[q].test(K.n))&&!(NOT142[q]&&NOT142[q].test(K.n))};

/* ---------- 5. abrogazioni ---------- */
const soften=(k,f,cut)=>Object.fromEntries(Object.entries(k.g).filter(([a,x])=>x<0||cut).map(([a,x])=>[a,+(x<0?-x*f:-x*cut).toFixed(2)]).filter(x=>x[1]));
const LEFT={san:'alla sanità',scu:'alla scuola',pen:'agli aiuti sociali',fam:'alle famiglie',lav:'a chi cerca lavoro',cas:'alla casa',tra:'ai trasporti',ope:'alle opere già avviate',ene:'alle bollette delle famiglie',amb:'all’ambiente',cul:'alla cultura',imm:'all’integrazione',dif:'alle forze armate',sic:'alla sicurezza',giu:'ai tribunali',pa:'ai comuni',imp:'alle imprese',ban:'a ridurre il debito',tax:'a tagli di tasse',ist:'ai comuni',dir:'ai servizi sociali'};
const AB=[
 ['ab_kee',k=>'Chi ne gode già conserva il diritto',k=>({g:soften(k,.35,.15),fc:.35,pos:{}}),k=>k.sv&&/pen|fam|lav|san|scu|cas|tra|cul|amb/.test(k.t)&&!/caporal|intelligenza|ispett|controll|cassa per|domenica|autorit|voli|ferrovie|autostrad|compagnia/.test(k.n)],
 ['ab_gra',k=>'Uscita in tre anni invece che subito',k=>({g:soften(k,.25,.1),fc:k.sv?.25:-.25,fr:k.tx?-.2:.25,pos:{},soft:.6}),k=>k.money&&!/leva|servizio militare/.test(k.n)],
 ['ab_dest',k=>'Metà dei risparmi resta '+(LEFT[k.t]||'agli stessi servizi'),k=>({g:soften(k,.3,0),fc:.5,pos:{}}),k=>k.sv&&k.bc>.004&&!/intelligenza/.test(k.n)],
 ['ab_med',k=>/success|patrim|sostanza|fortun/.test(k.n)?'Abolita solo per i patrimoni medi e piccoli':'Abolita solo per i redditi medio-bassi',k=>({g:{pre:.4,lav:.4,cet:-.8,imp:-.5},fr:.5,pos:{e:-.6}}),k=>k.t==='tax'&&k.sg&&!/dazi|plastic|minima del|co2|carbon|digital|voli|zuccher|plusval|transaz|bollo|banc|extra|precompil|fattur|entrata|valore aggiunto|\biva\b|consum|cedular|societ|corporat|impres/.test(k.n)],
 ['ab_cop',k=>'Il gettito perso è coperto da tagli agli sconti fiscali',k=>({g:{imp:-.5,cet:-.4},fr:.5,pos:{}}),k=>k.sg&&k.t==='tax'&&!/precompil|fattur/.test(k.n)],
 ['ab_nuo',k=>/mutu/.test(k.n)?'Vale solo per i nuovi mutui':/right to buy|acquisto delle case|disoccupaz/.test(k.n)?'Vale solo per le nuove domande':'Vale solo per i nuovi contratti',k=>({g:soften(k,.35,.25),pos:{},soft:.4}),k=>(k.t==='lav'||k.t==='cas')&&!k.sv&&!/omicidio|partecip|cogestion|sindacat|seconde|abitazioni second/.test(k.n)],
 ['ab_ava',k=>/cannabis/.test(k.n)?'I negozi autorizzati hanno un anno per chiudere':/velo|viso/.test(k.n)?'Le multe già date restano valide':/matrimon|unioni|same/.test(k.n)?'I matrimoni e le unioni già celebrati restano validi':/adozion/.test(k.n)?'Le adozioni già decise restano valide':/cittadinanz|permess|asilo|ingress/.test(k.n)?'Le domande già presentate seguono le vecchie regole':'I casi già avviati vanno avanti con le vecchie regole',k=>({g:soften(k,.2,.05),pos:{},soft:.4}),k=>/dir|giu|imm|fam|sic/.test(k.t)&&!k.sv&&!/quote|chiesa|laicit|crocif|abort|ottavo emend|gravidanza|braccialetto|quoziente|tetto al sussidio/.test(k.n)||/omicidio/.test(k.n)],
 ['ab_ris',k=>/cannabis/.test(k.n)?'Resta permesso l’uso medico':/velo|viso/.test(k.n)?'Il divieto resta in scuole, tribunali e uffici pubblici':/disabil/.test(k.n)?'Restano rampe e accessi in edifici e trasporti pubblici':/restrittiva|compromesso/.test(k.n)?'Permesso senza condizioni solo nelle prime otto settimane':/abort|ottavo emend|gravidanza/.test(k.n)?'Resta permesso in caso di violenza o pericolo per la salute':/morire|eutanasia|fine vita/.test(k.n)?'Al suo posto cure palliative gratuite per tutti':/two-child|tetto al sussidio/.test(k.n)?'Il sussidio pieno solo ai redditi più bassi':/matrimon|same/.test(k.n)?'Al suo posto un’unione civile con meno diritti':({giu:'Restano le garanzie decise dalla Corte costituzionale',dir:'Resta la tutela dalle discriminazioni più gravi',imm:'Eccezione per chi è nato o ha studiato nel Paese',fam:'Restano i diritti dei figli',sic:'Restano le pene per i casi più gravi'})[k.t],k=>({g:soften(k,.3,.15),pos:{}}),k=>/dir|giu|imm|fam|sic/.test(k.t)&&!k.sv&&!/quoziente/.test(k.n)],
 ['ab_con',k=>k.t==='scu'?'Ogni scuola può mantenere la regola':'Restano i controlli pubblici essenziali',k=>({g:soften(k,.3,.15),pos:{},cost:.0003}),k=>/amb|ene|imp|ban|cul|scu|san|tra|ope/.test(k.t)&&!k.sv&&!k.tx&&!/contraccez|indebitamento|tetto di spesa|btp|titoli di stato/.test(k.n)],
 ['ab_leg',k=>'In vigore dalla prossima legislatura',k=>({g:soften(k,.15,.1),pos:{},soft:.6}),k=>k.t==='ist'],
 ['ab_tra',k=>'I dati già pubblici restano consultabili',k=>({g:soften(k,.25,.05),pos:{},cost:.0001}),k=>k.t==='ist'&&/document|lobb|trasparen/.test(k.n)],
 ['ab_ass',k=>'Aiuto a chi con le nuove regole non potrà votare',k=>({g:soften(k,.3,.1),pos:{},cost:.0003}),k=>k.t==='ist'&&/voto (per|a |da|dall|elett)/.test(k.n)],
 ['ab_sti',k=>'Indennità ridotte: la spesa totale non cresce',k=>({g:{lav:.6,cet:.5,dip:-.2},cost:-.001,pos:{}}),k=>k.t==='ist'&&/parlamentari|seggi|deputati/.test(k.n)],
 ['ab_tet',k=>'Tetto più alto, ma non cancellato',k=>({g:soften(k,.45,.4),pos:{}}),k=>/tetto agli stipendi/.test(k.n)],
 ['ab_gra3',k=>'Restano esclusi i condannati per mafia e corruzione',k=>({g:soften(k,.45,.2),pos:{}}),k=>/incandidab/.test(k.n)],
 ['ab_lis',k=>'Resta l’alternanza tra uomini e donne nelle liste',k=>({g:soften(k,.4,.3),pos:{}}),k=>/quote di genere/.test(k.n)],
 ['ab_acc',k=>'Uscita concordata con gli altri Paesi',k=>({g:soften(k,.25,.1),pos:{},soft:.4}),k=>k.t==='dif'&&!/leva|servizio|legittima|riserva|palestina|territoriale/.test(k.n)],
 ['ab_pes',k=>'Solo per chi fa lavori pesanti',k=>({g:{pen:-(k.g.pen||0)*.45,lav:.3,gio:.6,imp:.3},fc:-.6,pos:{}}),k=>k.sp&&PENS.test(k.n)&&k.g.pen>0],
 ['ab_ctb',k=>'Costo pagato con contributi più alti alle grandi aziende',k=>({g:{imp:-1,lav:.3},rc:.5,pos:{e:-.6}}),k=>k.sp&&k.t==='pen'&&k.bc>.02],
 ['ab_sco',k=>/societ|corporat/.test(k.n)?'Aliquota bassa solo per le piccole imprese':/success/.test(k.n)?'Esenti le eredità piccole e medie':'Restano gli sconti per i redditi bassi',k=>({g:{pre:.6,lav:.5},fr:-.2,pos:{}}),k=>k.tx],
 ['ab_ent',k=>'Maggiori entrate a sanità e scuola',k=>({g:{pen:.5,stu:.4,dip:.3,lav:.2},cr:.4,pos:{}}),k=>k.tx],
 ['ab_vig',k=>'Al suo posto controlli più semplici sulle banche',k=>({g:{cet:.4,pen:.3,imp:-.3},cost:.0003,pos:{}}),k=>/dodd|glass|banc/.test(k.n)&&!k.money],
 ['ab_ter',k=>'Fondo per i territori che ci perdono',k=>({g:{rur:.9,agr:.2},cost:.01,pos:{}}),k=>k.t==='pa'],
 ['ab_sin',k=>'Confronto preventivo con sindacati e imprese',k=>({g:{lav:.3,imp:.3,dip:.2},pos:{},soft:.3}),k=>/lav|pen/.test(k.t)&&!/servizio civile/.test(k.n)],
 ['ab_inf',k=>'Al suo posto una campagna di informazione',k=>({g:{cet:.5,pen:.3,dip:.2},cost:.0005,pos:{}}),k=>k.t==='san'&&!k.money],
 ['ab_far',k=>'Resta gratuita sotto i 25 anni',k=>({g:soften(k,.5,.3),pos:{},cost:.001}),k=>/contraccez/.test(k.n)],
 ['ab_sco2',k=>'Si cambia dal prossimo anno scolastico',k=>({g:soften(k,.2,.05),pos:{},soft:.4}),k=>k.t==='scu'&&!k.sv],
 ['ab_gra2',k=>'Le regole restano per le grandi aziende',k=>({g:soften(k,.35,.2),pos:{}}),k=>/amb|ene|imp/.test(k.t)&&!k.money&&!/freno|nuclear|assicuraz/.test(k.n)],
 ['ab_can',k=>'Sconto fiscale a chi non alza il canone',k=>({g:{gio:.6,pre:.5,cet:.4},rev:-.003,pos:{}}),k=>k.t==='cas'&&/affitt|loyers|rent|miet|canon|casa/.test(k.n)],
 ['ab_aut',k=>'Controlli affidati a un’autorità indipendente',k=>({g:{cet:.5,stu:.4},cost:.0003,pos:{}}),k=>k.t==='ist'&&/partit|elettoral|incandid|rimbors|lobb|document|conflitt/.test(k.n)],
 ['ab_vol',k=>'Resta una riserva di volontari pagati',k=>({g:{pen:.6,rur:.5,gio:.2},cost:.004,pos:{}}),k=>k.t==='dif'&&/leva|servizio|riserva/.test(k.n)],
 ['ab_rel',k=>'Relazione al Parlamento sugli effetti',k=>({g:{cet:.4,stu:.3},cost:.0001,pos:{}}),k=>/dif|ban|sic|pa|amb|tra/.test(k.t)],
 ['ab_ser',k=>'Stessi servizi garantiti in ogni territorio',k=>({g:{pen:.5,lav:.4,rur:.3},cost:.004,pos:{}}),k=>k.t==='pa'],
 ['ab_fac',k=>'Resta facoltativo per chi lo vuole',k=>({g:soften(k,.4,.2),pos:{}}),k=>/cul|pen/.test(k.t)&&!k.money&&!/emittenz|televis|\blingua\b|\btv\b/.test(k.n)],
 ['ab_plu',k=>'Resta un limite a chi possiede troppi canali',k=>({g:{stu:.6,cet:.5,imp:-.6},pos:{}}),k=>/emittenz|televis/.test(k.n)],
 ['ab_pre',k=>'Sconto solo per le piccole imprese',k=>({g:{imp:.5,cet:.3},fr:.3,pos:{}}),k=>/imposta.*(plastic|imballagg)/.test(k.n)],
 ['ab_sic',k=>'Nuove centrali solo con il voto dei comuni vicini',k=>({g:{rur:.6,gio:.4,stu:.3,imp:-.3},pos:{}}),k=>/nuclear/.test(k.n)],
 ['ab_sce',k=>'Ogni coppia può scegliere come essere tassata',k=>({g:{cet:.6,pen:.3,gio:.3},pos:{}}),k=>/imposizione individuale/.test(k.n)],
 ['ab_dif',k=>'Resta il contributo sui prodotti più inquinanti',k=>({g:{gio:.6,stu:.5,imp:-.3},fr:.25,pos:{}}),k=>/imposta.*(plastic|imballagg)/.test(k.n)],
 ['ab_fig',k=>'Vantaggio fiscale riservato a chi ha figli',k=>({g:{lav:.5,pen:.2,gio:.2,cet:-.2},pos:{}}),k=>/imposizione individuale/.test(k.n)],
 ['ab_nor',k=>'Nuove regole pronte entro un anno',k=>({g:{cet:.4,stu:.2,dip:.1},pos:{},cost:.0002,soft:.3}),k=>true]];

const ABX=[['ab_sei',k=>'In vigore solo dopo sei mesi',k=>({g:soften(k,.15,.05),pos:{},soft:.4})],['ab_rl2',k=>'Relazione al Parlamento sugli effetti',k=>({g:{cet:.4,stu:.3},cost:.0001,pos:{}})]];

/* ---------- 6. leggi della città: voci scritte per ogni tipo di provvedimento ---------- */
const CY=[
 [/low emission|ulez|zfe|emissiezone|emisiones|umweltzone|area b\b|inquinanti|czystego|zone a faibles/,[['art','Deroga per artigiani e consegne','imp+.7 lav+.4 gio-.2'],['auto','Contributo ai redditi bassi per cambiare auto','c.004 lav+.6 pre+.5 rur+.2'],['avv','Sei mesi di soli avvisi, poi le multe','lav+.4 rur+.4 imp+.2 stu-.2 soft.3'],['bus','Più autobus verso i quartieri esclusi','c.004 rur+.5 lav+.3 gio+.2']]],
 [/congestion|congestione|trangsel|pricing/,[['res','Residenti del centro esenti o scontati','R-.12 cet+.6 pen+.4 rur-.3'],['bus','Tutti gli incassi ai mezzi pubblici','FR.6 gio+.5 stu+.5 lav+.4'],['ora','Si paga solo nelle ore di punta','R-.2 imp+.6 lav+.3 gio-.2'],['bas','Sconto a chi ha redditi bassi','R-.08 pre+.6 lav+.4']]],
 [/sosta|strisce blu|parkpick/,[['res','Primo permesso gratuito per i residenti','R-.15 cet+.5 pen+.5'],['neg','Prima mezz’ora gratis vicino ai negozi','R-.1 imp+.7'],['bus','Incassi ai mezzi pubblici','FR.5 gio+.5 stu+.4 lav+.2'],['app','Pagamento solo per i minuti usati','c.0005 gio+.3 imp+.3 pen-.1']]],
 [/pedonal|superilles|superill|autofrei|senza auto|low traffic|good move|pietonn|passeggiata|limitazioni del traffico|tuk-tuk/,[['car','Carico e scarico permesso al mattino','imp+.7 lav+.3 gio-.1'],['pan','Più panchine, alberi e ombra','C+.12 pen+.6 cet+.3'],['bus','Navetta gratuita dai parcheggi','c.002 pen+.4 rur+.5'],['est','Prova di sei mesi prima di renderla stabile','imp+.4 rur+.3 gio-.2 soft.4']]],
 [/30 km|vision zero|semafor|autovelox|piedibus|monopattin|gravidanza|strade e quartieri/,[['scu','Prima vicino a scuole e ospedali','pen+.5 lav+.3 cet+.2'],['att','Attraversamenti rialzati e illuminati','C+.2 c.001 pen+.5 cet+.3'],['avv','Cartelli e avvisi prima delle multe','lav+.3 rur+.3 pen-.1'],['dat','Incidenti pubblicati ogni mese','c.0002 cet+.4 stu+.2']]],
 [/ciclabil|bici|velib|fiets|radentsch|cicla/,[['sep','Piste separate dal traffico con cordoli','C+.2 gio+.5 stu+.4 imp-.2'],['par','Parcheggi sicuri per bici alle stazioni','C+.08 stu+.4 lav+.2 cet+.2'],['aut','Posti auto tolti solo se c’è un’alternativa','rur+.5 imp+.4 gio-.4 stu-.3'],['ele','Contributo per la bici elettrica','c.002 lav+.3 pen+.3']]],
 [/zanzara/,[['pro','Prodotti sicuri per persone e animali','C+.1 cet+.4 pen+.2'],['pri','Trattamenti anche nei cortili privati','C+.15 pen+.5 cet+.2'],['inf','Avvisi ai residenti il giorno prima','c.0001 pen+.3']]],
 [/taxi/,[['tar','Tariffa massima per aeroporto e stazioni','cet+.4 gio+.3 imp+.2 lav-.2'],['ind','Indennizzo a chi ha già la licenza','c.002 lav+.6'],['not','Turni di notte garantiti','gio+.5 stu+.3 lav-.1'],['ele','Licenze solo per auto elettriche','gio+.3 stu+.3 lav-.3']]],
 [/metro\b|metropolitan|tram|bus\b|autobus|transit|abbonamento|biglietto|passe |bono |trasport|deutschland|karta|jahres|car sharing|parcheggi di scambio|corsie prefer/,[['not','Corse anche di notte nel fine settimana','C+.1 gio+.6 stu+.4 lav+.2',/metro|tram|bus|autobus|transit|trasport|abbonamento|biglietto|passe|bono|deutsch|jahres/],['acc','Fermate e mezzi accessibili a tutti','C+.06 pen+.6 cet+.2',/metro|tram|bus|autobus|transit|corsie/],['con','Più controlli sui biglietti','C-.05 cet+.4 pen+.2 gio-.4',/abbonament|bigliett|passe|bono|trasport|deutsch|karta|jahres|bus|tram/],['neg','Indennizzi ai negozi vicini ai cantieri','C+.03 imp+.6',/metro|tram|linee|corsie/],['bas','Prezzo ancora più basso per i redditi bassi','C+.1 pre+.7 lav+.3',/abbonament|bigliett|passe|deutsch|jahres|karta/],['gua','Parcheggio custodito e bus incluso nel prezzo','C+.1 lav+.4 rur+.4',/parcheggi di/],['per','Auto anche nei quartieri lontani dal centro','C+.1 rur+.5 lav+.3',/car shar/]]],
 [/airbnb|affitti brevi|turistic|alojament|30 notti|vacancy|case vuote|sfitti|abbandonate/,[['pic','Esclusa la seconda casa di chi ne ha una sola','R-.12 cet+.7 pen+.4 gio-.3'],['ctr','Squadra di controllo e multe alte','c.0008 r.001 gio+.4 lav+.3 imp-.4'],['reg','Numero di registrazione su ogni annuncio','c.0002 cet+.3 gio+.2 imp-.2',/affitt|turist|aloj|notti|appart/],['cas','Incassi destinati alle case popolari','FR.6 pre+.6 gio+.4 lav+.3',/vacancy|vuote|sfitti|abbandon/]]],
 [/loyers|mietendeckel|controllo degli affitti|rent stab|affitti concordati|selective|licenze obblig|sfratt|casa e antisfratto|sportello casa/,[['pic','Esclusi i piccoli proprietari','cet+.7 pen+.4 gio-.3 stu-.3',/loyers|miet|controllo|rent|licenze/],['lav','Aumento permesso dopo lavori di ristrutturazione','cet+.4 imp+.5 lav-.2',/loyers|miet|controllo|rent/],['med','Mediazione gratuita tra inquilini e proprietari','c.0008 lav+.3 cet+.4'],['mor','Fondo per chi perde il lavoro','c.003 pre+.6 lav+.4'],['ctr','Controlli a campione sui contratti','c.0005 gio+.3 lav+.2 imp-.2',/loyers|miet|concord|rent|licenze/]]],
 [/case popolari|housing|gemeindebau|allm|affordable|costi|custos|edilizia sociale|alloggi|dublino|esproprio|requisiz|under 30/,[['lis','Priorità a chi è in lista da più tempo','lav+.4 pre+.4 pen+.2'],['gio','Un quarto delle case a giovani e studenti','gio+.6 stu+.5 pen-.2',/^(?!.*(student|under|infermier|senza)).*/],['ver','Edifici a basso consumo','C+.08 gio+.3 cet+.3 stu+.2'],['por','Portineria sociale e spazi comuni','C+.05 pen+.5 pre+.2'],['com','Indennizzo a prezzo di mercato','C+.3 imp+.8 cet+.6 pre-.2',/esproprio|requisiz/]]],
 [/senzatetto|sinhogar|marginalit|poveri|emporio|poverta|homeless/,[['str','Unità di strada tutte le notti','C+.12 gio+.4 stu+.4 cet+.1'],['lav','Percorsi di lavoro e di cura','C+.15 lav+.4 cet+.3 pre+.3'],['qua','Strutture distribuite in tutti i quartieri','cet+.4 pen+.4 imp+.2'],['ass','Gestione con le associazioni','C-.08 pen+.2 gio+.3 dip-.2']]],
 [/telecamere|video/,[['pri','Immagini cancellate dopo sette giorni','gio+.6 stu+.6 pen-.2 s-.3'],['nov','Niente riconoscimento dei volti','gio+.6 stu+.7 pen-.3 s-.3'],['per','Agenti che guardano le immagini in diretta','C+.3 pen+.5 cet+.2'],['luc','Più luce nelle strade sorvegliate','C+.2 pen+.4 gio+.3 cet+.2']]],
 [/polizi|vigili|policing|sicurezza|trygg|vigilance|daspo|zone rosse|bande/,[['for','Formazione su mediazione e primo soccorso','C+.05 c.0003 cet+.4 stu+.3 gio+.2'],['pie','Pattuglie a piedi anche nelle periferie','C+.1 pen+.5 rur+.4 lav+.2'],['edu','Educatori di strada per i ragazzi','C+.12 c.0005 gio+.5 pre+.4 pen-.1 s-.3'],['rap','Dati sugli interventi pubblicati ogni mese','c.0002 cet+.4 stu+.3 dip-.1'],['tem','Misura limitata a sei mesi','gio+.5 stu+.5 pen-.3 soft.4',/daspo|zone rosse/]]],
 [/movida|notte|night/,[['ins','Contributo ai locali per isolare il rumore','c.001 imp+.5 pen+.3 gio+.2'],['fin','Orari più lunghi solo nel fine settimana','gio+.6 stu+.5 imp+.4 pen-.3'],['bus','Mezzi notturni potenziati','c.003 gio+.6 stu+.5 lav+.2'],['res','Tavolo fisso tra residenti e gestori','c.0001 pen+.4 imp+.3 cet+.2']]],
 [/asil|nid[oi]|kinder|forskola|bambini|bebe|natalita|centri estivi|mense gratuite|doposcuola|scuole aperte|guarderia/,[['red','Tariffa o contributo in base al reddito','C-.12 pre+.5 cet-.5',/^(?!.*bassi).*/],['lun','Orario lungo per chi lavora fino a sera','C+.12 lav+.7',/asil|nid|kinder|forsk|centri|doposc|scuole ap/],['dis','Posti e personale per i bambini con disabilità','C+.06 pen+.2 cet+.4 lav+.2',/asil|nid|kinder|forsk|centri|doposc|scuole ap|mense/],['per','Educatori assunti stabilmente','C+.1 dip+.7 gio+.2',/asil|nid|kinder|forsk|centri|doposc|scuole ap/],['ter','Importo doppio dal terzo figlio','C+.1 rur+.3 pen+.3 lav+.3',/bebe|natal|cura dei/]]],
 [/mens[ae]|pasti|scolastic/,[['bas','Gratis per i redditi più bassi','C+.12 pre+.7 lav+.3',/tariffa|bio/],['loc','Prodotti freschi del territorio','C+.08 agr+.7 rur+.4 cet+.2',/^(?!.*chilometro).*/],['cuc','Cucine interne alle scuole','C+.15 dip+.5 cet+.3 imp-.3'],['spr','Cibo avanzato alle associazioni','pre+.4 gio+.3 pen+.2'],['alb','Alberi e ombra anche nei cortili vicini','C+.1 pen+.3 gio+.3',/cortil/]]],
 [/scuol|efficient|edifici pubblici|solar|caldaie|teleriscald|led\b|ricarica|illuminazione/,[['pri','Prima gli edifici messi peggio','cet+.4 lav+.3 pre+.2',/scuol|efficient|edific|caldaie/],['loc','Lavori affidati a imprese del territorio','imp+.5 lav+.4 C+.05'],['bas','Costo coperto per i redditi bassi','C+.15 pre+.7 pen+.3',/caldaie|telerisc/],['tar','Tariffa agevolata per i residenti','C+.06 cet+.4 lav+.3',/ricarica|telerisc/],['est','Lavori solo d’estate','C+.06 lav+.3 stu+.3',/scuol/],['smo','Luci che si abbassano quando non serve','C-.08 gio+.3 cet+.2 pen-.2',/led|illumin/],['com','Energia in più alle famiglie del quartiere','pre+.5 lav+.2 C+.03',/solar|edific/]]],
 [/alber|verdi|\borti\b|parchi gioc|cani|fontan|strade fresche|coole/,[['man','Manutenzione garantita per cinque anni','C+.15 pen+.4 cet+.4'],['cal','Prima i quartieri con meno verde','lav+.4 pre+.5 cet-.1'],['ass','Affidati a scuole e associazioni','C-.08 stu+.4 pen+.3 dip-.1'],['bag','Bagni e fontanelle vicino','C+.1 pen+.5 lav+.2',/parchi|cani|orti|alber/]]],
 [/rifiut|raccolta|tari\b|termovalor|imballagg|repair/,[['fam','Sconto alle famiglie numerose','C+.02 R-.08 lav+.5 pen+.3',/rifiut|tari|raccolta/],['iso','Isole ecologiche aperte la sera','C+.08 c.0005 lav+.4 gio+.2',/raccolta|rifiut|tari/],['ctr','Telecamere contro chi abbandona rifiuti','c.0006 pen+.4 cet+.4 gio-.2',/raccolta|rifiut|tari/],['ari','Dati sull’aria pubblicati in diretta','c.0004 gio+.6 stu+.5 cet+.2',/termoval/],['com','Sconto in bolletta a chi vive vicino','C+.05 rur+.6 pen+.4',/termoval/],['vuo','Premio a chi restituisce i contenitori','R-.15 gio+.4 stu+.3 lav+.2',/imball/],['scu','Laboratori nelle scuole','c.0002 stu+.4 gio+.3',/repair|imball/]]],
 [/idric|acqua|eau/,[['tar','Tariffa sociale per i redditi bassi','C+.06 pre+.6 lav+.3'],['tec','Contatori che segnalano le perdite','C+.1 cet+.4 imp+.2 gp.0002'],['cit','Utenti nel consiglio di amministrazione','gio+.3 stu+.3 cet+.3 imp-.2'],['can','Lavori di notte per ridurre i disagi','C+.06 imp+.4 lav+.1']]],
 [/soggiorno|sejour|toerist|tasturis|tassa turistica|irpef|kommunalskatt|opcentiemen|business rates|levy|cosap|dehors|patrimonio immob/,[['bas','Esenti i redditi bassi','R-.12 pre+.8 lav+.5',/irpef|kommunal|opcent/],['ser','Entrate legate a servizi scelti dai cittadini','FR.4 cet+.5 lav+.4 pen+.3',/irpef|kommunal|opcent|soggiorno|sejour|toerist|turis|levy/],['ost','Meno cara per ostelli e campeggi','R-.08 gio+.4 imp+.3',/soggiorno|sejour|toerist|turis/],['cul','Una parte a musei e pulizia del centro','FR.3 cet+.5 imp+.3',/soggiorno|sejour|toerist|turis/],['per','Solo nelle strade meno frequentate','R+.4 rur+.2 cet+.3 imp-.4',/cosap|rates/],['ass','Più sconto a chi assume','R-.15 lav+.5 imp+.3',/cosap|rates|dehors/],['spa','Passaggio libero per carrozzine e passeggini','pen+.6 cet+.2 imp-.2',/dehors/],['soc','Una quota resta per case e associazioni','R-.25 pre+.6 gio+.3 imp-.2',/patrimonio/],['ast','Aste pubbliche con prezzo minimo','R+.05 cet+.5 lav+.2 imp-.2',/patrimonio/],['cas','Meno oneri per chi fa case accessibili','R-.12 lav+.4 gio+.4 imp+.4',/levy/]]],
 [/muse|bibliot|palestr|stadio|stadi|piscin|wi-fi|unioni civili|slot/,[['ser','Aperto anche la sera','C+.1 gio+.5 stu+.4 lav+.2',/muse|bibliot|palestr|pisc/],['gio','Gratis fino a 25 anni','C+.08 gio+.6 stu+.6 pen-.1',/muse|palestr|pisc|stad/],['qua','Aperto alle squadre del quartiere','C+.04 gio+.5 lav+.3 imp-.2',/stad|palestr|pisc/],['pri','Gestore privato con prezzi fissati dal comune','C-.15 imp+.5 dip-.4 lav-.1 e+.4',/stad|palestr|pisc|muse/],['stu','Sale studio e prestito digitale','C+.06 stu+.7 gio+.3',/bibliot/],['dat','Niente raccolta di dati personali','cet+.4 stu+.4 gio+.2',/wi-fi/],['per','Prima nelle periferie','rur+.3 lav+.4 pre+.4 cet-.1',/wi-fi|bibliot/],['con','Consulenza notarile gratuita','c.0003 cet+.4 pen+.3',/unioni/],['agg','Personale formato all’accoglienza','c.0002 gio+.4 stu+.4 dip+.1',/unioni/],['ora','Orari ridotti per le sale già aperte','pen+.5 cet+.3 imp-.4',/slot/],['cur','Sportello per chi non riesce a smettere','c.0006 pre+.5 pen+.4',/slot/]]],
 [/turis|eventi|mercat|botteg|negoz|start|coworking|cooperativ|omonia|centro/,[['art','Quota riservata ad artigiani e produttori locali','rur+.4 agr+.3 imp+.3 cet+.1',/mercat|botteg|event|turis|coop/],['bas','Affitti bassi per chi inizia','C+.12 gio+.6 imp+.3 pre+.2',/start|cowork|botteg|mercat|coop/],['res','Limiti di rumore a tutela dei residenti','pen+.6 cet+.4 imp-.4 gio-.2',/event|turis|omonia/],['per','Iniziative anche fuori dal centro','C+.06 rur+.5 lav+.3',/event|turis/],['pul','Pulizia straordinaria pagata dagli organizzatori','C-.06 pen+.3 cet+.4 imp-.4',/event/],['mos','Prodotti freschi a prezzi calmierati','C+.05 lav+.4 pre+.5 imp-.2',/mercat|botteg|coop/],['don','Metà dei posti alle giovani imprenditrici','gio+.5 stu+.4 imp-.1',/start|cowork/],['uni','Collegamento con le università','C+.03 stu+.6 gio+.3',/start|cowork/]]],
 [/bilancio partec|budget part|budzet|municip|juntas|online|app del|digitale|orari degli|partecipate|identita|santuario|consulta|bagni|cremator|fondi di ripresa|ripresa/,[['per','Quota minima per le periferie','rur+.3 lav+.5 pre+.5 cet-.2',/bilancio|budget|budzet|municip|juntas|ripresa|bagni/],['sed','Votano anche i ragazzi dai sedici anni','gio+.6 stu+.6 pen-.2',/bilancio|budget|budzet|consulta/],['tem','Lavori scelti pronti entro un anno','C+.08 cet+.5 dip-.3',/bilancio|budget|budzet|ripresa/],['anz','Aiuto di persona a chi non usa internet','c.0006 pen+.7 lav+.1',/online|app|digital|orari/],['dat','Dati personali protetti','c.0002 cet+.4 stu+.4',/app|digital|identita/],['dip','Nessun esubero tra i dipendenti','C+.05 R-.2 dip+.8 cet-.2',/partecipate|digital/],['nom','Nomine per concorso, non per tessera','cet+.6 stu+.4 dip-.1',/partecipate|municip|juntas/],['ape','Aperti anche di sera e la domenica','C+.15 pen+.3 imp+.3 lav+.2',/bagni|orari/],['tar','Tariffe ridotte per chi ha redditi bassi','C+.05 pre+.5 pen+.3',/crem/],['leg','Aiuto legale gratuito','c.0008 pre+.5 stu+.4 rur-.3 pen-.2',/identita|santuario/],['pen','Esclusi i condannati per reati gravi','pen+.6 rur+.6 cet+.3 stu-.4 v+.6',/santuario|identita/],['par','Parere obbligatorio sulle scelte che li riguardano','gio+.5 stu+.4 dip-.1',/consulta/],['ant','Controlli antimafia sugli appalti','c.0003 cet+.5 imp-.2',/ripresa|online/]]]
];
/* casi che una parola sola manderebbe nel gruppo sbagliato: si guardano per primi */
const CY0=[
 [/chilometro zero/,[['bas','Gratis per i redditi più bassi','C+.12 pre+.7 lav+.3'],['cuc','Cucine interne alle scuole','C+.15 dip+.5 cet+.3 imp-.3'],['spr','Cibo avanzato alle associazioni','pre+.4 gio+.3 pen+.2'],['agr','Contratti diretti con gli agricoltori della provincia','agr+.8 rur+.5 imp-.2']]],
 [/cortili scolastici/,[['ape','Cortili aperti al quartiere il pomeriggio','C+.08 lav+.4 gio+.4 dip-.1'],['alb','Alberi e ombra anche nelle strade vicine','C+.1 pen+.4 gio+.3'],['dep','Lavori scelti insieme a scuole e genitori','c.0002 cet+.4 stu+.3']]],
 [/cortili|corti dei/,[['fac','Contributo anche per le facciate','C+.2 cet+.5 imp+.3'],['bas','Quota coperta per i redditi bassi','C+.12 pre+.6 pen+.3'],['ver','Meno cemento, più verde e biciclette','C+.05 gio+.4 stu+.4']]],
 [/portierato/,[['spe','Spesa e farmaci a casa per gli anziani','C+.12 pen+.7'],['lav','Posti riservati a chi cerca lavoro','lav+.4 pre+.5'],['ore','Presenti anche la sera e nel fine settimana','C+.2 pen+.4 cet+.4 lav+.2']]],
 [/sportivi|palestre|piscin/,[['gio','Gratis fino a 25 anni','C+.08 gio+.6 stu+.6 pen-.1'],['qua','Orari riservati alle squadre del quartiere','C+.04 gio+.5 lav+.3 imp-.2'],['pri','Gestore privato con prezzi fissati dal comune','C-.15 imp+.5 dip-.4 lav-.1 e+.4'],['dis','Impianti accessibili a chi ha una disabilità','C+.06 pen+.4 cet+.4']]],
 [/slot/,[['ora','Orari ridotti anche per le sale già aperte','pen+.5 cet+.3 imp-.4'],['cur','Sportello per chi non riesce a smettere','c.0006 pre+.5 pen+.4'],['bar','Sconto sui tributi ai bar che tolgono le macchine','r-.0006 imp+.5 cet+.3'],['ctr','Controlli sui minori e multe alte','c.0002 pen+.4 lav+.2 imp-.3']]],
 [/manutenzione e messa in sicurezza delle scuole/,[['pri','Prima gli edifici messi peggio','cet+.4 lav+.3 pre+.2'],['est','Lavori solo d’estate','C+.06 lav+.3 stu+.3'],['ene','Insieme, isolamento e finestre nuove','C+.2 gio+.4 stu+.3 cet+.3'],['dat','Stato di ogni scuola pubblicato online','c.0002 cet+.5 dip-.1']]],
 [/biglietto unico per i musei/,[['ser','Aperti anche la sera','C+.12 gio+.5 stu+.4 lav+.2'],['tur','Prezzo più alto per i turisti','R+.2 cet+.4 imp-.3'],['scu','Visite gratuite per le scuole','C+.05 stu+.6 gio+.3'],['pic','Dentro anche i musei piccoli e di periferia','C+.05 cet+.3 rur+.3 lav+.2']]],
 [/bagni pubblici/,[['ore','Aperti anche di sera e la domenica','C+.15 pen+.4 imp+.3 lav+.2'],['acc','Accessibili a carrozzine e passeggini','C+.1 pen+.5 cet+.3'],['bar','Accordo con bar e negozi, rimborsati dal comune','C-.1 imp+.5 pen+.2'],['per','Anche nei mercati e nelle periferie','C+.12 lav+.4 pre+.3']]],
 [/tassa turistica/,[['ser','Entrate legate a servizi scelti dai cittadini','FR.4 cet+.5 lav+.4 pen+.3'],['ost','Meno cara per ostelli e campeggi','R-.08 gio+.4 imp+.3'],['cul','Una parte a musei e pulizia del centro','FR.3 cet+.5 imp+.3']]],
 [/accoglienza turistica/,[['per','Iniziative anche fuori dal centro','C+.06 rur+.5 lav+.3'],['vol','Volontari formati e assicurati','C+.05 gio+.5 stu+.4'],['imp','Impianti riaperti ai quartieri dopo gli eventi','C+.05 gio+.4 lav+.4']]],
 [/consulta giovanile/,[['par','Parere obbligatorio sulle scelte che li riguardano','gio+.5 stu+.4 dip-.1'],['fon','Un piccolo fondo per i loro progetti','C+.5 c.0003 gio+.6 stu+.5'],['scu','Rappresentanti eletti nelle scuole','stu+.5 gio+.3 cet+.1']]],
 [/identita municipale/,[['leg','Aiuto legale gratuito','c.0008 pre+.5 stu+.4 rur-.3 pen-.2'],['dat','Dati personali non condivisi con altri uffici','stu+.5 gio+.3 rur-.4 v-.4'],['ser','Vale anche per biblioteche, cure e trasporti','C+.1 pre+.5 lav+.3']]],
 [/beni confiscati/,[['gio','Metà dei beni a cooperative di giovani','gio+.6 stu+.4'],['ris','Fondo per rimettere a posto gli edifici','c.0015 lav+.4 imp+.3 cet+.3'],['cas','Una parte diventa casa popolare','pre+.7 lav+.3 imp-.2'],['ass','Assegnazione entro sei mesi','cet+.4 dip-.2']]],
 [/barriere architett/,[['pri','Prima scuole, uffici e fermate','pen+.4 cet+.3 stu+.2'],['neg','Contributo ai negozi per rampe e ingressi','c.001 imp+.6 pen+.3'],['ass','Scelte fatte con le associazioni delle persone disabili','cet+.4 pen+.3'],['pia','Controllo su ogni nuovo cantiere','c.0002 pen+.3 imp-.2']]],
 [/domiciliare|kaigo/,[['not','Assistenza anche la notte e nei festivi','C+.2 pen+.8 lav+.3'],['bas','Gratis per i redditi bassi','C+.12 pre+.6 pen+.4'],['fam','Aiuto e pause per i familiari che assistono','C+.1 lav+.5 cet+.4'],['tec','Telefono e allarme per chi vive solo','C+.05 pen+.5 cet+.2']]],
 [/antiviolenza/,[['nuo','Un posto protetto in ogni zona','C+.25 gio+.5 lav+.3 cet+.3'],['lav','Aiuto per trovare casa e lavoro','C+.2 gio+.4 pre+.4 lav+.3'],['scu','Incontri nelle scuole','c.0003 stu+.5 gio+.4 rur-.1'],['tem','Fondi garantiti per tre anni','C+.1 cet+.4 dip+.2']]],
 [/cittadinanza onoraria|corsi di italiano|nuovi cittadini/,[['ser','Corsi serali per chi lavora','C+.15 lav+.5 imp+.2'],['bam','Spazio per i bambini durante le lezioni','C+.1 lav+.3 gio+.3'],['ass','Gestione con scuole e associazioni','C-.08 gio+.3 pen+.1 dip-.1'],['edu','Anche regole comuni e diritti','pen+.4 rur+.3 stu+.1']]],
 [/grattacieli|quartieri dismessi|ex caserme|barrios|periferie$|mokumitsu/,[['cas','Una quota di case a canone calmierato','C+.08 pre+.6 lav+.4 gio+.4 imp-.4'],['ver','Un terzo degli spazi a verde pubblico','C+.06 gio+.5 cet+.4 pen+.3 imp-.3'],['res','Progetto discusso con i residenti','c.0003 cet+.4 pen+.4 soft.3'],['ser','Prima scuole, trasporti e negozi','C+.1 lav+.4 cet+.4 pen+.2']]],
 [/antisismico|alluvioni/,[['scu','Prima scuole e ospedali','lav+.4 pen+.4 cet+.3'],['all','Avvisi di allarme sul telefono','c.0003 pen+.3 gio+.3 cet+.2'],['pri','Contributo anche per le case private','C+.25 cet+.6 pen+.4'],['man','Pulizia di fossi e fiumi ogni anno','C+.1 rur+.6 agr+.4']]],
 [/fecondazione/,[['bas','Gratis per i redditi bassi','C+.15 pre+.6 lav+.3'],['eta','Limite di età più alto','C+.12 gio+.3 cet+.4 rur-.2'],['psi','Sostegno psicologico alle coppie','C+.05 cet+.3 gio+.3']]],
 [/coffeeshop/,[['tur','Vendita solo ai residenti','pen+.5 rur+.3 imp-.5 gio-.2'],['scu','Nessun locale vicino alle scuole','pen+.5 cet+.3'],['tas','Incassi alla prevenzione tra i ragazzi','r.0008 c.0008 cet+.4 pen+.4 gio+.2'],['fil','Forniture controllate, non dal mercato illegale','cet+.4 gio+.3 pen+.2']]],
 [/consumo di suolo/,[['rec','Aiuti a chi recupera edifici vuoti','c.002 imp+.6 cet+.4'],['agr','Terreni liberi affittati a giovani agricoltori','agr+.5 gio+.4 rur+.2'],['ecc','Eccezione per scuole e case popolari','pre+.5 lav+.4 gio-.2'],['pia','Progetti già approvati vanno avanti','imp+.7 stu-.4 gio-.4']]],
 [/senzatetto|housing first/,[['str','Unità di strada tutte le notti','C+.12 gio+.4 stu+.4 cet+.1'],['lav','Percorsi di lavoro e di cura','C+.15 lav+.4 cet+.3 pre+.3'],['qua','Strutture distribuite in tutti i quartieri','cet+.4 pen+.4 imp+.2'],['ass','Gestione con le associazioni','C-.08 pen+.2 gio+.3 dip-.2']]],
 [/alloggi sfitti|recupero degli alloggi/,[['lis','Priorità a chi è in lista da più tempo','lav+.4 pre+.4 pen+.2'],['ver','Lavori anche per ridurre i consumi','C+.12 gio+.3 cet+.3'],['aut','Inquilini che fanno i lavori scontati dal canone','C-.1 lav+.5 gio+.3 imp-.2'],['tem','Case consegnate entro un anno','C+.1 pre+.5 lav+.3 dip-.2']]],
 [/esproprio|requisizione/,[['com','Indennizzo a prezzo di mercato','C+.3 imp+1 cet+.6 pre-.2'],['can','Canone legato al reddito di chi ci abita','C+.05 pre+.7 lav+.5'],['pic','Esclusi i proprietari con meno di dieci case','cet+.7 imp+.5 stu-.3'],['inq','Inquilini nella gestione','stu+.5 gio+.4 lav+.3 imp-.3']]],
 [/under 30/,[['bas','Contributo più alto per i redditi bassi','C+.1 pre+.6 gio+.3'],['con','Solo con contratti registrati','cet+.4 lav+.2 imp-.2'],['stu','Vale anche per gli studenti fuori sede','C+.12 stu+.8']]],
 [/mense gratuite e programmi|bambini in poverta/,[['est','Attivo anche durante le vacanze','C+.15 lav+.5 pre+.5'],['spo','Sport e musica gratuiti','C+.12 gio+.6 lav+.3'],['aut','Iscrizione automatica, senza domanda','C+.1 pre+.6 dip-.1'],['ass','Gestione con le associazioni','C-.08 pen+.2 gio+.3 dip-.2']]],
 [/gravidanza e disabili/,[['mul','Multe doppie a chi li occupa','r.0002 pen+.4 cet+.3 rur-.1'],['app','Posti liberi visibili dal telefono','c.0002 cet+.3 gio+.3'],['osp','Più posti vicino a ospedali e uffici','C+.1 pen+.5']]],
 [/autovelox/,[['avv','Cartelli e avvisi prima delle multe','lav+.4 rur+.4 pen-.1'],['str','Incassi usati per strade più sicure','FR.6 cet+.5 pen+.3 lav+.2'],['scu','Prima vicino a scuole e ospedali','pen+.5 lav+.2 cet+.2'],['red','Multe legate al reddito','lav+.4 pre+.5 imp-.4 cet-.3 e-.4']]],
 [/monopattini/,[['par','Parcheggi obbligatori, niente mezzi sui marciapiedi','pen+.7 cet+.4 gio-.2'],['cas','Casco e targa per tutti','pen+.5 cet+.3 gio-.5 stu-.4'],['vel','Velocità ridotta nelle aree pedonali','pen+.5 lav+.2 gio-.2'],['num','Numero massimo di mezzi per società','cet+.3 pen+.4 imp-.3']]],
 [/polizia ai servizi sociali/,[['psi','Squadre di psicologi per le crisi','C+.1 c.001 gio+.6 stu+.6 cet+.2'],['gra','Trasferimento graduale in tre anni','pen+.5 dip+.5 gio-.3 soft.4'],['age','Nessun agente licenziato','dip+.7 pen+.4 stu-.3'],['dat','Reati e interventi pubblicati ogni mese','c.0002 cet+.4 stu+.3']]],
 [/tuk-tuk/,[['num','Numero massimo di licenze','cet+.5 pen+.4 imp-.4'],['ele','Solo mezzi elettrici','gio+.5 stu+.4 imp-.4'],['per','Percorsi vietati nelle vie strette','pen+.5 cet+.3 imp-.3']]],
 [/tetti verdi/,[['con','Contributo per gli edifici già esistenti','c.002 cet+.5 gio+.3'],['sol','Ammessi anche pannelli solari al loro posto','imp+.5 gio+.3 stu+.2'],['pic','Esclusi gli edifici piccoli','imp+.5 cet+.4 gio-.2'],['acq','Raccolta dell’acqua piovana','C+.05 gio+.3 agr+.2 stu+.2']]],
 [/omonia/,[['luc','Più luce e presidio la sera','C+.08 pen+.5 cet+.4'],['neg','Affitti bassi per i negozi che riaprono','C+.1 imp+.6 lav+.2'],['soc','Aiuto a chi vive in strada, non solo sgomberi','C+.08 gio+.4 stu+.4 pre+.3 pen-.1']]],
 [/tutti i mezzi/,[['tem','Vale novanta minuti su ogni mezzo','C+.12 lav+.5 stu+.4'],['bas','Prezzo ancora più basso per i redditi bassi','C+.1 pre+.7 lav+.3'],['pro','Esteso ai comuni vicini','C+.15 rur+.9 lav+.3'],['car','Si paga anche con la carta alla fermata','c.0005 gio+.4 imp+.2 pen-.1']]],
 [/ciclabili e pedonal/,[['sep','Piste separate dal traffico con cordoli','C+.2 gio+.5 stu+.4 imp-.2'],['car','Carico e scarico permesso al mattino','imp+.7 lav+.3 gio-.1'],['bus','Navetta gratuita dai parcheggi','c.002 pen+.4 rur+.5'],['est','Prova di sei mesi prima di renderla stabile','imp+.4 rur+.3 gio-.2 soft.4']]]
];
const CYX=[['res','Incontri con i residenti prima di partire','c.0002 cet+.4 pen+.3 soft.2'],['dat','Risultati pubblicati ogni sei mesi','c.0002 cet+.4 stu+.2'],['per','Prima i quartieri che ne hanno più bisogno','lav+.4 pre+.4 rur+.2 cet-.2']];

/* ---------- 7. leggi dei singoli Paesi che avevano solo due voci generiche ---------- */
const NAZ={
dk_tax:[['Sconto alle aziende che riducono le emissioni','R-.15 agr+1 rur+.7 gio-.2'],['Gettito reinvestito nelle campagne','c.012 rur+1 agr+1'],['Aliquota più bassa nei primi cinque anni','R-.25 agr+.8 rur+.5 gio-.5 stu-.4'],['Fondo per trasformare terreni in boschi','c.004 gio+.6 stu+.5 rur+.2']],
dk_ghetto:[['Nessuna demolizione senza una casa alternativa','C+.2 gio+.6 stu+.6 pre+.7 v-.5'],['Asilo obbligatorio per imparare il danese','C+.1 pen+.3 cet+.3 gio-.2'],['Nuovi negozi e servizi nel quartiere','C+.15 imp+.4 lav+.4'],['Tolto il criterio dell’origine degli abitanti','gio+1 stu+1 pen-.6 rur-.6 v-1.5']],
dk_flex:[['Sussidio più alto nei primi tre mesi','C+.15 lav+.7 pre+.5'],['Formazione obbligatoria per chi cerca lavoro','C+.1 imp+.4 cet+.3 pre-.2'],['Preavviso più breve per i licenziamenti','imp+.8 lav-.8 e+.6']],
dk_pens:[['Uscita anticipata per i lavori pesanti','C+.12 lav+1.2 pen+.3'],['Aumento fermato se cala la speranza di vita','C+.05 pen+.6 lav+.5'],['Pensione parziale con lavoro ridotto','C+.03 pen+.5 cet+.4 imp+.2']],
dk_forsv:[['Quota per il sostegno all’Ucraina','C+.05 cet+.3 v-.4 rur-.1'],['Difesa delle coste e della Groenlandia','C+.06 rur+.4 pen+.4 v+.3'],['Finanziato con un giorno festivo in meno','C-.15 imp+.4 lav-1 pen-.6']],
dk_bro:[['Pedaggio ridotto per i pendolari','C+.05 lav+.6 rur+.3'],['Binari pronti insieme alla strada','C+.06 gio+.5 stu+.4 cet+.2'],['Tutela dei fondali e dei pescatori','C+.04 gio+.5 agr+.4 imp-.2']],
dk_kirke:[['Giornata in più pagata in busta','R-.3 lav+1.2 pen+.4 imp-.4'],['Il giorno festivo torna se i conti migliorano','R-.05 lav+.5 pen+.5'],['Contributo alla Chiesa solo volontario','c-.003 gio+.5 stu+.4 pen-.6 rur-.5 s-1']],
ro_spec:[['Solo per chi va in pensione da adesso','C+.15 dip+1.5 lav-.6 pre-.7'],['Esclusi i militari','C+.08 dip+.7 pen+.2 pre-.3'],['Assegno mai sopra l’ultimo stipendio netto','C+.1 dip+1 lav-.3 pre-.4'],['I risparmi vanno alle pensioni minime','C+.15 pre+1 pen+1']],
ro_progr:[['Due scaglioni soltanto, 10% e 16%','R-.35 cet+1.5 imp+1.4 pre-.8 e+2'],['Sotto il salario minimo non si paga','R-.25 pre+1.2 lav+.8'],['Detrazione per ogni figlio','R-.15 cet+.8 lav+.5'],['Si parte tra due anni','R-.2 imp+.8 cet+.6']],
ro_unire:[['Solo cooperazione economica','C-.05 rur-.8 cet+.5 imp+.6 v-1'],['Prima serve un referendum nei due Paesi','C+.02 cet+.6 stu+.3 rur-.3'],['Fondi per strade e ospedali oltre confine','C+.06 pre-.4 stu+.3 rur+.2'],['Restano fuori le zone contese','cet+.4 imp+.4 rur-.6 s-.5']],
ro_iva:[['Solo su cibo e medicine','R+.5 pre+.3 imp-1.2 rur-.3'],['Si scende di un punto l’anno','R+.35 pre-.8 lav-.6 imp-.3'],['Solo se il deficit scende sotto il 5%','R+.3 cet+.8 pre-1 lav-.7'],['Controlli sui prezzi nei negozi','C+.01 pre+.6 lav+.4 imp-.5']],
ro_siculi:[['Più poteri a tutti i distretti, non solo a quelli ungheresi','rur+1.2 lav+.8 pen+.6 s+2'],['Solo tutela della lingua e della scuola','rur+1.5 lav+1 pen+1 stu-.3 s+2'],['Bilancio controllato da Bucarest','rur+.6 lav+.4 stu-.2 s+1'],['Garanzie per i romeni che vivono lì','rur+.9 pen+.6 s+.8']],
ro_rientro:[['Vale anche per medici e infermieri del pubblico','c.02 pen+.6 dip+1'],['Solo per chi va nelle zone povere','C-.05 rur+.6 gio-.5 imp-.4'],['Tre anni di sconti invece di cinque','C-.05 gio-.5 imp-.3 cet+.2'],['Stessi sconti ai giovani rimasti','c.06 gio+1.2 stu+.6']],
ro_boschi:[['Esclusa la legna da ardere delle famiglie','rur+1.4 agr+.6 stu-.4 gio-.3'],['Controlli affidati a cittadini e associazioni','C-.01 stu+.6 gio+.4 rur-.5 s-.5'],['Multe più alte alle grandi segherie','stu+.4 lav-.3 imp-.7 cet+.2'],['Fondi ai comuni che proteggono i boschi','C+.02 rur+1 agr+.4']],
ro_a8:[['Pedaggio per i camion','C-.08 imp-.8 agr-.3'],['Prima le tangenziali e i ponti urgenti','C-.12 rur+.6 imp-.7 lav-.4'],['Controllo antimafia su tutti gli appalti','C+.01 cet+.8 stu+.4 imp-.2'],['Gallerie per il passaggio degli orsi','C+.04 stu+1 gio+.6 rur+.2']],
cz_tv:[['Somma fissa per legge, che il governo non può tagliare','C+.1 cet+.8 stu+1 gio+.4 s-1 v-.6'],['Canone tolto solo a pensionati e redditi bassi','C-.5 pen+.6 pre+.8 lav-.6 stu+.5'],['Consiglio della televisione scelto senza i partiti','cet+.7 stu+.7 s-1 v-.4'],['Televisione e radio unite in un solo ente','C-.15 dip-.4 imp+.3']],
cz_65:[['Aumento solo per chi fa lavori d’ufficio','C-.35 lav-.4 cet-.3 imp+.5'],['Uscita prima per lavori pesanti','C+.12 lav+.9 pre+.3'],['Premio a chi resta al lavoro dopo i 65 anni','C-.1 imp+.5 pen+.5'],['Verifica dei conti ogni cinque anni','C-.05 cet+.4 imp+.3 pen-.3']],
cz_reatt:[['Reattori piccoli al posto dei due grandi','C-.3 imp-.3 gio+.2 cet+.2'],['Fornitori scelti tra imprese ceche ed europee','C+.05 lav+.6 imp+.3 v-.3'],['Fondo per i comuni vicini alla centrale','C+.03 rur+.6'],['Ingresso di soci privati nel progetto','C-.3 imp+.6 lav-.3 e+.6']],
cz_ets2:[['Si applica, ma con rimborso alle famiglie','c.05 pre+.6 rur-.5 gio+1.2 stu+1 v-2'],['Solo rinvio di due anni','lav-.6 rur-.6 pen-.4 gio+.7 stu+.7 v-1.2'],['Aiuti per cambiare caldaia e isolare la casa','c.06 pen+.6 gio+.7 cet+.4'],['Esenti solo i comuni sotto i 5.000 abitanti','rur+.4 lav-1 pen-.8 pre-.6 gio+.5 v-1.5']],
cz_refer:[['Uscita da Unione europea e NATO esclusa dai quesiti','cet+.9 stu+.8 imp+1 rur-.5 v-2'],['Valido solo se vota la metà degli elettori','cet+.5 imp+.5 rur-.5 v-.8'],['Più firme per chiedere il voto','cet+.3 rur-.4 lav-.2 v-.4'],['Libretto informativo a ogni famiglia','c.002 cet+.3 pen+.3']],
cz_auton:[['Solo per i primi tre anni di attività','R-.5 imp-.6 gio+.4'],['Pensione minima garantita a chi versa di meno','c.02 imp+.3 pen+.4'],['Contributo legato agli incassi veri','R-.3 pre+.3 imp-.4 dip+.4'],['Controlli sulle false partite IVA','R-.2 lav+.5 dip+.4 imp-.5']],
cz_eet:[['Esclusi negozi e artigiani sotto una soglia di incassi','R-.25 imp+.9 rur+.5 agr+.3'],['Registratore pagato dallo Stato','c.01 imp+.6'],['Lotteria degli scontrini','c.004 cet+.3 lav+.3'],['Sei mesi senza multe','R-.08 imp+.5']],
cz_agenti:[['Solo per chi riceve fondi da Paesi non europei','stu+1.2 gio+.8 cet+.8 v-1.5 s-1'],['Obbligo di trasparenza, ma nessuna multa','stu+1 gio+.7 cet+.7 s-1'],['Vale anche per partiti e aziende','cet+.8 stu+.6 imp-.4'],['Decide un giudice, non il ministero','cet+.8 stu+.8 rur-.2 s-.8']],
no_olje:[['Un anno di transizione per i progetti già presentati','imp+.7 lav+.4 gio-.4 e+.4'],['Corsi e nuovi posti per chi lavora sulle piattaforme','c.03 lav+1 rur+.3'],['Stop solo nelle acque artiche','imp+1 lav+.6 gio-.8 stu-.6 e+.8'],['Una data per chiudere anche i giacimenti aperti','gio+.8 stu+.7 imp-1.2 lav-.8 s-.6']],
no_nord:[['Fuori le acque vicine alle isole Lofoten','gio+.7 stu+.5 rur+.3 imp-.4'],['Piattaforme alimentate da elettricità pulita','c.02 gio+.5 imp-.3 cet+.2'],['Una parte dei ricavi ai comuni della costa','c.02 rur+.8 lav+.3'],['Obbligo di usare cantieri e fornitori norvegesi','lav+.8 rur+.4 imp-.4 v+.3']],
no_formue:[['Solo per le aziende piccole e familiari','R-.5 imp-.6 pre+.4 lav+.4 e-.5'],['Resta piena per i patrimoni più alti','R-.3 lav+.7 pre+.4 imp-.8 e-.8'],['Sconto solo a chi assume o investe nel Paese','R-.2 lav+.5 cet+.3 imp-.3'],['Comuni rimborsati per il gettito perso','c.03 rur+.4 dip+.3']],
no_tann:[['Prima gli anziani e chi ha redditi bassi','C-.35 pre+.4 pen+.3 cet-.4 lav-.3'],['Gratis fino a 25 anni','C+.15 gio+.7 stu+.7'],['Tetto annuo più basso per i malati cronici','C+.08 pen+.5 pre+.3'],['Ambulatori mobili nei comuni lontani','C+.06 rur+.6 pen+.3']],
no_cavi:[['Decisione affidata a uno studio sui prezzi','imp+.4 cet+.5 rur-.5 pen-.3 v-.5'],['Accordo con la Danimarca per le emergenze','cet+.5 imp+.3 rur-.2 v-.3'],['Stessa regola per i cavi verso Germania e Regno Unito','lav+.5 rur+.6 pen+.4 imp-1 cet-.6 v+.8'],['Più centrali idroelettriche per le zone del sud','c.03 lav+.4 rur+.4 imp+.3']],
no_vento:[['Quota dei ricavi al comune che ospita l’impianto','rur+.6 agr+.2 imp-.4'],['Il governo decide se l’accordo manca dopo due anni','imp+.8 rur-.7 agr-.6 stu-.3'],['Pascoli delle renne sempre esclusi','agr+.7 stu+.5 gio+.3 imp-.4'],['Vale anche per gli impianti già costruiti','agr+.6 rur+.5 imp-1 cet-.3']],
no_nord2:[['Prestito di studio cancellato dopo dieci anni di residenza','C+.2 stu+.7 gio+.5 rur+.3'],['Parto e pronto soccorso garantiti negli ospedali piccoli','C+.15 rur+.6 pen+.5'],['Voli interni a prezzo fisso per i residenti','C+.12 rur+.6 imp+.3 gio-.2'],['Affitti agevolati per medici e insegnanti','C+.08 dip+.7 rur+.4']],
no_forsvar:[['Quota per il sostegno all’Ucraina','C+.06 cet+.3 v-.4 rur-.1'],['Radar e base navale sulla costa del Finnmark','C+.08 rur+.6 pen+.2 v+.2'],['Commesse riservate ai cantieri nazionali','C+.05 lav+.6 imp+.3'],['Tempi più lunghi e spesa diluita','C-.25 cet+.3 pen-.3 v-.4']],
fi_nato:[['Barriera nei tratti più esposti del confine','C+.12 rur+.6 pen+.5 gio-.3 v+.5'],['Rifugi e scorte nei comuni di confine','C+.08 rur+.7 pen+.4'],['Esercitazioni con gli alleati nordici','C+.03 cet+.4 v-.3']],
fi_pyro:[['Protette le pensioni più basse','C+.25 pen+1.3 pre+.7'],['Blocco limitato a due anni','C+.3 pen+1 lav+.4 imp-.4'],['Risparmi usati per abbassare i contributi','C+.4 lav+.6 imp+.7 gio+.3']],
fi_hyvin:[['Nessun ospedale chiuso senza alternativa','C+.12 rur+.9 pen+.5'],['Visita dal medico di base entro sette giorni','C+.1 pen+.6 lav+.4'],['Regioni libere di usare cliniche private','C-.05 imp+.5 cet+.4 dip-.5 e+.7']],
fi_sauna:[['Solo per i locali sotto i venti dipendenti','R+.4 imp-.3 pre+.3 rur+.3'],['Prezzi controllati per sei mesi','c.0003 lav+.4 pre+.4 imp-.3'],['Vale anche per gli alberghi','R-.4 imp+.5 rur+.3']],
'fi_metsä':[['Indennizzo ai proprietari dei boschi','C+.4 rur+1.2 agr+.7 imp+.2'],['Boschi vecchi intoccabili','gio+.7 stu+.6 imp-.4 rur-.3'],['Taglio permesso con ripiantumazione','imp+.6 rur+.5 gio-.4']],
fi_ydin:[['Calore dei reattori per riscaldare le città','C+.06 cet+.5 lav+.3'],['Deposito sicuro per le scorie','C+.08 gio+.6 stu+.6'],['Voto dei comuni che li ospitano','rur+.6 gio+.3 imp-.3']],
fi_kieli:[['Resta obbligatorio per chi vuole lavorare nello Stato','cet+.5 stu-.1 rur-.3'],['Al suo posto più ore di inglese','c.0005 stu+.4 gio+.3 imp+.2'],['Decidono i singoli comuni','rur+.4 cet+.2']],
at_hack:[['Contano anche il congedo e il servizio civile','C+.1 gio+.4 lav+.6 cet+.2'],['Solo per i lavori pesanti','C-.4 lav-.8 imp+.5 cet+.4'],['Piccola riduzione per chi esce prima dei 62 anni','C-.2 pen-.5 lav-.5 gio+.4']],
at_neutr:[['La neutralità è confermata nella legge','gio+.7 stu+.5 pen+.4 v-.3'],['Più mezzi di soccorso per le catastrofi','C+.1 rur+.6 pen+.4'],['Difesa aerea comune con i vicini','C+.12 cet+.4 gio-.4 v-.5']],
at_schul:[['Classi separate solo per sei mesi','gio+.6 stu+.7 pen-.2 v-.6'],['Insegnanti di sostegno in ogni scuola','C+.4 dip+.6 stu+.4'],['Corsi serali anche per i genitori','C+.2 cet+.4 pre+.3']],
at_alpen:[['Più treni merci sotto le Alpi','c.01 gio+.5 imp+.4 cet+.2'],['Deroga per i trasportatori locali','imp+.6 lav+.4 gio-.2'],['Divieto di notte e nel fine settimana','rur+.7 pen+.4 imp-.6']],
at_wohn:[['Accesso anche al ceto medio','C+.12 cet+1 lav+.3 pre-.2'],['Terreni comunali dati in uso, non venduti','C-.06 gio+.4 lav+.3 imp-.4'],['Tetti verdi e poco cemento','C+.05 gio+.5 stu+.4']],
at_gas:[['Aiuti alle famiglie se la bolletta sale','C+.35 pen+.8 pre+.7 lav+.4'],['Scorte obbligatorie per l’inverno','C+.15 imp+.4 pen+.4'],['Uscita anticipata di un anno','C+.25 gio+.6 stu+.4 imp-.6 v-.5']],
at_foer:[['Fondo di solidarietà per i Länder più poveri','c.02 rur+.9 lav+.3 e-.4'],['Tetto alle imposte dei singoli Länder','imp+.5 cet+.5 dip-.2'],['Competenze doppie cancellate','c-.01 cet+.6 imp+.4 dip-.6']],
se_gang:[['Più educatori e doposcuola nei quartieri','C+.25 gio+.7 stu+.6 pre+.5 s-.6'],['Programma per chi lascia la gang','C+.1 gio+.4 stu+.4 cet+.3'],['Pene doppie per i reati di gruppo','C+.1 pen+.7 rur+.6 stu-.6 v+.8'],['Intercettazioni preventive con il sì del giudice','cet+.4 pen+.4 gio-.5 stu-.5']],
se_hyra:[['Solo per le case nuove','gio+1 stu+.9 pre+.6 imp-.8 e-1.2'],['Aiuto all’affitto per i redditi bassi','c.006 pre+1.2 gio+.5'],['Aumenti massimi del 5% l’anno','gio+.8 stu+.8 lav+.4 imp-.7']],
se_fri:[['Divieto solo per le società quotate','imp+1 cet+.6 dip-.7 lav-.4 e+1'],['I profitti si possono reinvestire nella scuola','imp+.7 stu+.3 dip-.2'],['Stesse regole di iscrizione per tutte le scuole','lav+.5 pre+.5 cet-.5']],
se_atom:[['Prestito restituito con le bollette','C-.3 pen-.5 pre-.4 cet+.2'],['Deposito finale per le scorie','C+.05 gio+.5 stu+.6'],['Voto dei comuni interessati','rur+.7 gio+.3 imp-.3']],
se_varg:[['Quota decisa ogni anno dagli scienziati','gio+.8 stu+.8 rur-.6 agr-.4'],['Rimborso rapido agli allevatori','c.001 agr+.7 rur+.4'],['Solo dove ci sono stati attacchi','gio+.7 stu+.7 rur-.5 agr-.3']],
se_sprak:[['Corsi gratuiti prima dell’esame','C+1.2 gio+.6 stu+.6 v-.3'],['Esenti gli anziani e chi ha disabilità','gio+.4 stu+.4 pen-.1 v-.3'],['Anche domande sulla società svedese','C+.1 pen+.4 rur+.4 stu-.3 v+.4']],
se_akassa:[['Importo che scende dopo cento giorni','C-.25 imp+.6 cet+.5 lav-.6 pre-.4'],['Vale anche per lavoratori autonomi','C+.12 imp+.3 pre+.4 gio+.3'],['Obbligo di accettare un’offerta adatta','C-.1 cet+.5 imp+.5 pre-.5']],
be_index:[['Salvi i salari più bassi','R-.3 lav+1.6 pre+1 dip+.5 imp-.7'],['Blocco di un solo anno','R-.4 lav+1.4 pen+.6 imp-.8'],['Bonus una tantum al posto dello scatto','c.02 lav+1 imp-.3']],
be_atom:[['Fondo pagato dalle società per lo smantellamento','C-.1 gio+.5 stu+.5 imp-.5'],['Proroga di dieci anni, non di venti','gio+.6 stu+.6 imp-.4'],['Investimenti obbligatori nell’eolico in mare','c.01 gio+.7 stu+.6 cet+.2']],
be_pens:[['Più punti per i lavori pesanti','C+.12 lav+1.4 dip+.4'],['Contano gli anni passati a curare i figli','C+.08 gio+.4 pen+.4 lav+.5'],['Valore del punto deciso con i sindacati','C+.05 lav+1 dip+.8 imp-.5']],
be_brux:[['Metro fino ai quartieri del nord','C+.4 lav+.5 gio+.4 cet+.2'],['Parcheggi di scambio per chi arriva da fuori','C+.15 rur+.8 imp+.3'],['Corsie dei bus libere dal traffico','C+.05 stu+.5 gio+.4 rur-.3']],
be_lang:[['Corsi di lingua pagati agli impiegati','C+.35 dip+.9'],['Premio in busta a chi parla due lingue','C+.4 dip+1 lav+.2'],['Vale solo a Bruxelles e nei comuni di confine','rur+.9 cet-.3 dip+.3']],
be_port:[['Banchine elettriche per le navi','C+.08 gio+.6 stu+.5'],['Assunzioni riservate ai disoccupati della zona','lav+.6 pre+.5 imp-.2'],['Più controlli contro il traffico di droga','C+.06 pen+.5 cet+.4']],
be_plus:[['Esenti i primi diecimila euro','R-.2 cet+1.2 pen+.5'],['Aliquota doppia sulle partecipazioni maggiori','R+.2 lav+.6 gio+.4 imp-1 e-.8'],['Le perdite si possono dedurre','R-.12 imp+.9 cet+.6']],
ie_house:[['Quota di case pubbliche in ogni progetto','C+.1 pre+.8 lav+.5 imp-.6'],['Meno tempi per i permessi','imp+.7 gio+.4 cet-.2 rur-.3'],['Aiuto a chi compra la prima casa','C+.15 gio+.7 cet+.5'],['Tetto agli aumenti degli affitti','gio+.7 stu+.8 pre+.5 imp-.7 e-.6']],
ie_corp:[['Solo sopra i 750 milioni di ricavi','R-.2 imp+1 lav-.2 e+.6'],['Sconti a chi fa ricerca in Irlanda','R-.15 imp+.8 stu+.5'],['Maggiori entrate in un fondo per il futuro','c.1 gio+.6 pen+.5 cet+.4']],
ie_slainte:[['Prima i medici di base gratuiti','C-.3 pen+.3 cet+.3 lav-.3'],['Niente visite private negli ospedali pubblici','pre+.8 lav+.5 cet-.9 imp-.5 e-.8'],['Assunzione di infermieri dall’estero','C+.1 pen+.5 dip+.2 rur-.1']],
ie_triple:[['Solo missioni di pace e soccorso','gio+.8 stu+.5 pen+.4 imp-.3'],['Voto del Parlamento a maggioranza larga','gio+.5 pen+.4 cet+.3'],['Neutralità scritta nella legge','gio+.7 rur+.5 pen+.5 v-.5']],
ie_gaeil:[['Insegnanti formati con una borsa di studio','C+.3 stu+.5 dip+.4'],['Scuole anche nelle grandi città','C+.4 gio+.3 cet+.4'],['Corsi serali gratuiti per i genitori','C+.2 pen+.4 rur+.2']],
ie_agrm:[['Premio per ogni tonnellata evitata','C+.3 agr+1.2 rur+.8'],['Nessun obbligo di ridurre gli animali','agr+1.4 rur+1 gio-1 stu-.9 s+.8'],['Aiuti a chi pianta alberi o fa energia','C+.2 agr+.7 gio+.4 rur+.4']],
ie_fam:[['Importo che cresce dal terzo figlio','C+.2 rur+.6 lav+.4'],['Solo sotto un certo reddito','C-.35 pre+.4 cet-1'],['Pagato anche a chi studia dopo i 18 anni','C+.15 stu+.8 cet+.3']],
ca_pharma:[['Prima diabete e contraccezione','C-.5 gio+.3 pen-.6 lav-.6'],['Acquisti comuni per abbassare i prezzi','C-.12 lav+.3 imp-.6'],['Chi ha già un’assicurazione la mantiene','C-.2 cet+.7 imp+.7 pre-.3']],
ca_carbon:[['Rimborso alle famiglie ogni tre mesi','R-.7 lav+1.2 pre+1.2 rur+.8'],['Esente il gasolio agricolo','R-.08 agr+1.6 rur+.9 gio-.3'],['Aliquota diversa per ogni provincia','rur+.8 agr+.5 gio-.4 v+.2']],
ca_pipe:[['Accordo e quote alle comunità indigene','C+.12 gio+.8 stu+.8 imp-.3'],['Valvole e controlli contro le perdite','C+.08 gio+.5 rur+.3 cet+.3'],['Deroga alle valutazioni ambientali','C-.05 imp+.9 gio-.9 stu-.9 s+.5']],
ca_fr:[['Corsi di francese gratuiti per chi arriva','c.003 stu+.5 gio+.4 imp+.3'],['Esentate le aziende sotto i 25 dipendenti','imp+.9 dip-.3 rur-.2'],['Servizi anche in inglese per chi è già residente','cet+.5 pen+.3 rur-.4 v-.5']],
ca_ind:[['Acqua potabile in ogni comunità','C+.15 gio+.5 stu+.5 cet+.3'],['Restituzione di terre pubbliche','gio+.6 stu+.6 rur-.8 imp-.4 s-.7'],['Pagamenti divisi in dieci anni','C-.4 pen+.4 rur+.4 gio-.4']],
ca_stud:[['Esclusi dottorandi e ricercatori','stu+1 imp+.4 rur-.3'],['Obbligo per i college di trovare un alloggio','gio+.4 rur+.3 imp-.2 stu+.2'],['Tetto diviso per provincia','rur+.5 imp+.3']],
ca_dent:[['Prima bambini e anziani','C-.3 pen+.4 lav-.6'],['Anche apparecchi e protesi','C+.25 pen+.8 lav+.4'],['Piccola quota a carico di chi può pagare','C-.12 cet-.5 pre+.1 imp+.2']],
jp_nasc:[['Assegno senza limiti di reddito','C+.2 cet+1 gio+.3'],['Congedo pagato all’80% anche ai padri','C+.12 gio+.8 lav+.4 imp-.5'],['Spese del parto gratuite','C+.06 gio+.8 lav+.4']],
jp_rural:[['Contributo a chi si trasferisce con i figli','C+.2 gio+.8 rur+.5'],['Case vuote cedute a un prezzo simbolico','C+.03 gio+.6 rur+.4'],['Bus e negozi mobili per gli anziani','C+.15 pen+.8 rur+.5']],
jp_stra:[['Le famiglie possono seguire chi lavora','gio+.4 stu+.4 rur-.5 pen-.5 v-.8'],['Corsi di giapponese pagati dalle aziende','c.001 lav+.4 cet+.3 imp-.4'],['Stesso stipendio dei colleghi giapponesi','lav+.9 imp-.6']],
jp_atom:[['Sì delle comunità vicine prima del riavvio','gio+.7 stu+.7 rur+.6 imp-.5'],['Barriere più alte contro gli tsunami','C+.3 gio+.5 pen+.4 rur+.3'],['Chiusura delle centrali con più di 40 anni','C+.35 gio+1 stu+1 imp-.8']],
jp_art9:[['Resta il rifiuto della guerra','gio+1.2 stu+1.2 pen-.3 rur-.3 v-1.2'],['Solo il riconoscimento delle forze di autodifesa','gio+.8 stu+.8 rur-.2 v-.8 soft.5'],['Voto del Parlamento per ogni missione','cet+.5 gio+.5 stu+.5']],
jp_ot:[['Undici ore di riposo tra un turno e l’altro','lav+.8 gio+.5 imp-.7'],['Eccezione per medici e trasportatori','imp+.8 lav-.7 pen+.3'],['Multe pubblicate con il nome dell’azienda','lav+.5 gio+.5 imp-.6']],
jp_pens:[['Uscita a 65 anni con assegno ridotto','C+.2 pen+1.2 lav+1'],['Esclusi i lavori pesanti','C+.1 lav+1.3 rur+.4'],['Le aziende devono offrire un posto fino a 70 anni','lav+.7 pen+.5 imp-1.1']],
us_health:[['Tetto di 35 dollari per l’insulina','C+.04 pen+.8 pre+.5'],['Opzione pubblica accanto alle assicurazioni','C+.15 pre+.8 lav+.7 imp-1 e-1'],['Sussidi solo sotto il reddito medio','C-.3 cet-.8 imp+.4 pre-.1']],
us_gun:[['Esenti i passaggi tra familiari','rur+1 agr+.6 gio-.4 stu-.4'],['Attesa di tre giorni prima della consegna','gio+.5 stu+.5 rur-.6'],['Ritiro delle armi a chi è pericoloso, con il giudice','gio+.6 cet+.5 stu+.5 rur-.7 s-.5']],
us_border:[['Più giudici per le domande d’asilo','C+.12 cet+.6 gio+.4 stu+.4 v-.6'],['Sensori e droni al posto del muro','C-.25 cet+.5 gio+.4 rur-.6 v-.5'],['Percorso di cittadinanza per chi è arrivato da bambino','gio+1.2 stu+1.2 imp+.5 rur-1.1 pen-.5 v-1.8']],
us_corp:[['Scade dopo cinque anni','R+.2 cet+.3 lav+.3 imp-.7'],['Solo per chi investe negli Stati Uniti','R+.35 lav+.9 imp-1 v+.4'],['Aliquota minima del 15% per i giganti','R+.2 lav+.7 gio+.6 imp-.8']],
us_oil:[['Vietato nei parchi nazionali','gio+1 stu+1 imp-.5 rur-.3'],['Canoni più alti per i terreni pubblici','r.01 lav+.5 cet+.4 imp-.7'],['Controlli sulle perdite di metano','gio+.6 stu+.6 imp-.4']],
us_loan:[['Solo sotto un certo reddito','C-.3 pre+.5 cet+.5 stu-.8 gio-.5'],['Doppio aiuto a chi ha avuto borse per poveri','C+.12 pre+1 stu+.4'],['Rate mai oltre il 5% dello stipendio','C+.15 gio+.8 stu+.7']],
us_infra:[['Materiali e acciaio prodotti nel Paese','C+.06 lav+.9 imp+.3 v+.4'],['Internet veloce nelle campagne','C+.08 rur+1 agr+.6'],['Tubature di piombo sostituite','C+.06 pre+.6 cet+.4 gio+.3']],
us_vote:[['Documento con foto per votare','pen+.7 rur+.9 stu-.8 pre-.5 s+1'],['Giorno del voto festivo','lav+.8 gio+.4 imp-.6'],['Più seggi e urne nelle contee povere','c.002 pre+.7 lav+.4']],
gr_turi:[['Limite alle navi da crociera ogni giorno','rur+.6 gio+.4 imp-.6'],['Entrate usate per acqua e rifiuti delle isole','FR.6 rur+1.2 cet+.4'],['Regole più leggere fuori stagione','R-.1 imp+.9 rur+.3']],
pt_gold:[['Restano i visti per chi crea lavoro','imp+.9 lav+.3 gio-.3'],['Chi ha già il visto lo conserva','cet+.6 imp+.6 gio-.3'],['Case turistiche riconvertite in affitti lunghi con uno sconto','r-.003 gio+.7 stu+.5 cet+.4']],
pt_regio:[['Prima un referendum in ogni regione','c.002 cet+.5 rur+.3 gio+.2'],['Nessun nuovo dipendente pubblico','C-.4 cet+.6 dip-.5'],['Più fondi all’interno del Paese','C+.5 rur+1.1 agr+.4']],
pl_atom:[['Metà dei lavori ad aziende polacche','C+.05 imp+.7 lav+.6 v+.3'],['Bollette scontate nei comuni vicini','C+.03 rur+.9 pen+.2'],['Ispettori internazionali','C+.01 gio+.5 stu+.5']],
pl_coal:[['Stipendio pieno ai minatori fino alla pensione','C+.4 lav+1.8 rur+.6'],['Nuove fabbriche nelle città minerarie','C+.3 lav+1 rur+.9 imp+.6'],['Chiusura cinque anni più tardi','lav+1.2 rur+.7 gio-1 stu-.8']],
nl_stik:[['Solo vendite volontarie, nessun esproprio','agr+1.8 rur+1.2 gio-.8 stu-.6'],['Prezzo sopra il valore di mercato','C+.3 agr+1.4 rur+.7'],['Taglio anche per industria e aerei','agr+.9 rur+.6 imp-1.1 gio+.5']],
nl_huur:[['Escluse le case costruite dopo oggi','imp+1 cet+.7 gio-.5'],['Punteggio che premia le case efficienti','gio+.4 cet+.5 stu+.2'],['Multe ai proprietari che non rispettano il tetto','gio+.5 stu+.5 imp-.6']],
es_viv:[['Sconto fiscale a chi abbassa il canone','r-.006 cet+.9 pen+.4 imp+.4'],['Esclusi i proprietari con meno di cinque case','cet+1 pen+.6 gio-.5 stu-.4'],['Decidono le Comunità autonome','cet+.3 rur+.3 gio-.4']],
es_tur:[['Voto del condominio per ogni nuova casa turistica','cet+.6 gio+.3 imp-.5'],['Fuori dalle grandi città si può','rur+.9 imp+.7 gio-.2'],['Licenze che scadono dopo cinque anni','gio+.6 stu+.5 imp-.8']],
fr_ret:[['Prima a chi ha iniziato presto a lavorare','C-.45 lav-1 cet+.6 imp+.7'],['Pagata con contributi più alti alle grandi aziende','r.12 lav+.6 imp-1.4 e-.8'],['Uscita a 60 anni per i lavori pesanti','C+.15 lav+1.3']],
fr_epr:[['Siti scelti accanto alle centrali che ci sono già','C-.06 cet+.4 rur+.3 imp+.2'],['Prezzo fisso dell’energia per le famiglie','C+.08 pen+.6 lav+.6'],['Metà dei fondi anche alle rinnovabili','C+.25 gio+1.1 stu+1']],
uk_acqua:[['Indennizzo sotto il valore di borsa','C-.35 lav+.5 imp-1.2 cet-.6 e-.6'],['Bollette bloccate per tre anni','C+.12 pen+.9 pre+.8 lav+.4'],['Prima le aziende che hanno inquinato i fiumi','C-.4 gio+.4 imp+.5 lav-.6']],
ch_premi:[['Tetto all’8% per le famiglie con figli','C+.15 lav+.8 gio+.7 pre+.5'],['Ogni Cantone sceglie come pagarlo','cet+.6 rur+.5 pre-.4'],['Prezzi dei farmaci rivisti ogni anno','C-.1 lav+.3 pen+.3 imp-.6']],
ch_cassa:[['Solo per l’assicurazione di base','imp+.8 cet+.9 pre-.2'],['Personale delle casse assunto dalla nuova','C+.3 dip+.7 lav+.6'],['Un’agenzia in ogni Cantone','C+.25 rur+.8 pen+.4']],
ch_bil3:[['Salari svizzeri protetti da più controlli','C+.3 lav+1.6 imp-.4'],['Clausola che ferma gli arrivi se sono troppi','rur+1.6 pen+.9 stu-.6 imp-.4 v+1.5'],['Voto del popolo su ogni nuova regola europea','rur+1 agr+.6 cet+.2 imp-.4']],
ch_limite:[['Esclusi medici, infermieri e ricercatori','imp+1.2 stu+.9 pen+.4 rur-.6'],['Accordi con l’Europa salvi in ogni caso','imp+1.8 cet+1 stu+1 rur-1.4 v-1.8'],['Soglia rivista ogni cinque anni','imp+.5 cet+.4 rur-.3']],
ch_esercito:[['Solo per cinque anni','R-.1 pre+.6 lav+.4 rur-.1'],['Beni alimentari esclusi dall’aumento','R-.15 pre+1.2 pen+.6 lav+.4'],['Una parte alla difesa informatica','C+.02 cet+.4 stu+.4 imp+.2']],
ch_ferrovia:[['Treni ogni quindici minuti tra le città','C+.2 lav+.6 cet+.6 stu+.5'],['Più soste nelle valli','C+.1 rur+1 agr+.3 pen+.3'],['Merci spostate dalla strada','C+.08 gio+.6 stu+.4 imp-.3']],
ch_famiglia:[['Sei settimane riservate a ciascun genitore','gio+.6 stu+.3 lav+.2 imp-.2'],['Settimane divise in più periodi','imp+.8 gio+.4'],['Rimborso pieno alle piccole aziende','C+.15 imp+1.2 agr+.8']],
ch_banche:[['Dieci anni per adeguarsi','imp+1 cet+.4 lav-.4'],['Niente premi ai dirigenti di banche in perdita','lav+.8 gio+.5 pen+.4 imp-.5'],['Piano di fallimento pronto e verificato','c.0005 cet+.6 pen+.4']]
};

/* ---------- 8. costruzione delle voci ---------- */
function eff(e,k){const o={g:{...e.g},pos:{...e.pos}};let c=e.cost||0,r=e.rev||0;if(e.fc)c+=e.fc*k.bc;if(e.fr)r+=e.fr*k.br;if(e.rc)r+=e.rc*k.bc;if(e.cr)c+=e.cr*k.br;if(e.g.FR){delete o.g.FR;c+=e.g.FR*k.br}
 if(k.sv&&e.fc)c=(e.cost||0)+Math.abs(e.fc)*k.bc*(e.fc>0?1:-1);
 if(c)o.cost=+c.toFixed(6);if(r)o.rev=+r.toFixed(6);if(e.x)o.x=e.x;return o}
const mk=(k,nm,e,K,grp)=>({k,nm,tg:1,d:0,e:eff(e,K),soft:e.soft||0,grp});
const cnt={tema:0,abr:0,citta:0,naz:0,leggi:0};
LAWS.forEach(l=>{if(l.ct||l.base||l.elec)return;const K=kind(l);let A=AMD[l.id];
 const mine=A?A.it.filter(x=>own(x)&&x.k!=='grad'&&x.k!=='part'):[];
 const txt=nz(mine.map(x=>x.nm).join(' | ')+' | '+l.name);const add=[];
 if(l.id==='irpef')return;
 if(K.abr){let q=AB.filter(a=>a[3](K)&&a[1](K)).slice(0,4);ABX.forEach(x=>{if(q.length<3&&!q.some(y=>y[1](K)===x[1](K)))q=q.concat([x])});q.forEach(a=>{add.push(mk(a[0],a[1](K),{g:{},pos:{},...a[2](K)},K,'Come si esce'));cnt.abr++})}
 else if(NAZ[l.id]){NAZ[l.id].forEach((a,i)=>{add.push(mk('n_'+i,a[0],P(a[1]),K));cnt.naz++})}
 else if(K.city){const row=CY0.find(r=>r[0].test(K.n))||CY.find(r=>r[0].test(K.n+' '+nz(l.id)));let c=row?row[1].filter(x=>!x[3]||x[3].test(K.n)):[];c=c.slice(0,4);CYX.forEach(x=>{if(c.length<3&&!c.some(y=>y[0]===x[0]))c.push(x)});
  c.forEach(x=>{add.push(mk('c_'+x[0],x[1],P(x[2]),K));cnt.citta++})}
 const M=MOD[K.t];
 if(!K.abr&&!K.city&&!NAZ[l.id]&&M){let n=0;const max=mine.length>=4?1:mine.length===3?2:3;M.forEach(m=>{if(n>=max||!okM(m,K.t,K)||!m[3](K)||m[4]&&m[4].test(txt))return;add.push(mk('t_'+m[0],m[1],P(m[2]),K,'Altre scelte'));n++;cnt.tema++})}
 if(!A)A=AMD[l.id]={t:K.abr?'Condizioni dell’abrogazione':'Dettagli della legge',it:[]};
 A.it=A.it.concat(add);A.v152=1;cnt.leggi++});
Object.assign(window.AMD142,cnt);

/* ---------- 9. che cosa si vede, Paese per Paese ---------- */
const NONEU=/^(UK|US|JP|CA|CH|NO|IS|AD)/;
const bc=()=>{try{const c=S&&S.cid||CID(),o=C[c];return o&&(o.cc||o.base)||String(c).slice(0,2)}catch(e){return 'IT'}};
function inEU(c){try{if(S&&S.intl&&S.intl.eu===0)return false;const o=CO();if(!o.city&&typeof isEU==='function')return !!isEU();return !NONEU.test(c)}catch(e){return !NONEU.test(c)}}
const REG={DE:['ai Länder','Länder'],AT:['ai Länder','Länder'],US:['agli Stati','Stati'],CA:['alle Province','Province'],CH:['ai Cantoni','Cantoni'],NO:['alle contee','contee'],CZ:['alle regioni','regioni'],BR:['a Stati e comuni','Stati e comuni'],KR:['a province e città','province e città'],AR:['alle province','province'],AU:['agli Stati','Stati'],NZ:['ai consigli regionali','consigli regionali'],AL:['ai comuni','comuni'],SM:['ai castelli','castelli'],LU:['ai comuni','comuni'],IS:['ai comuni','comuni'],AD:['ai comuni delle parrocchie','parrocchie'],MT:['ai consigli locali','consigli locali'],RO:['ai distretti','distretti'],JP:['alle prefetture','prefetture'],ES:['alle Comunità autonome','Comunità autonome'],PL:['ai voivodati','voivodati'],NL:['alle province','province'],IE:['alle contee','contee'],UK:['alle nazioni e alle contee','nazioni e contee']};
const PROV={US:'in ogni contea',UK:'in ogni contea',IE:'in ogni contea',DE:'in ogni distretto',AT:'in ogni distretto',PT:'in ogni distretto',PL:'in ogni distretto',FR:'in ogni dipartimento',JP:'in ogni prefettura',CH:'in ogni Cantone',NO:'in ogni contea',CZ:'in ogni distretto',BR:'in ogni Stato',KR:'in ogni provincia',AR:'in ogni provincia',AU:'in ogni Stato',NZ:'in ogni regione',AL:'in ogni contea',SM:'in ogni castello',LU:'in ogni circoscrizione',IS:'in ogni circoscrizione',AD:'in ogni parrocchia',MT:'in ogni distretto',RO:'in ogni distretto',GR:'in ogni regione',SE:'in ogni regione',DK:'in ogni regione',FI:'in ogni regione'};
const EUHIDE=/fondi europei|deficit europeo|regole europee|difesa comune europea|\bBCE\b|Schengen|direttiva europea|con l’UE|Mercato europeo|protezione europea|europea respinta|in Europa$|piano europeo|Bollo europeo|Fondo europeo|Preferenza europea|Biglietto unico europeo|risorse proprie europee|banca centrale europea|allineati all’Europa/;
const EUTXT=[[/le piattaforme europee piccole/,'le piattaforme nazionali piccole'],[/prodott([aei]) in Europa/,'prodott$1 nel Paese'],[/gruppi extraeuropei/,'gruppi stranieri'],[/i fornitori extraeuropei/,'i fornitori di Paesi a rischio'],[/fornitori solo europei/,'fornitori solo nazionali'],[/i partner europei/,'gli alleati'],[/gli alleati europei/,'gli alleati'],[/altri Paesi europei/,'altri Paesi alleati'],[/un grande gruppo europeo/,'un grande gruppo straniero'],[/tra imprese ceche ed europee/,'tra imprese ceche'],[/Uscita da Unione europea e NATO esclusa dai quesiti/,'Trattati internazionali esclusi dai quesiti'],[/da Paesi non europei/,'da governi stranieri'],[/Anche alle europee e ai referendum/,'Anche ai referendum'],[/alla media europea/,'alla media dei Paesi ricchi']];
const ITTXT=[[/Solo sotto una certa soglia Isee/,'Solo sotto una certa soglia di reddito'],[/sotto una soglia Isee/,'sotto una soglia di reddito'],[/Tetto ISEE per accedere/,'Tetto di reddito per accedere'],[/dal Ssn/,'dal servizio sanitario pubblico'],[/per la PA\b/,'per gli uffici pubblici'],[/per tutta la PA\b/,'in tutti gli uffici pubblici'],[/del Csm/,'del Consiglio dei magistrati'],[/taxi e Ncc/,'taxi e noleggio con conducente'],[/con il 2 per mille scelto dai contribuenti/,'con le donazioni indicate dai contribuenti'],[/nelle RSA/,'nelle case di riposo'],[/del questore/,'della polizia'],[/carabinieri forestali/,'guardie forestali'],[/gli italiani all’estero/,'i cittadini all’estero'],[/Borse per gli studenti del Sud che studiano al Nord/,'Borse per chi studia lontano da casa'],[/dei prodotti DOP/,'dei prodotti tipici'],[/sindaci e presidenti di regione/,'sindaci e governatori']];
function place(nm,c){let t=nm;
 if(c!=='IT'){ITTXT.forEach(([a,b])=>t=t.replace(a,b));const R=REG[c];if(R)t=t.replace(/alle [Rr]egioni\b/,R[0]).replace(/\b[Rr]egioni e comuni/,R[1]+' e comuni');if(PROV[c])t=t.replace(/in ogni provincia/,PROV[c])}
 if(!inEU(c)){if(EUHIDE.test(t))return null;EUTXT.forEach(([a,b])=>t=t.replace(a,b))}
 if(/Nord Africa/.test(t)&&!/^(IT|ES|GR|PT|FR)$/.test(c))return null;
 if(c==='US'&&/anziché americano/.test(t))return null;
 if(c==='US')t=t.replace(/al Parlamento/g,'al Congresso').replace(/del Parlamento/g,'del Congresso');
 return t}
window.place142=place;
const LN={imp:'Aiuti alle imprese più colpite',lav:'Indennizzi ai lavoratori colpiti',agr:'Indennizzi agli agricoltori colpiti',dip:'Compensi ai dipendenti pubblici colpiti',rur:'Aiuti ai piccoli centri colpiti'};
const DIMOK=/^(tax|spe|imp|san|pen|fam|scu|cas|ene|amb|cul|pa|sic|giu|imm|dif|tra)$/;
univItems=function(id){const l=law(id);if(!l)return[];const K=kind(l),A=AMD[id],o=[];if(K.abr)return o;
 const g=l.g||{},sl=(A&&A.it||[]).some(it=>!it.tg&&own(it)&&it.e&&(Math.abs(it.e.cost||0)+Math.abs(it.e.rev||0))*(it.max-it.min)>.25*(K.sp?K.bc:K.br));
 if(!PAR[id]&&K.money&&!K.works&&!sl&&!(A&&A.post)&&DIMOK.test(K.t)&&!/abolizion|gratuit[aoi]|unificaz|registro|orari|confisca|isee|obbligator|religione|agile per|separazione|donazione|federalis|stop a|daspo|codice|magistrat|silenzio|affitti brevi|monopattin|libri|obbligo|tassa di scopo|concessioni|espuls|stupro/.test(K.n))o.push({k:'_int',nm:K.tx||K.sg?'Quanto incide rispetto alla proposta base':'Fondi rispetto alla proposta base',n:100,d:100,min:50,max:150,step:10,u:'%',grp:'Attuazione'});
 const lose=Object.entries(g).some(([a,x])=>/^(imp|lav|agr|dip|rur)$/.test(a)&&x<=-2);
 if(lose&&!K.city&&/^(lav|imp|ene|amb|tra|pa|cas|ban)$/.test(K.t)&&!K.tx&&!/turist|parco pubblico|di nuovo|idriche|omicidio|caporal|subappalt|collettiv|precar|termine|pareggio|spending|eurobond|autostrade|pedaggi|sindacal|partecipaz|parita|contanti|cashback|brevi|notti|ammortizz|buyout|tfr|banche commerciali|glass|esproprio|disoccup|termovaloriz|limite di vel|velocita/.test(K.n)&&!(A&&A.it.some(it=>/indenn|compens|risarc/i.test(it.nm))))o.push({k:'_comp',nm:LN[Object.entries(g).filter(([a,x])=>/^(imp|lav|agr|dip|rur)$/.test(a)&&x<=-2).sort((a,b)=>a[1]-b[1])[0][0]],n:0,d:0,min:0,max:100,step:10,u:'%',grp:'Attuazione'});
 if(!K.city&&((K.t==='lav'&&!/omicidio|caporal/.test(K.n))||(K.t==='pen'&&PENS.test(K.n))||(/^(imp|ene|amb|tra|pa|ban)$/.test(K.t)&&((l.g||{}).lav<=-2||(l.g||{}).dip<=-2||/privatizz|acciai|industria dell auto|carbone|concorrenza/.test(K.n)))||/stipendi (di|degli)|dipendenti pubblici|merito/.test(K.n)&&!/magistrat|consigl|parlament|manager|dirigent/.test(K.n))&&!/partecipaz|sindacal|contratti collett/.test(K.n)&&!(A&&A.it.some(it=>/sindacat|parti sociali|contratti di categoria/i.test(it.nm))))o.push({k:'_par',nm:'Confronto preventivo con sindacati e imprese',tg:1,d:0,grp:'Attuazione'});
 return o};
/* chi paga il pedaggio di una diga contro il mare? */
const NOPPP=/dissesto|antisism|ciclabil|innalzamento|case di comunit|edilizia popolare|elettrificata/;
const seen=new Map();
emItems=function(id){const A=AMD[id];if(!A)return null;if(id==='irpef')return taxItems();const c=bc(),key=id+c+inEU(c);let v=seen.get(key);
 if(!v){v=[];A.it.forEach(it=>{if(!own(it)||it.k==='grad'||it.k==='part')return;if(it.k==='ppp'&&NOPPP.test(nz((law(id)||{}).name||'')))return;const nm=place(it.nm,c);if(nm==null)return;v.push(nm===it.nm?it:Object.create(it,{nm:{value:nm,enumerable:true}}))});v=v.concat(univItems(id));seen.set(key,v)}
 return v.length?v:null};
/* una legge senza voci adatte non deve far cercare voci che non ci sono */
const _def=emDef;emDef=function(id,pm){const o=_def.apply(this,arguments);if(!o)return AMD[id]&&id!=='irpef'?{}:o;const its=emItems(id);if(its&&id!=='irpef'){const ok=new Set(its.map(i=>i.k));Object.keys(o).forEach(k=>{if(!ok.has(k))delete o[k]})}return o};
/* tetto morbido: nessuna legge sposta un gruppo più di quanto faccia una grande riforma */
const SOFT=x=>{const a=Math.abs(x);return a<=7?x:Math.sign(x)*(7+(a-7)*.3)};
const _ap=applyEm;applyEm=function(l,id,v){const cp=v&&v._comp||0;_ap.call(this,l,id,cp?{...v,_comp:0}:v);if(cp)l.em={...v};if(!v||id==='irpef')return;
 /* indennizzi: costano in proporzione alla legge */
 if(cp>0&&l.g){const m0=Math.max(Math.abs(l.cost||0),Math.abs(l.rev||0));let red=0;l.g=Object.fromEntries(Object.entries(l.g).map(([k,x])=>{if(x<0){const d=-x*cp/100*.6;red+=d;return [k,x+d]}return [k,x]}));l.cost=(l.cost||0)+Math.min(red*.004,cp/100*(.3*m0+.0006))}
const A=AMD[id];if(A)A.it.forEach(it=>{if(it.soft&&v[it.k])l.soft=(l.soft||0)+it.soft});if(l.g)Object.keys(l.g).forEach(g=>{l.g[g]=SOFT(l.g[g])});
 /* un’imposta con esenzioni rende meno, ma non diventa una spesa; e viceversa */
 const b=law(id);if(b&&!b.rep){if((b.rev||0)>0&&l.rev<b.rev*.15)l.rev=b.rev*.15;if((b.rev||0)<0&&l.rev>b.rev*.15)l.rev=b.rev*.15;if((b.cost||0)>0&&l.cost<b.cost*.15&&id!=='spesadif')l.cost=b.cost*.15}
 if(b&&b.rep){if((b.cost||0)<0&&l.cost>b.cost*.1)l.cost=b.cost*.1;if((b.rev||0)<0&&l.rev>b.rev*.1)l.rev=b.rev*.1}};

/* ---------- 10. clausole: solo quelle che hanno senso per quella legge ---------- */
const per=/^(pen|fam|cas|san|scu|tra|cul|lav)$/;
const CLOK={
 cop:(l,K)=>false,
 grad:(l,K)=>!K.abr&&!/condono|stralcio|pace fiscale|rottamaz|olimpiad|vendita|amnistia|registro|dote|fermo pesca|albero/.test(K.n)&&(K.money||/^(lav|imp|ene|amb|cas|tra|scu)$/.test(K.t))&&!K.works&&!/^(dir|ist)$/.test(K.t),
 sunset:(l,K)=>!K.abr&&!K.works&&!/^(dir|ist|giu|pa)$/.test(K.t)&&!PENS.test(K.n)&&!/universit|diritto|condono|rottamaz|pace fiscale|stralcio|vendita|privatizz|cittadinanza|dote|reato|reati|omicidio|braccialetto|ferrovia|velocita|scuola media|stop a|uscita|nuclear|reattor|carbone|ospedal|obbligo|cooperat|banda|fibra|cloud|acquedott|gabbia|suolo|collettiv|statuto|minimo|garanti|abolizion|tornano|compagnia|digital|spazio|semicondutt|parchi|infermier|medici|insegnant|stipendi|carriere|codice|forze di polizia|antimafia|cauzion/.test(K.n)&&(K.money||K.ban),
 sper:(l,K)=>!K.abr&&!/carbone|velocita|braccialetto|corruzione|equo compenso|ferrovia federale|reati|stupro|bullismo|castraz|coltell|baby|occupat|farmacolog/.test(K.n)&&!K.works&&/^(san|scu|fam|pen|cas|tra|lav|amb|ene|sic|cul|pa)$/.test(K.t)&&!K.tx&&!K.sg&&!PENS.test(K.n)&&!/naziona|statale|salario minimo|minimo|nuclear|reattor|estraz|spiagge|autostrade|compagnia|mutui|stop a|obbligo|cauzion|aria di|antiterror|forze di polizia|antimafia|etichett|vino|canone|catasto|isee|assegno|nascita|congedo|matern|tv\b|prezzo|tetto al|cloud|geoterm|interconn|codice|omicidio|reato|pene|ferie|tfr|statuto|treni|province/.test(K.n),
 ctrl:(l,K)=>!K.abr&&!/sigarett|zuccher|religione|flat|taglio dell iva|iva ridotta|accise|abolizione|giovani professionist|voli brevi|benzina|dote per/.test(K.n)&&!/^(dir|ist|dif|giu|cul)$/.test(K.t)&&!K.works&&(K.ban||K.tx||K.sg||/reddito|bonus|sussid|caporal|lavoro|appalt|affitt/.test(K.n)),
 pmi:(l,K)=>!K.abr&&!K.city&&(l.g||{}).imp<0&&/^(lav|imp|amb|ene|tax)$/.test(K.t)&&!/multinaz|banc|patrimon|successione|energia e banche|extraprof|extra-prof|digital|lusso|auto a benzina|caldaie|seconde case|case/.test(K.n),
 tut:(l,K)=>((l.g||{}).lav<0||(l.g||{}).dip<0||/uscita|carbone|privatizz|robot|concorrenza/.test(K.n))&&/^(lav|imp|ene|amb|ban|tra|pa)$/.test(K.t)&&!K.tx&&!/prezzo|abbonamento|pareggio|spending|commissario|flessibil|straordinari/.test(K.n),
 sud:(l,K)=>!K.abr&&!K.city&&K.sp&&K.bc>=.003&&(K.t==='ope'?/ponti e viadotti|scuole e ospedali|manutenz|stadi/.test(K.n):/^(tra|scu|san|imp|lav|cas|cul|ene|amb|pa)$/.test(K.t))&&!K.ban&&!K.rent&&!/nuclear|reattor|central|madrid|intelligenza|identita|carbone|stipendi|merci|farmac|venezia|ricercat|erasmus|eolic|cattura|buyout|export|auto|acciai|semicondutt|federalis|parchi|pescator|pesca|mezzogiorno|aree|borghi|capitale|isole|periferich/.test(K.n)&&(LAGG[CID()]||[]).length>0,
 fam:(l,K)=>!K.abr&&(K.sp||K.sg)&&/^(tax|cas|tra|ene|cul|pen)$/.test(K.t)&&!K.works&&!K.ban&&!K.rent&&!/nuclear|reattor|intelligenza|identita|precompil|carbone|ires|autostrad|compagnia|metropol|cicla|fibra|banda|antenne|cloud|tv pubblica|geoterm|interconn|colonnin|videogio|atleti|treni|autobus|merci|poverta|autosuff|partite iva|cedolare|professionist/.test(K.n)&&!PENS.test(K.n)&&!/figli|famigli|anzian|imprese|irap|commercial|senzatetto|caregiver|cinema|porti|merci/.test(K.n)&&!((l.g||{}).imp>=3),
 loc:(l,K)=>!K.abr&&!K.city&&/^(san|scu|pa|tra|amb|cas|fam)$/.test(K.t)&&!K.works&&!/divorz|separaz|congedo|paternit|matern|nascita|agile|quoziente|bonus|mutu|superbonus|detraz|animali|vino|cauzion|autostrad|compagnia|pedaggio|zuccher|bevande|organi|burocraz|dirigenz|merito|stipendi|sfitte|catasto|albero|etichett|badanti|dote/.test(K.n)&&!PENS.test(K.n)&&!/provinc|enti|statale|naziona|tv|ora legale|sogl/.test(K.n)&&(REG[bc()]||/^(IT|FR|BE|SE|DK|FI|GR|PT)$/.test(bc())),
 naz:(l,K)=>!K.abr&&K.sp&&/^(pen|cas|fam)$/.test(K.t)&&!/ristruttur|superbonus|morosi|badanti|agile|aziendali|autonome/.test(K.n)&&!PENS.test(K.n)&&!K.rent&&!/studenti|infermier|sfratt|bagni/.test(K.n),
 val:(l,K)=>!K.abr&&(K.money&&(K.bc>=.01||K.tx||K.sg)||K.ban)&&!/^(dir|ist)$/.test(K.t)};
const DUP={grad:/gradual|anni di adegua|due anni di tempo|in tre anni|primi cinque anni|anno di entrata/,sunset:/scade|a termine|limitat[ao] a|solo per cinque|legislatura|durata/,sper:/sperimenta|prova di/,ctrl:/controll|sanzion|multe|ispettor|ispezion/,pmi:/piccol[ei] (impres|azien|negoz)|sotto i (quindici|venti|25)|microimpres|artigian/,val:/valutaz|risultati|pubblicat[ie] ogni|misurabili|relazione/,sud:/\bsud\b|mezzogiorno|aree (interne|in ritardo)|piccoli (comuni|centri)|quartieri difficili/,fam:/figli|famiglie numerose/,loc:/region|comuni|decidono/,naz:/cittadinanza|residen/,tut:/licenz|lavorator|posto|dipendenti|indennita/};
/* leggi che riguardano un posto solo: niente prova altrove, niente quote per gli altri territori */
const LUOGO=/\b(capitale|venezia|roma|atene|vienna|bruxelles|quebec|brennero|anversa|taranto|genova|berlin[oa]|londra|parigi|corsica|gas russo)\b/;
const cache=new Map();
const okC=(c,l)=>{const b=law(l.id)||l;if(b.ct)return !CLOK[c];if(/^(sper|sud|loc)$/.test(c)&&LUOGO.test(nz(b.name)))return false;const key=c+b.id+bc();if(!cache.has(key)){const K=kind(b),its=emItems(b.id)||[];const t=nz(its.map(i=>i.nm).join(' | '));let ok=!!CLOK[c](b,K);if(ok&&DUP[c].test(t))ok=false;cache.set(key,ok)}return cache.get(key)};
CLAUSES.forEach(c=>{const old=c.ok;c.ok=l=>{if(!l||!l.id||!law(l.id))return !old||old(l);if(((S&&S.lawCls&&S.lawCls[l.id])||[]).includes(c.id))return true;const b=law(l.id);if(b.ct)return !old||old(l);return okC(c.id,l)}});
/* il costo di una clausola segue la taglia della legge */
const mg=l=>Math.max(Math.abs(l.cost||0),Math.abs(l.rev||0)),CLP=(id,ap)=>{const c=CLAUSE[id];if(c)c.ap=ap};
CLP('ctrl',l=>{const m=mg(l);scaleL(l,1.2,false);l.cost=(l.cost||0)+Math.min(.03,.08*m+.0008);shiftPos(l,'s',1)});
CLP('tut',l=>{const m=mg(l);addG(l,{lav:2,pre:1.5,imp:-1.5});l.cost=(l.cost||0)+Math.min(.02,.12*m+.001);shiftPos(l,'e',-1.5)});
CLP('sud',l=>{const m=mg(l),f=clamp(Math.sqrt(m/.1),.25,1);l.cost=(l.cost||0)+Math.min(.05,.2*m);l.reg={...(l.reg||{})};(LAGG[CID()]||[]).forEach(r=>l.reg[r]=(l.reg[r]||0)+.06*f)});
CLP('fam',l=>{const m=mg(l),f=clamp(Math.sqrt(m/.1),.3,1);l.cost=(l.cost||0)+Math.min(.12,.2*m);addG(l,{gio:1.5*f,lav:2*f,pre:1*f});shiftPos(l,'s',.5)});
CLP('val',l=>{const m=mg(l);l.soft=(l.soft||0)+.6;l.cost=(l.cost||0)+Math.min(.01,.02*m+.0002)});
const CN=(c)=>{const b=bc(),city=(()=>{try{return !!CO().city}catch(e){return false}})();const R=REG[b];
 if(c.id==='sper')return city?['Prova in un solo quartiere','Si parte con un test: effetti e costi molto ridotti, consenso più largo.']:[c.name.replace('alcune regioni',R?({'Province':'alcune Province','province':'alcune province','prefetture':'alcune prefetture','Comunità autonome':'alcune Comunità autonome','contee':'alcune contee','nazioni e contee':'alcune contee'}[R[1]]||'alcuni '+R[1]):'alcune regioni'),c.d];
 if(c.id==='loc')return ['Più poteri '+(R?R[0]:'alle regioni')+' e ai comuni',c.d];
 return [c.name,c.d]};
window.clName142=CN;

/* ---------- 11. schermata delle voci: che cosa cambia, detto accanto a ogni voce ---------- */
const E=s=>esc(s),f2=x=>{const a=Math.abs(x);return a<.005?'meno di 0,01':a<.1?a.toFixed(2).replace('.',','):fmt1(a)};
const SIDE={e:['piace ai partiti di sinistra','piace ai partiti di mercato'],s:['piace ai progressisti','piace ai conservatori'],v:['piace agli europeisti','piace ai sovranisti']};
function side(A,B){const d=['e','s','v'].map(a=>[a,((B.pos||{})[a]||0)-((A.pos||{})[a]||0)]).sort((x,y)=>Math.abs(y[1])-Math.abs(x[1]))[0];if(Math.abs(d[1])>=.15)return SIDE[d[0]][d[1]>0?1:0];if(JSON.stringify(A.reg||{})!==JSON.stringify(B.reg||{}))return 'aiuta le aree in ritardo';return ''}
function delta(l0,v,it,a,b){const L=x=>composeLaw(l0,parOf(l0)?curLv(l0.id):null,clsOf(l0.id),{...v,[it.k]:x}),A=L(a),B=L(b),g={};new Set([...Object.keys(A.g||{}),...Object.keys(B.g||{})]).forEach(k=>{const d=((B.g||{})[k]||0)-((A.g||{})[k]||0);if(Math.abs(d)>=.1)g[k]=d});const dr=(B.rev||0)-(A.rev||0),dc=(B.cost||0)-(A.cost||0);return {g,m:dc-dr,r:Math.abs(dr)>Math.abs(dc),s:side(A,B)}}
const GS={gio:'giovani',stu:'studenti',lav:'dipendenti',pre:'precari',pen:'pensionati',rur:'provincia',agr:'agricoltori',imp:'imprese',cet:'ceto medio',dip:'statali'};
function hint(l0,v,it){try{const d=it.tg?delta(l0,v,it,0,1):delta(l0,v,it,it.min,it.max);const s=Object.entries(d.g).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));
 const up=s.filter(x=>x[1]>0).slice(0,3).map(x=>(GS[x[0]]||GN[x[0]].name)),dn=s.filter(x=>x[1]<0).slice(0,3).map(x=>(GS[x[0]]||GN[x[0]].name));const o=[];
 if(up.length)o.push('<span class="ok">piace a '+E(up.join(', '))+'</span>');if(dn.length)o.push('<span class="ko">scontenta '+E(dn.join(', '))+'</span>');
 if(Math.abs(d.m)>=.0002)o.push((d.r?(d.m>0?'toglie entrate per ':'porta entrate per '):d.m>0?'costa ':'fa risparmiare ')+f2(d.m)+'% PIL');
 if(!o.length&&d.s)o.push(d.s);if(!o.length)return '';return `<span class="note emh">${it.tg?'':'Se lo alzi: '}${o.join(' · ')}</span>`}catch(e){return ''}}
window.emHint142=hint;
emUI=function(l0,ro){const id=l0.id;const its=emItems(id);if(!its||!its.length)return '';if(S.ui.dr===id&&S.ui.drs===1&&!(S.ui.emo&&id in S.ui.emo))(S.ui.emo=S.ui.emo||{})[id]=true;const open=S.ui.emo&&S.ui.emo[id];const v=curEm(id),d0=emDef(id);const A=AMD[id],irp=id==='irpef';
 const changed=its.filter(it=>it.tg?!!v[it.k]!==!!d0[it.k]:v[it.k]!==d0[it.k]).length,T=irp?'Scaglioni e aliquote':A.t;
 if(!open)return `<div><button class="btn sm" data-a="emopen" data-v="${id}">✎ ${E(T)}${changed?' ('+changed+')':''}</button></div>`;
 const SU=irp?null:stanceUI(id,v,its),CCL=ccLineFor(id,v);
 const row=it=>{const h=irp?'':hint(l0,v,it);if(it.tg)return `<label class="row" style="gap:8px;align-items:flex-start"><input type="checkbox" data-emt="${id}:${it.k}" ${v[it.k]?'checked':''} style="margin-top:3px"><span>${E(it.nm)}${h}${SU?SU.badge(it.k):''}</span></label>`;
  const now=it.n!=null&&it.n>=it.min&&it.n<=it.max&&v[it.k]!==it.n&&it.k[0]!=='_';fv.u=it.u;const val=fv(v[it.k]),nv=now?fv(it.n):'';fv.u='';
  return `<label class="sl"><span class="note">${E(it.nm)}: <b style="color:var(--ink)">${E(val)}</b>${now?` <span class="muted">(oggi ${E(nv)})</span>`:''}${h}${SU?SU.badge(it.k):''}</span><input type="range" data-em="${id}:${it.k}" min="${it.min}" max="${it.max}" step="${it.step}" value="${v[it.k]}"></label>`};
 const rows=its.map((it,i)=>(it.grp&&(i===0||its[i-1].grp!==it.grp)?'<div class="lbl" style="margin-top:8px">'+E(it.grp)+'</div>':'')+row(it)).join('');fv.u='';
 const info=irp?taxInfo(v):A.info?A.info(v,parOf(l0)?curLv(id):null):'';
 return `<div class="emb"><div class="row sp"><b>${E(T)}</b><button class="btn sm" data-a="emopen" data-v="${id}">Chiudi</button></div>${SU?SU.warn:''}${String(CCL).replace(/\ba (il|lo|la|i|gli|le) /g,(m,x)=>({il:'al',lo:'allo',la:'alla',i:'ai',gli:'agli',le:'alle'})[x]+' ').replace(/\ba l’/g,'all’')}<div class="stack" style="gap:10px;margin-top:6px">${rows}</div>${info}<div class="row wrapr" style="gap:6px;margin-top:8px"><button class="btn sm" data-a="emreset" data-v="${id}">Ripristina</button>${A&&A.pre||irp?`<button class="btn sm" data-a="empre" data-v="${id}:sx">Versione di sinistra</button><button class="btn sm" data-a="empre" data-v="${id}:dx">Versione di destra</button>`:''}</div></div>`};
clauseUI=function(l0){if(S.ui.dr===l0.id&&S.ui.drs===2&&!(S.ui.open&&l0.id in S.ui.open))(S.ui.open=S.ui.open||{})[l0.id]=true;const open=S.ui.open&&S.ui.open[l0.id],cur=clsOf(l0.id),L=composeLaw(l0,parOf(l0)?curLv(l0.id):null,[]),av=CLAUSES.filter(c=>!c.ok||c.ok(L));
 if(!av.length)return `<p class="note" style="margin:0">Questa legge non ha clausole aggiuntive: le scelte sono nella fase «Misure».</p>`;
 return `<div><button class="btn sm" data-a="clopen" data-v="${l0.id}">${open?'Chiudi le clausole':'Scegli le clausole'}${cur.length?' ('+cur.length+')':''}</button>${!open&&cur.length?`<div class="row wrapr" style="gap:5px;margin-top:6px">${cur.map(c=>CLAUSE[c]?`<span class="chip">${E(CN(CLAUSE[c])[0])}</span>`:'').join('')}</div>`:''}${open?`<div class="stack" style="gap:6px;margin-top:8px">${av.map(c=>{const t=CN(c);return `<label class="row" style="gap:8px;align-items:flex-start"><input type="checkbox" data-cl="${l0.id}:${c.id}" ${cur.includes(c.id)?'checked':''} style="margin-top:3px"><span><b style="font-weight:600">${E(t[0])}</b><br><span class="note">${E(t[1])}</span></span></label>`}).join('')}</div>`:''}</div>`};
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.textContent='.emh{display:block;font-size:12.5px;line-height:1.35;margin-top:2px}';document.head.appendChild(st)}

/* l’articolo 81 è della Costituzione italiana: altrove non si cita */
if(typeof ccRisk==='function'){const _cr=ccRisk;ccRisk=function(){const r=_cr.apply(this,arguments);if(r&&r.why&&bc()!=='IT')r.why=r.why.map(w=>/ \(art\. 81\)/.test(w.nm)?{...w,nm:w.nm.replace(' (art. 81)','')}:w);return r}}

/* i nomi propri restano maiuscoli anche dopo «Abrogare:» */
LAWS.forEach(l=>{const m=/^Abrogare: (.*)$/.exec(l.name||'');if(m&&/^(\S+ Act\b|affordable Care|tax Cuts|medicare|social Security|dodd|inflation Red|americans|earned Inc|clean Air|glass|human Rights|jobs Act|national Living|universal Credit|deutschlandticket|bundestag|cassa per il Mezz|statuto dei lav)/.test(m[1]))l.name='Abrogare: '+m[1].charAt(0).toUpperCase()+m[1].slice(1)});

/* leggi europee fuori dall’Europa: non si propongono */
const NOTIN={carburantiaz:'CZ',vino:'NO',spiagge:'NO CZ',rigassif:'NO CZ',oro:'NO',dentista:'NO',trivelle:'NO CZ',spread:'NO',nucl:'NO CZ',pesca:'CZ',mareplastica:'CZ',eolico:'CZ',grandinavi:'CZ RO',salvaisole:'CZ RO',porti:'CZ',portaerei:'CZ',mareNostrum:'US JP CA CH UK NO CZ RO',auto2:'NO',industriadif:'US JP CA CH UK NO',basi:'US JP CH IE AT',trenninotte:'US JP CA IE',fondoeuropei:'US JP CA CH UK NO',esercitoeu:'US JP CA CH UK NO'};
const _la=lawAvail;lawAvail=function(l){if(l&&/^(industriadif|esercitoeu|mareNostrum)$/.test(l.id)&&!inEU(bc()))return false;if(l&&NOTIN[l.id]&&NOTIN[l.id].split(' ').includes(bc()))return false;return _la.apply(this,arguments)};

GUIDE131.push(()=>[['Emendamenti e clausole','Apri una legge, tocca «Modifica il testo» e poi «Misure»: trovi le scelte adatte a quella legge. Accanto a ognuna c’è scritto a chi piace, chi scontenta e quanto costa. Le abrogazioni hanno condizioni proprie, per esempio uscire in tre anni o lasciare il diritto a chi ce l’ha già. In «Clausole» compaiono solo quelle che hanno senso per quella legge: un divieto può essere graduale, un ponte no. Come pagare la spesa si decide nella copertura finanziaria.']]);
})();
