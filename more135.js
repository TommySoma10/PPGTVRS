/* ===== v146: la vera moneta del Paese e dell'epoca =====
   Dentro il gioco ogni somma «per persona» (assegni, multe, soglie, fondi) è in euro di oggi. Qui, e solo qui, diventa
   la moneta che il giocatore deve leggere: lire nel 1948, 1976 e 1994, marchi nel 1998, yen, corone, złoty…
   k = quante unità di quella moneta valgono, per una famiglia, quanto un euro di oggi (media tra prezzi e stipendi dell'epoca).
   Il PIL (gdp) è invece quello vero, a prezzi correnti, in miliardi della moneta del tempo. */
(function(){
/* Italia: coefficienti Istat di rivalutazione (1948: 43,1 sul 2023; 1976: 9,18 sul 2021; 1994: 1,32 sul 2005) e salari del tempo;
   PIL 1976 e 1994 dalla Banca mondiale al cambio medio dell'anno, 1948 stimato; Germania 1998: 2.018 mld di euro per 1,95583 */
const ERA={
 IT1948:{k:25,gdp:7500,rate:1936.27,sym:'lire',word:'lire',mark:'L.',name:'Lira',bc:'Banca d’Italia',era:1},
 IT1976:{k:150,gdp:187000,rate:1936.27,sym:'lire',word:'lire',mark:'L.',name:'Lira',bc:'Banca d’Italia',era:1},
 RO1990:{k:4.8,gdp:858,rate:22,sym:'lei',word:'lei',name:'Leu romeno (vecchio)',bc:'Banca nazionale romena',era:1},
 US1948:{k:.097,gdp:275,rate:1,sym:'$',word:'dollari',mark:'$',name:'Dollaro',bc:'Federal Reserve',era:1},
 RO1996:{k:285,gdp:109000,rate:3900,sym:'lei',word:'lei',name:'Leu romeno (vecchio)',bc:'Banca nazionale romena',era:1},
 IT1994:{k:1000,gdp:1776000,rate:1936.27,sym:'lire',word:'lire',mark:'L.',name:'Lira',bc:'Banca d’Italia',era:1},
 /* prezzi e stipendi dell'epoca, stime: paga media 1972 circa 1.300 marchi al mese, 1979 circa 2 sterline l'ora, 1982 una peseta comprava quattro-cinque volte quella del 2001 */
 IT1992:{k:930,gdp:1567000,rate:1936.27,sym:'lire',word:'lire',mark:'L.',name:'Lira',bc:'Banca d’Italia',era:1},
 UK1945:{k:.02,gdp:9.9,rate:.705,sym:'£',word:'sterline',mark:'£',name:'Sterlina',sub:'pence',bc:'Bank of England',era:1},
 DE1972:{k:.38,gdp:850,rate:1.95583,sym:'DM',word:'marchi',mark:'DM',name:'Marco',sub:'pfennig',bc:'Bundesbank',era:1},
 UK1979:{k:.16,gdp:200,rate:.705,sym:'£',word:'sterline',mark:'£',name:'Sterlina',sub:'pence',bc:'Bank of England',era:1},
 FR1958:{k:.48,gdp:250,rate:6.55957,sym:'F',word:'franchi',mark:'F',name:'Franco',sub:'centesimi',bc:'Banque de France',era:1},
 AT1945:{k:.45,gdp:20,rate:13.7603,sym:'S',word:'scellini',mark:'S',name:'Scellino',sub:'groschen',bc:'Banca nazionale austriaca',era:1},
 BE1946:{k:4,gdp:240,rate:40.3399,sym:'FB',word:'franchi belgi',mark:'FB',name:'Franco belga',sub:'centesimi',bc:'Banca nazionale del Belgio',era:1},
 CH1947:{k:.21,gdp:19,rate:1,sym:'CHF',word:'franchi',mark:'CHF',name:'Franco svizzero',sub:'centesimi',bc:'Banca nazionale svizzera',era:1},
 DK1945:{k:.33,gdp:14,rate:7.46,sym:'kr',word:'corone',mark:'kr',name:'Corona danese',sub:'øre',bc:'Banca nazionale danese',era:1},
 CZ1990:{k:3,gdp:630,rate:24.2,sym:'Kčs',word:'corone',mark:'Kčs',name:'Corona cecoslovacca',sub:'haléř',bc:'Banca di Stato cecoslovacca',era:1},
 FI1945:{k:.09,gdp:1.3,rate:5.94573,sym:'mk',word:'marchi',mark:'mk',name:'Marco finlandese',sub:'penni',bc:'Banca di Finlandia',era:1},
 IE1948:{k:.024,gdp:.36,rate:.787564,sym:'£',word:'sterline',mark:'£',name:'Sterlina irlandese',sub:'pence',bc:'Banca centrale d’Irlanda',era:1},
 JP1955:{k:24,gdp:8600,rate:150,sym:'¥',word:'yen',mark:'¥',name:'Yen',sub:'sen',bc:'Banca del Giappone',era:1},
 NL1946:{k:.18,gdp:11,rate:2.20371,sym:'ƒ',word:'fiorini',mark:'ƒ',name:'Fiorino',sub:'centesimi',bc:'Banca centrale olandese',era:1},
 SE1948:{k:.32,gdp:27,rate:11,sym:'kr',word:'corone',mark:'kr',name:'Corona svedese',sub:'öre',bc:'Riksbank',era:1},
 NO1945:{k:.38,gdp:10,rate:11.6,sym:'kr',word:'corone',mark:'kr',name:'Corona norvegese',sub:'øre',bc:'Norges Bank',era:1},
 PL1991:{k:2900,gdp:820000,rate:42500,sym:'zł',word:'vecchi złoty',mark:'zł',name:'Złoty (vecchio)',bc:'Banca nazionale polacca',era:1},
 CA1945:{k:.067,gdp:12,rate:1.6,sym:'C$',word:'dollari',mark:'C$',name:'Dollaro canadese',sub:'cent',bc:'Banca del Canada',era:1},
 DE1949:{k:.23,gdp:80,rate:1.95583,sym:'DM',word:'marchi',mark:'DM',name:'Marco',sub:'pfennig',bc:'Bank deutscher Länder',era:1},
 ES1977:{k:17,gdp:9200,rate:166.386,sym:'Pta',word:'pesete',mark:'Pta',name:'Peseta',bc:'Banca di Spagna',era:1},
 PT1976:{k:7.6,gdp:500,rate:200.482,sym:'Esc',word:'escudos',mark:'Esc',name:'Escudo',bc:'Banca del Portogallo',era:1},
 GR1974:{k:6.7,gdp:600,rate:340.75,sym:'₯',word:'dracme',mark:'₯',name:'Dracma',bc:'Banca di Grecia',era:1},
 ES1982:{k:35,gdp:19700,rate:166.386,sym:'Pta',word:'pesete',mark:'Pta',name:'Peseta',bc:'Banca di Spagna',era:1},
 DE1998:{k:1.1,gdp:3950,rate:1.95583,sym:'DM',word:'marchi',mark:'DM',name:'Marco',sub:'pfennig',bc:'Bundesbank',era:1}};
/* oggi: Paesi con prezzi in un'altra scala. rate = cambio di un'eventuale adesione all'euro */
const NOW={
 JP:{k:150,sym:'¥',word:'yen',name:'Yen',bc:'Banca del Giappone'},
 SE:{k:10,rate:11,sym:'kr',word:'corone',name:'Corona svedese',bc:'Riksbank'},
 DK:{k:7.5,rate:7.46,sym:'kr',word:'corone',name:'Corona danese',bc:'Banca nazionale danese'},
 RO:{k:5.1,rate:5.1,sym:'lei',word:'lei',name:'Leu romeno',bc:'Banca nazionale romena'},
 BR:{k:3.4,rate:6.07,sym:'R$',word:'reais',name:'Real',bc:'Banca centrale del Brasile'},
 KR:{k:1150,rate:1413,sym:'₩',word:'won',name:'Won',bc:'Banca di Corea'},
 AR:{k:1000,rate:1760,sym:'AR$',word:'pesos',name:'Peso argentino',bc:'Banca centrale della Repubblica Argentina'},
 AU:{k:1.65,rate:1.65,sym:'A$',word:'dollari australiani',name:'Dollaro australiano',bc:'Banca centrale d’Australia'},
 NZ:{k:1.95,rate:1.95,sym:'NZ$',word:'dollari neozelandesi',name:'Dollaro neozelandese',bc:'Banca centrale di Nuova Zelanda'},
 AL:{k:55,rate:97,sym:'L',word:'lek',name:'Lek',bc:'Banca d’Albania'},
 IS:{k:150,rate:145,sym:'kr',word:'corone',name:'Corona islandese',bc:'Banca centrale d’Islanda'},
 CZ:{k:24,rate:24.2,sym:'Kč',word:'corone',name:'Corona ceca',bc:'Banca nazionale ceca'},
 NO:{k:10,rate:11.6,sym:'kr',word:'corone',name:'Corona norvegese',bc:'Norges Bank'},
 PL:{k:4,rate:4.25,sym:'zł',word:'złoty',name:'Złoty',bc:'Banca nazionale polacca',sub:'grosz'}};
const BANK={SM:'Banca centrale di San Marino',LU:'Banca centrale del Lussemburgo',AD:'Autorità finanziaria andorrana',MT:'Banca centrale di Malta',UK:'Bank of England',US:'Federal Reserve',CA:'Banca del Canada',CH:'Banca nazionale svizzera',IT:'Banca d’Italia',DE:'Bundesbank',FR:'Banca di Francia',ES:'Banca di Spagna',PT:'Banca del Portogallo',GR:'Banca di Grecia',NL:'Banca centrale olandese',AT:'Banca nazionale austriaca',BE:'Banca nazionale del Belgio',IE:'Banca centrale d’Irlanda',FI:'Banca di Finlandia'};
const WORD={'$':'dollari','C$':'dollari','£':'sterline','CHF':'franchi','₤':'lire','DM':'marchi','FF':'franchi','Pta':'pesete','₯':'dracme','Esc':'escudos','ƒ':'fiorini','öS':'scellini','FB':'franchi','IR£':'sterline','mk':'marchi','€':'euro'};
const ONE={dollari:'un dollaro',sterline:'una sterlina',franchi:'un franco',lire:'una lira',marchi:'un marco',pesete:'una peseta',dracme:'una dracma',escudos:'un escudo',euro:'un euro',lei:'un leu'};
const SUB={'£':'pence','IR£':'pence'};
const isC=c=>typeof c==='string'&&C[c];
/* --- tabelle: tutto in euro di oggi, una volta sola --- */
const seen=new Set(),div=(o,k,fs)=>{if(!o||seen.has(o))return;seen.add(o);fs.forEach(f=>{if(typeof o[f]==='number')o[f]/=k})};
/* canone medio e famiglie in affitto (milioni) · salario mediano e dipendenti (milioni) · pacchetto di sigarette, fumatori (milioni), gettito · IVA ordinaria e gettito.
   Erano rimasti quelli della Germania o del Regno Unito in tutti i Paesi aggiunti dopo i primi nove */
const REAL={
 AT:{rent:[650,1.75,.04],wage:['h',20,4],smoke:[6.8,1.5,.45],vat:[20,7.7]},
 SE:{rent:[800,1.6,.04],wage:['h',21.5,4.8],smoke:[7.5,.7,.2],vat:[25,9]},
 BE:{rent:[850,1.6,.04],wage:['m',4000,4.2],smoke:[10,1.9,.4],vat:[21,6.6]},
 IE:{rent:[1500,.55,.05],wage:['h',22,2.6],smoke:[17,.75,.25],vat:[23,3.7]},
 CA:{rent:[1500,5,.05],wage:['h',29,17.5],smoke:[18,4,.25],vat:[5,1.7]},
 JP:{rent:[400,18.5,.02],wage:['h',13.5,57],smoke:[4,15,.4],vat:[10,5.3]},
 US:{rent:[1500,45,.05],wage:['h',24,160],smoke:[9.5,28,.1],vat:[7,2]},
 DK:{rent:[900,1.5,.03],wage:['h',31,2.9],smoke:[8,.7,.3],vat:[25,9.5]},
 FI:{rent:[750,1.1,.03],wage:['h',20,2.4],smoke:[10.5,.55,.35],vat:[25.5,9.2]},
 LU:{rent:[1700,.085,.04],wage:['m',4900,.5],smoke:[6.2,.13,1.4],vat:[17,6]},
 BR:{rent:[350,17,.07],wage:['m',880,62],smoke:[3,19,.1],vat:[26,12.6]},
 KR:{rent:[650,8.6,.03],wage:['h',14.8,22],smoke:[3.9,8.5,.35],vat:[10,4.6]},
 AR:{rent:[560,3.3,.07],wage:['m',1300,13.5],smoke:[5,7.5,.5],vat:[21,7]},
 AU:{rent:[1700,3.1,.03],wage:['h',25,12.8],smoke:[30,2.1,.25],vat:[10,3.4]},
 NZ:{rent:[1300,.65,.03],wage:['h',18,2.4],smoke:[21,.33,.35],vat:[15,9.4]},
 AL:{rent:[300,.09,.06],wage:['m',1150,.75],smoke:[7,.6,1.1],vat:[20,8.9]},
 SM:{rent:[800,.003,.04],wage:['h',14,.022],smoke:[5,.006,.6],vat:[17,6.9]},
 IS:{rent:[1700,.035,.05],wage:['h',35,.2],smoke:[13,.025,.25],vat:[24,8.3]},
 AD:{rent:[950,.02,.08],wage:['m',2050,.045],smoke:[4.6,.018,1.2],vat:[4.5,4.9]},
 MT:{rent:[900,.05,.05],wage:['m',1830,.3],smoke:[7,.1,.5],vat:[18,6.6]},
 RO:{rent:[430,.35,.05],wage:['m',1500,5],smoke:[5.3,3.6,.95],vat:[21,7.4]},
 CZ:{rent:[650,.95,.05],wage:['m',1880,4.3],smoke:[6.3,2,.75],vat:[21,7.6]},
 NO:{rent:[1050,.6,.04],wage:['h',34,2.7],smoke:[14,.35,.1],vat:[25,8.2]},
 CH:{rent:[1450,2.4,.03],wage:['h',40,4.8],smoke:[9,1.9,.25],vat:[8.1,3.3]}};
const cc=k=>C[k].cc||(C[k].id&&C[k].id!==k?C[k].id:k);
Object.keys(REAL).forEach(c=>{if(CALD[c])Object.assign(CALD[c],REAL[c])});
/* Polonia: canone, salario e sigarette erano in złoty; Svezia, Giappone: stipendi e pensioni in moneta locale; Danimarca già in euro */
const pl=CALD.PL;if(pl){pl.rent=[pl.rent[0]/4,pl.rent[1],pl.rent[2]];pl.wage=[pl.wage[0],pl.wage[1]/4,pl.wage[2]];pl.smoke=[pl.smoke[0]/4,pl.smoke[1],pl.smoke[2]]}
Object.keys(C).forEach(k=>{const b=cc(k),n=NOW[b];
 if(C[k].city&&CALD[k]&&CALD[b]&&CALD[k]!==CALD[b]){const r=(CALD[k].pens||0)/(CALD[b].pens||1);['rent','wage','smoke','vat'].forEach(f=>{const a=[...CALD[b][f]];if(f==='rent'||f==='smoke')a[1]*=r;if(f==='wage')a[2]*=r;CALD[k][f]=a})}
 if(!n)return;
 if(b!=='DK')div(CALD[k],n.k,['medNet','pAvg','cons']);
 const T=TAXS[k];if(T&&!seen.has(T)){seen.add(T);T.nt/=n.k;T.med/=n.k;T.b=T.b.map(([t,r])=>[t==null?null:t/n.k,r]);if(T.ph)T.ph=T.ph.map(x=>x/n.k)}
 if(b==='SE'||b==='JP')div(PRISON[k],n.k,['c']);
 const P=PAR.salmin[k];if(P&&!seen.has(P)){if(b!=='DK')div(P,n.k,['n','d','min','max','step']);seen.add(P);P.u=P.u.replace(n.sym,'€')}
 C[k].mon={...n,gdp:C[k].gdp};C[k].cur='€';if(k===b||C[k].city)C[k].gdpE=C[k].gdp/n.k});
if(CAL2.JP)CAL2.JP.fee=3600;
Object.keys(ERA).forEach(k=>{if(!C[k])return;C[k].mon={...ERA[k]};C[k].cur='€';C[k].gdp=ERA[k].gdp;C[k].euro=false});
/* voci di legge: le somme senza unità diventano somme in euro */
const NOT=/^(Auto da produrre|Passeggeri|Acqua)/;
Object.values(AMD).forEach(A=>(A.it||[]).forEach(it=>{if(!it.u||NOT.test(it.nm))return;const u={milioni:'milioni di euro',miliardi:'miliardi di euro',mld:'miliardi di euro','mld l’anno':'miliardi di euro l’anno',cent:'centesimi'}[it.u];if(u)it.u=u}));
/* --- la moneta di questa partita --- */
const era=()=>{const m=S&&S.cid&&CO()&&CO().mon;return m&&m.era?m:null};
function D(){
 if(!S){const c=typeof SETUP!=='undefined'&&C[SETUP.cid];return !c?null:c.mon||(c.cur&&c.cur!=='€'&&c.cur!=='{c}'?{k:1,sym:c.cur,word:WORD[c.cur]||c.cur,sub:SUB[c.cur]||'centesimi'}:null)}
 if(!S.cid||!C[S.cid])return null;const c=C[S.cid],m=c.mon,eu=isEuro();
 const own=!eu&&S.mon&&S.monExit?S.mon:null;
 if(!m){const y=own?own.sym:c.cur;return y&&y!=='€'?{k:1,sym:y,word:WORD[y]||y,sub:SUB[y]||'centesimi'}:null}
 const r=m.rate||1;
 if(own&&own.sym!=='€')return {k:m.k/r,sym:own.sym,word:WORD[own.sym]||own.sym,eur:1};
 if(eu&&(!m.era||S.t>=-96))return {k:m.k/r,sym:'€',word:'euro',eur:1,sub:'centesimi'};
 return m}
/* PIL e moneta del Paese seguono la partita in corso */
function sync(){try{if(!S||!S.cid||!C[S.cid])return;const c=C[S.cid],m=c.mon;if(!m)return;const d=D();c.cur='€';c.gdp=d&&d.eur?Math.round(m.gdp/(m.rate||1)*10)/10:m.gdp;
 if(S.mon&&!S.monExit&&S.mon.name==='Moneta nazionale'){S.mon.name=m.name;S.mon.sym='€'}old()}catch(e){console.log('mon135',e.message)}}
/* partite salvate prima della v146: soglie in moneta locale → euro */
function old(){const m=C[S.cid].mon;if(!m||m.era||m.k<2)return;const P=parOf({id:'salmin'});
 if(P){const big=v=>v!=null&&v>P.max*2;['lawLv'].forEach(f=>{if(S[f]&&big(S[f].salmin))S[f].salmin/=m.k});if(S.ui&&S.ui.lv&&big(S.ui.lv.salmin))S.ui.lv.salmin/=m.k;
  const fx=a=>{if(Array.isArray(a))a.forEach((x,i)=>{const q=/^law:salmin:([\d.]+)$/.exec(x);if(q&&big(+q[1]))a[i]='law:salmin:'+ +q[1]/m.k})};fx(S.progDraft);if(S.prog)Object.values(S.prog).forEach(fx)}
 const em=S.lawEm&&S.lawEm.irpef;if(em&&em.nt!=null){const it=taxItems().find(x=>x.k==='nt');if(it&&em.nt>it.max*1.5)Object.keys(em).forEach(k=>{if(/^(nt|t\d)$/.test(k)&&em[k])em[k]/=m.k})}}
/* --- numeri --- */
const parse=s=>+s.replace(/\./g,'').replace(',','.');
const grp=(x,dec)=>{const s=Math.abs(x).toFixed(dec),[a,b]=s.split('.');const f=b?b.replace(/0+$/,''):'';return (x<0?'-':'')+a.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(f?','+f:'')};
const sig=(x,n)=>{const p=Math.pow(10,Math.floor(Math.log10(Math.abs(x)))-n+1);return Math.round(x/p)*p};
/* arrotonda come farebbe una legge: tre cifre, quattro se sono già tonde */
const nice=x=>{if(!x)return 0;const r4=sig(x,4);return Math.abs(x-r4)<Math.abs(x)*2e-5?r4:sig(x,3)};
const small=()=>D()&&D().k>=20;
const show=x=>{const a=Math.abs(x);if(!a)return '0';if(small())return a<10?grp(x,1):grp(a<100?Math.round(x):nice(x),0);return grp(a<1000?nice(x):Math.round(nice(x)),2)};
/* somma in moneta locale, con le parole giuste per l'ordine di grandezza */
function sum(x,ab,sfx){const a=Math.abs(x),d=D(),w=d.word;
 if(a>=1e9){const n=nice(x/1e9);return show2(n)+(ab?' mld '+d.sym:(n===1?' miliardo di ':' miliardi di ')+w)}
 if(a>=1e7||ab&&a>=1e6){const n=nice(x/1e6);return show2(n)+(ab?' mln '+d.sym:(n===1?' milione di ':' milioni di ')+w)}
 return show(x)+' '+(sfx||d.sym)}
const show2=n=>grp(n,Math.abs(n)<100?2:0);
const N='(?<![\\w.,])(\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?|\\d+(?:,\\d+)?)';
const RX=new RegExp('(?:\\b(i|ai|dai|dei|nei|sui) )?'+N+'\\s*(mila|mln|milioni di|milione di|milioni|milione|miliardi di|miliardo di|miliardi|mld)?\\s*(€|euro\\b)|'+N+'\\s*centesimi\\b|'+N+'\\s*(mln|mld)\\b|\\b(milioni|miliardi|migliaia) di euro\\b|\\b(un|due|tre|cinque|dieci|mille) euro\\b|€|\\bBCE\\b|Banca centrale europea','g');
const FE={i:'le',ai:'alle',dai:'dalle',dei:'delle',nei:'nelle',sui:'sulle'};
const NW={un:1,due:2,tre:3,cinque:5,dieci:10,mille:1000},MUL={mila:1e3,mln:1e6,milioni:1e6,milione:1e6,miliardi:1e9,miliardo:1e9};
function part(t){const d=D();if(!d)return t;const k=d.k;
 return t.replace(RX,(all,ar,n,u,cu,ce,b,bu,wh,nw)=>{
  if(ar){const y=part(all.slice(ar.length+1));return (/^[\d.,]+ (lire|corone|sterline|pesete|dracme)\b/.test(y)?FE[ar]:ar)+' '+y}
  if(n!=null){const v=parse(n),w=cu==='euro'?d.word:d.sym;
   if(u==='mld')return (v>=1000?grp(Math.round(nice4(v)),0):n)+' mld '+w;
   const m=u?MUL[u.split(' ')[0]]:1;
   if(k===1){if(!u)return v===1&&cu==='euro'?'1 '+(ONE[d.word]||'x '+w).split(' ')[1]:n+' '+w;return n+' '+u+' '+(/ di$/.test(u)?d.word:w)}
   if(m===1e9)return sum(v*1e9*(S?CO().gdp/GDPB():d.gdp&&C[SETUP.cid].gdpE?d.gdp/C[SETUP.cid].gdpE:k),false,w);
   return sum(v*m*k,u==='mln',w)}
  if(ce!=null){const v=parse(ce);if(d.sub)return show(v*(d.sub==='grosz'||k<2?k:1))+' '+d.sub;return show(v*k/100)+' '+d.sym}
  if(b!=null){const v=parse(b);if(bu==='mld')return v>=1000?grp(Math.round(nice4(v)),0)+' mld':all;return k===1?all:sum(v*1e6*k,true).replace(' '+d.sym,'')}
  if(wh)return wh+' di '+d.word;
  if(nw){const v=NW[nw]*k;return k===1?(nw==='un'?ONE[d.word]||'1 '+d.word:nw+' '+d.word):sum(v,false,d.word)}
  if(all==='€')return d.sym;
  return d.era&&(!S||!isEuro())?d.bc:all})}
const nice4=v=>sig(v,4);
/* solo il testo, mai i comandi: gli attributi letti ad alta voce sì */
function tx(h){sync();if(!D()||typeof h!=='string')return h;
 return h.replace(/<style[\s\S]*?<\/style>|<[^>]*>|[^<]+/g,m=>m[0]!=='<'?part(m):/^<style/.test(m)?m:m.replace(/\b(title|aria-label|placeholder)="([^"]*)"/g,(q,a,v)=>a+'="'+part(v)+'"'))}
/* numero e unità scritti separati (cursori, tabelle) */
const raw=v=>{const a=Math.round(v*1e4)/1e4;return grp(a,4).replace(/^(-?)(\d)\.(\d{3})$/,'$1$2$3')};
const mon=u=>/€|\{c\}/.test(u||''),cen=u=>/centesimi/.test(u||'');
function num(v,u){const d=D();if(!d||d.k===1||!(mon(u)||cen(u)))return raw(v);if(cen(u))return show(d.sub?v*(d.sub==='grosz'||d.k<2?d.k:1):v*d.k/100);return show(v*d.k)}
function un(u){const d=D();let s=String(u||'').replace('{c}',CO().cur);if(d&&cen(s))s=s.replace('centesimi',d.sub||d.sym);return s}
const amt=(v,u)=>raw(v)+' '+String(u||'').replace('{c}',CO().cur);
/* --- dal cambio nazionale all'euro: 1° gennaio 1999 la moneta, 2002 le banconote --- */
const RT=m=>grp(m.rate,m.rate>100?2:5);
const plur=m=>m.word;
function joinE(){if(!S.intl)intlIn('eu');S.intl.eu=1;S.intl.euro=1;S.eurJ=1;S.mon=null;S.monExit=0;E().pol=Math.min(E().pol,3);econDerived()}
GEV.push({id:'euro99',cat:'eco',cond:()=>false,t:'Entrare nell’euro?',tx:()=>{const m=era()||ERA.IT1994;return 'Dal 1° gennaio 1999 undici Paesi europei fissano per sempre il cambio tra le loro monete. I conti sono in regola: possiamo esserci anche noi, a '+RT(m)+' '+plur(m)+' per ogni euro. La '+m.bc+' non deciderà più i tassi: lo farà Francoforte. Le banconote nuove arriveranno nel 2002.'},
 ch:[['Entriamo subito',()=>{joinE();M().prem-=40;E().dem+=.3;satG({imp:3,cet:3,stu:2,rur:-1});ch(S.me,.1);logm('Il Paese adotta l’euro.');return 'La firma arriva di notte. I tassi sul debito scendono, e con loro sparisce la possibilità di svalutare.'}],
  ['Restiamo con la nostra moneta',()=>{S.eurNo=1;M().prem+=45;satG({imp:-3,cet:-2,rur:2,pre:1});logm('Il governo rinuncia all’euro.');return 'Teniamo la leva dei tassi e del cambio. I mercati si fidano meno, e il debito costa di più. La domanda si può sempre presentare più avanti, da Esteri.'}]]});
function change(){
 const m=era();if(!m||S.over||S.screen==='over')return;
 if(S.t>=-108&&!isEuro()&&!S.eurNo&&!S.eurJ&&S.gov&&(S.intl?S.intl.eu:isEU())){
  if(CID()==='DE'){joinE();S.euT=S.t;logm('Nasce l’euro: i tassi si decidono a Francoforte.');
   openModal({kind:'msg',kick:'1° gennaio 1999',t:'Nasce l’euro',tx:'La Germania e altri dieci Paesi fissano per sempre il cambio: ogni euro vale '+RT(m)+' marchi. I tassi non li decide più la Bundesbank, ma la nuova Banca centrale europea. Nelle tasche non cambia ancora nulla: monete e banconote arrivano nel 2002.'})}
  else if(S.t%4===0||S.euT==null){S.euT=S.t;
   if(E().def>3.2){logm('Conti fuori dai parametri: l’ingresso nell’euro è rinviato di un anno.');openModal({kind:'msg',kick:'Moneta unica',t:'Fuori dal primo gruppo',tx:'Per entrare nell’euro il deficit deve stare intorno al 3% del PIL: il nostro è al '+fmt1(E().def)+'%. Se ne riparla tra un anno, a conti in ordine.'})}
   else if(S.gov.pm===S.me){if(S.modal)S.queue.push({kind:'evq',id:'euro99',ek:'g'});else openEvent(evById('euro99'),'g')}
   else{joinE();M().prem-=40;logm('Il governo porta il Paese nell’euro.');openModal({kind:'msg',kick:'1° gennaio 1999',t:'Il Paese entra nell’euro',tx:'Il cambio è fissato per sempre: ogni euro vale '+RT(m)+' '+plur(m)+'. Si paga ancora con la vecchia moneta: monete e banconote nuove arrivano nel 2002.'})}}}
 if(S.t>=-96&&isEuro()&&!S.eur02){S.eur02=1;sync();logm('Arrivano le banconote in euro: addio '+plur(m)+'.');
  openModal({kind:'msg',kick:'Gennaio 2002',t:'Addio '+plur(m),tx:'File ai bancomat a mezzanotte e calcolatrici in ogni borsa: da oggi si paga in euro, e ognuno vale '+RT(m)+' '+plur(m)+'. Anche il bilancio dello Stato, le leggi e gli stipendi si leggono nella nuova moneta. Molti giurano che al mercato è aumentato tutto.'})}}
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{change();sync()}catch(e){console.log('135',e.message)}return r};
const _ng=newGame;newGame=function(k){if(C[k]&&C[k].mon)C[k].gdp=C[k].mon.gdp;const r=_ng.apply(this,arguments);sync();return r};
window.MON135={ERA,NOW,REAL,D,tx,num,un,amt,sync,change,part,
 nm:()=>{const m=CO().mon;return m&&!isEuro()?m.name:null},
 old:()=>{const m=CO().mon;return m?[m.name,m.sym]:null},
 mark:()=>{const m=CO().mon;return m&&!S.monExit?m.mark||m.sym:null},
 sy:c=>c.mon?c.mon.sym:c.cur,
 bank:t=>{const m=CO().mon,b=(m&&m.bc)||(CO().custom||/^SEC/.test(S.cid)?null:BANK[CID()])||'banca centrale';return t?b.charAt(0).toUpperCase()+b.slice(1):b},
 /* uno Stato che nasce da una scissione: tiene la vecchia moneta o ne crea una */
 born:(nc,base,o)=>{const d=D(),g=nc.gdp,b=C[base.id]||base;if(o.cur==='keep'){if(nc.mon&&d&&d.sym!=='€')nc.mon={...nc.mon,...d,gdp:g,rate:0,era:0};else delete nc.mon}
  else{const y=nc.cur;nc.mon={k:d?d.k:1,gdp:g,sym:y,word:y,name:'Moneta di '+nc.name,bc:'Banca centrale di '+nc.name};nc.cur='€'}
  delete nc.gdpE}};
/* --- Guida --- */
GUIDE131.push(()=>{const d=D(),m=S&&S.cid&&CO().mon;const e=era();return [['Tasse e moneta: in che valuta leggo le cifre',
 'Ogni partita usa la moneta del suo Paese e del suo tempo. Nel 1948, nel 1976 e nel 1994 l’Italia conta in lire, nel 1998 la Germania conta in marchi; in Giappone si leggono yen, in Svezia corone. PIL, debito e manovra sono nelle cifre dell’epoca. Assegni, multe e soglie delle leggi sono riportati al valore che avevano allora, tra prezzi e stipendi.'+
 (e?' In questa partita un salario minimo, un affitto o una multa che oggi sarebbe di cento euro vale '+show(100*e.k)+' '+e.word+'.':'')+
 ' Prima del 1999 i tassi li decide la banca centrale nazionale. Il 1° gennaio 1999 nasce l’euro: l’Italia può entrare solo con il deficit intorno al 3%, e se governi scegli tu. Dal 2002 tutte le cifre passano in euro al cambio vero: 1.936,27 lire, 1,95583 marchi.']]});
})();
