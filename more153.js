/* ===== v160: scenari di Norvegia, Repubblica Ceca e Romania — premier senza tessera, ingresso in NATO e UE, referendum europeo del 1994 ===== */
(function(){
/* nel 1998 e nel 1996 il capo del governo non aveva una tessera */
const PM0={PT1976:{n:'José Pinheiro de Azeredo',p:'PP',sk:3},IT1992:{n:'Giulio Andreani',p:'UCD',sk:4,t:'own'},CZ1998:{n:'Josef Tichovský',p:'CKD',sk:4},RO1996:{n:'Nicolae Văcărescu',p:'RPS',sk:3},ES1982:{n:'Leopoldo Calvente',p:'UD',sk:3,t:'own'}};
const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);try{const x=S&&PM0[S.cid];if(x&&S.gov&&S.gov.pm===x.p&&!S.gov.pmn&&S.gov.pm!==S.me)S.gov.pmn={n:x.n,t:x.t||'ind',p:x.p,sk:x.sk,since:S.t}}catch(e){console.log('153',e.message)}return r};
/* quando il Paese è entrato davvero: t = trimestri da inizio 2026 */
const IN={BE:[['nato',-307,'4 aprile 1949','A Washington dodici Paesi firmano un patto di difesa comune. Il Belgio, invaso due volte in ventisei anni mentre era neutrale, ha smesso di credere alla neutralità.'],['eu',-272,'1° gennaio 1958','Nasce la Comunità economica europea. Serve una sede provvisoria e, in ordine alfabetico, il primo Paese è il Belgio: a Bruxelles si affittano uffici per qualche mese. Sono ancora lì.']],
 AT:[['eu',-124,'1° gennaio 1995','L’Austria entra nell’Unione europea con Svezia e Finlandia. Nel trattato ha fatto proteggere ventitré parole della sua cucina, patate e marmellata comprese. La neutralità resta, più o meno dov’era.']],
 CA:[['nato',-307,'4 aprile 1949','Il Canada firma a Washington il patto atlantico, che ha contribuito a inventare. Per la prima volta in tempo di pace si impegna a mandare soldati oltre oceano.']],
 UK:[['nato',-307,'4 aprile 1949','A Washington dodici Paesi firmano un patto: chi attacca uno attacca tutti. La banda, per distrazione, suona «It Ain’t Necessarily So». Da oggi la difesa costa di più, e le basi americane non sono più provvisorie.'],['eu',-212,'1° gennaio 1973','Il Regno Unito entra nella Comunità europea con Irlanda e Danimarca, dopo due veti francesi. Il burro della Nuova Zelanda diventa una questione diplomatica.']],
 DE:[['nato',-283,'9 maggio 1955','Dieci anni e un giorno dopo la resa, la bandiera tedesca sale al quartier generale dell’alleanza. A Mosca, la settimana dopo, firmano il Patto di Varsavia.'],['eu',-272,'1° gennaio 1958','Nasce la Comunità economica europea: sei Paesi, dogane in calo e una politica agricola tutta da inventare. La firma era di marzo, a Roma, su fogli in parte ancora bianchi.']],
 GR:[['eu',-180,'1° gennaio 1981','La Grecia è il decimo Paese della Comunità europea. La domanda era del 1959, congelata durante la dittatura. Arrivano i fondi per l’agricoltura; metà dell’opposizione sventola ancora cartelli contro l’ingresso.']],
 PT:[['eu',-160,'1° gennaio 1986','Portogallo e Spagna entrano insieme nella Comunità europea. La firma è di giugno, nel chiostro dei Jerónimos, con vista sul fiume da cui si partiva per le colonie. Arrivano i fondi per strade e scuole.']],
 ES:[['eu',-160,'1° gennaio 1986','Spagna e Portogallo entrano insieme nella Comunità europea, trent’anni dopo la prima domanda. Arrivano i fondi per strade e campagne, e la concorrenza delle fabbriche del Nord.']],
 CZ:[['nato',-107,'12 marzo 1999','La bandiera ceca sale davanti al quartier generale di Bruxelles, dieci anni dopo la caduta del Muro. Il Paese ha un ombrello militare, e deve spendere di più per la difesa.'],['eu',-87,'1° maggio 2004','Dieci Paesi entrano insieme nell’Unione europea. Si aprono il mercato unico e i fondi per strade e ferrovie. Da oggi però ci sono direttive da recepire e regole sul deficit.']],
 RO:[['nato',-88,'29 marzo 2004','La Romania entra nella NATO con altri sei Paesi dell’Est. Il Mar Nero diventa un confine dell’alleanza.'],['eu',-76,'1° gennaio 2007','La Romania entra nell’Unione europea. Arrivano i fondi e milioni di persone possono lavorare all’estero. Bruxelles continuerà a controllare giustizia e corruzione.']]};
