/* ===== v136: leggi proposte solo dove hanno senso; dati della Svizzera verificati ===== */
(function(){
const EU=['IT','DE','ES','GR','PT','FR','NL','PL','AT','SE','BE','IE','DK','FI'];
const ALL=EU.concat(['UK','CA','JP','US','CH']);
const byId={};LAWS.forEach(l=>{if(!byId[l.id])byId[l.id]=l});
/* si usa «not» e non «only»: gli scenari comunali hanno un codice proprio e non vanno toccati */
const not=(ids,cc)=>ids.split(' ').forEach(id=>{const l=byId[id];if(l)l.not=[...new Set((l.not||[]).concat(cc))]});
const onlyIn=(ids,cc)=>not(ids,ALL.filter(x=>!cc.includes(x)));
/* istituti che esistono solo in Italia (o solo dove indicato) */
onlyIn('irap imu sorteggiocsm tfr isee ergostativo mandati',['IT']);
onlyIn('abolprov consregion',['IT','ES']);
onlyIn('tredicesima',['IT','ES','PT','GR','AT','CH']);
/* Unione europea, mare, alleanze */
onlyIn('euro esercitoeu fondoeuropei depuratori',EU);
onlyIn('mareNostrum',['IT','ES','GR','FR','PT','DE']);
onlyIn('ong',['IT','ES','GR']);
not('spiagge pesca mareplastica eolico grandinavi salvaisole porti portaerei',['CH','AT']);
not('carburantiaz',['CH','AT','BE','NL','PL']);
not('basi',['CH','AT','IE','JP']);
not('sfiducia',['CH','US','DE','ES','BE','PL']);
/* in Svizzera queste norme ci sono già, oppure riguardano istituzioni che non ha */
not('servmil unioni adozioni consenso omofobia transiz finevita minimum carbon ivaridotta votoposta quorum senato autostrade industriadif',['CH']);
/* stesso contenuto, nome comprensibile fuori dall’Italia */
const abroad=(id,n,d)=>{const l=byId[id];if(!l)return;l.n=l.n||{};ALL.forEach(c=>{if(c!=='IT'&&!l.n[c])l.n[c]=n});
 if(d){const it=l.d;Object.defineProperty(l,'d',{configurable:true,enumerable:true,get(){let c='IT';try{c=CID()}catch(e){}return c!=='IT'&&ALL.includes(c)?d:it},set(v){Object.defineProperty(l,'d',{value:v,writable:true,configurable:true,enumerable:true})}})}};
abroad('ires','Imposta ridotta per le imprese che reinvestono gli utili');
abroad('taxi','Riforma dei taxi e del noleggio con conducente');
abroad('madeinit','Marchio e tutela dei prodotti nazionali');
abroad('cinemait','Quote e sostegno al cinema e alle serie nazionali');
abroad('bollo','Abolizione della tassa annuale sull’auto');
abroad('partiteiva','Imposta ridotta per i lavoratori autonomi');
abroad('lavsud','Contributi ridotti per chi assume nelle regioni deboli');
abroad('ddlviolenza','Tutela rafforzata per chi subisce violenza domestica');
abroad('mafia','Norme più dure contro il crimine organizzato','Più fondi per le procure, carcere più severo per i capi e controlli sulle imprese che partecipano agli appalti.');
abroad('rottam','Debiti fiscali a rate senza sanzioni');
abroad('cedolare','Tassa piatta sugli affitti commerciali');
abroad('ticket','Abolizione della quota a carico del paziente');
abroad('caporalato','Lotta allo sfruttamento dei braccianti');
abroad('statutocontribuente','Più garanzie per chi paga le tasse');
const pn=byId.previdenza;if(pn){pn.n=pn.n||{};pn.n.CH='Pilastro 3a con versamento automatico'}
/* Svizzera: la seconda camera esiste, il gioco però conta solo il Consiglio nazionale */
if(typeof senText==='function'){const _s=senText;senText=function(v){return v==='none'&&CID()==='CH'?'Consiglio degli Stati, 46 seggi: esiste, ma il gioco conta solo i voti del Consiglio nazionale':_s.apply(this,arguments)}}
})();