const dem=()=>!S.regime||S.regime==='dem';
function entra(){const L=IN[CID()];if(!L||!CO().scen||!window.JOIN92)return;S.in153=S.in153||{};
 L.forEach(([k,t,d,tx])=>{if(S.t<t||S.in153[k]||(S.t00||CO().t0||S.elecT)>t&&S.t===t)return;if(window.intlIn(k)){S.in153[k]=1;return}
  const n=k==='eu'?'Unione europea':'NATO';if(!dem()||(typeof authLevel==='function'&&authLevel()>=50)){S.in153[k]=2;logm('Porte chiuse: '+n+' rifiuta un Paese che non è più una democrazia.');openModal({kind:'msg',kick:d,t:'Porte chiuse',tx:'Gli altri Paesi della regione entrano. Il nostro no: per l’ingresso nella '+(k==='eu'?'UE':'NATO')+' servono elezioni libere, giudici indipendenti e una stampa libera.'});return}
  if(k==='eu'&&E().def>7){if(S.t%4===0||!S.in153.rin){S.in153.rin=1;logm('Ingresso nell’Unione europea rinviato: conti pubblici fuori controllo.')}return}
  S.in153[k]=1;JOIN92(k);openModal({kind:'msg',kick:d,t:k==='eu'?'Benvenuti nell’Unione europea':'Dentro la NATO',tx})})}
/* Norvegia, 28 novembre 1994: 52,2% di No */
const F={si:'la campagna del Sì',no:'la campagna del No',zit:'nessuna delle due campagne'};
GEV.push({id:'eu94',cat:'est',cond:()=>false,t:'Entrare in Europa?',tx:()=>'Svezia e Finlandia hanno appena detto Sì. Qui il Paese è spaccato: le città e le imprese guardano a Bruxelles, i pescatori e i contadini temono di perdere mari e sussidi. Tra poche settimane decidono i cittadini. Da che parte sta il tuo partito?',
 ch:[['Con il Sì',()=>vota('si')],['Con il No',()=>vota('no')],['Libertà di coscienza',()=>vota('zit')]]});
function vota(c){const sh=computeShares().nat,own=sh[S.me]||0,w=own*(.10+(S.gov&&S.gov.pm===S.me?.06:0));let y=.478+gauss()*.012+(approval()-45)*.0012;
 y+=c==='si'?w:c==='no'?-w:0;y=clamp(y,.38,.6);const ok=y>.5;S.eu94={c,y,ok};
 if(c==='si')satG({imp:3,cet:3,rur:-4,agr:-4});else if(c==='no')satG({rur:4,agr:4,imp:-2,cet:-1});else S.unity=clamp(S.unity-3,0,100);
 const win=(c==='si')===ok&&c!=='zit';if(c!=='zit'){ch(S.me,win?.18:-.12);S.unity=clamp(S.unity+(win?3:-2),0,100)}
 if(ok&&window.JOIN92)JOIN92('eu');logm('Referendum sull’Europa: Sì '+pct(y)+', No '+pct(1-y)+'.');newsAdd('event',{t:ok?'La Norvegia dice Sì all’Europa':'La Norvegia dice No all’Europa',c:'Sì '+pct(y)+', No '+pct(1-y)},2.4);
 return 'Hai scelto '+F[c]+'. Sì '+pct(y)+', No '+pct(1-y)+': '+(ok?'il Paese entra nell’Unione europea. Arrivano il mercato unico e le direttive da recepire.':'il Paese resta fuori. Il mercato unico si raggiunge lo stesso con un accordo, ma le regole si accettano senza poterle votare.')}
/* Romania 1997: prezzi liberi e fabbriche di Stato. Nella realtà quell'anno il PIL scese del 6% e i prezzi salirono del 155% */
GEV.push({id:'urto97',cat:'eco',cond:()=>false,t:'La terapia d’urto',tx:()=>'Luce, pane e benzina costano meno di quanto valgono: paga lo Stato, stampando moneta. Le riserve finiscono in primavera. Il Fondo monetario presta soldi solo se i prezzi tornano liberi e le fabbriche in perdita chiudono. Una recessione arriverà comunque: puoi scegliere quale.',
 ch:[['Liberiamo tutto adesso',()=>urto(1)],['Un pezzo alla volta',()=>urto(0)]]});
function urto(k){const e=E();S.urto97=k?'subito':'piano';if(k){e.shockI+=34;e.dem-=5.5;M().gpot+=1.3;M().prem-=30;satG({imp:4,cet:1,dip:-6,lav:-8,pen:-8,pre:-6});ch(S.gov.pm,-.12);logm('Prezzi liberi e fabbriche chiuse: comincia la terapia d’urto.');econDerived();return 'In pochi mesi i prezzi raddoppiano e i minatori scendono in piazza. Ma i conti tornano veri, e tra due anni il Paese potrà crescere di più.'}
 e.shockI+=12;e.dem-=3.5;M().prem+=90;M().cost+=.8;M().gpot-=.3;satG({imp:-4,cet:-2,dip:2,lav:1,pen:1});logm('Riforme a piccoli passi: i prestiti esteri costano di più.');econDerived();return 'La piazza resta calma e lo Stato continua a pagare. I creditori non si fidano, i prestiti costano di più e la crescita vera non parte.'}
function r97(){if(S.cid!=='RO1996'||S.t<-116||S.urto97||!S.gov||S.screen==='campaign'||S.over)return;if(S.gov.pm===S.me){S.urto97='?';if(S.modal)S.queue.push({kind:'evq',id:'urto97',ek:'g'});else openEvent(evById('urto97'),'g')}
 else{const k=(S.P[S.gov.pm].pos||[0])[0]>0?1:0,tx=urto(k);openModal({kind:'msg',kick:'Economia',t:k?'Terapia d’urto':'Riforme a piccoli passi',tx:'Lo ha deciso il governo di '+pn(S.gov.pm)+'. '+tx})}}
function ref(){if(S.cid!=='NO1993'||S.t<-125||S.eu94||!S.gov||S.screen==='campaign'||S.over)return;S.eu94={c:'',y:0};if(S.modal)S.queue.push({kind:'evq',id:'eu94',ek:'x'});else openEvent(evById('eu94'),'x')}
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{if(S&&!S.over&&S.gov){entra();ref();r97()}}catch(e){console.log('153',e.message)}return r};
window.SC153={urto,r97,vota,entra,ref,IN};
if(typeof GUIDE131!=='undefined')GUIDE131.push(()=>S&&S.cid==='NO1993'?[['Il referendum sull’Europa','Alla fine del 1994 i cittadini scelgono se entrare nell’Unione europea. Si parte da un leggero vantaggio del No. Contano il gradimento del governo e la parte che scegli: più voti ha il tuo partito, più sposta. Città e imprese vogliono il Sì, campagne e costa il No.']]:S&&IN[CID()]&&CO().scen?[...(S.cid==='RO1996'?[['La crisi del 1997','Nei primi mesi dopo il voto il governo deve decidere sui prezzi. Tutto subito: inflazione altissima, recessione più dura, ma crescita più forte dopo. Un pezzo alla volta: meno proteste, più debito e crescita debole. I tassi qui possono superare il 14%.']]:[]),['L’ingresso in Europa','Il Paese entra nella NATO e nell’Unione europea alle date vere, se resta una democrazia. Per l’Unione serve anche un deficit sotto il 7% del PIL. Dopo l’ingresso arrivano fondi, direttive e regole.']]:[]);

/* leggi di oggi che in quell'anno non avevano senso: erano già in vigore, o il problema non esisteva */
const FUORI={NO1993:'no_cavi no_vento',CZ1998:'cz_ets2 cz_eet cz_reatt cz_agenti',CZ2006:'cz_ets2 cz_eet',RO1996:'ro_progr ro_iva ro_spec ro_boschi',RO2020:'ro_iva'};
const _la=lawAvail;lawAvail=function(l){const f=l&&S&&FUORI[S.cid];if(f&&f.split(' ').includes(l.rep||l.id))return false;return _la.apply(this,arguments)};
/* imposta sul reddito dell'epoca: Cechia 2006 a quattro aliquote; Cechia 1998 e Romania 1996 stimate */
const T=(k,b)=>{const o=TAXS[k]||TAXS[k.slice(0,2)];if(o)TAXS[k]={...o,b:b.map(([t,r])=>[t==null?null:Math.round(o.med*t/500)*500,r])}};
T('DE1972',[[1,19],[2,30],[4,42],[null,53]]);T('UK1945',[[.03,15],[.15,33],[.5,50],[2,70],[null,90]]);T('UK1979',[[.2,25],[2,33],[3,50],[5,65],[null,83]]);T('ES1982',[[.6,15],[1.2,20],[2,28],[4,40],[null,60]]);
T('CZ2006',[[.55,12],[1,19],[1.5,25],[null,32]]);T('CZ1998',[[.7,15],[1.4,20],[2.1,25],[3.5,32],[null,40]]);T('RO1996',[[.7,15],[1.5,28],[3,38],[null,45]]);
/* aliquota unica romena: si può aggiungere una seconda aliquota sopra una soglia */
['RO','RO2020'].forEach(k=>T(k,[[2,10],[null,10]]));const FL=()=>S&&/^(RO|RO2020)$/.test(S.cid);
const _tb=taxBase;taxBase=function(){return S&&/^(CZ|RO|NO|DE1972|UK1979|ES1982|UK1945)\d?/.test(S.cid)&&TAXS[S.cid]||_tb.apply(this,arguments)};
const _ti=taxItems;taxItems=function(){const r=_ti.apply(this,arguments);if(FL())r.forEach(i=>{const n={r0:'Aliquota di base',t0:'Soglia oltre cui può cambiare l’aliquota',r1:'Aliquota oltre la soglia'}[i.k];if(n)i.nm=n});return r};
const _tf=taxFx;taxFx=function(v,l){const r=_tf.apply(this,arguments);if(FL()&&l.name&&v.r0===v.r1)l.name=l.name.replace(/: [^·]+ · [\d,]+%/,': '+String(v.r0).replace('.',',')+'% per tutti');return r};
window.SC153&&(SC153.FUORI=FUORI);
})();
