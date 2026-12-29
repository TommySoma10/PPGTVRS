/* ===== v156: Norvegia — dati del Paese (via mkCountry). Risultati e seggi del voto dell'8 settembre 2025, sondaggi di dicembre 2026 ===== */
ELAWS.nor={name:'Proporzionale con seggi di livellamento',desc:'Modello norvegese: 150 seggi si assegnano nelle 19 contee con il Sainte-Laguë modificato, senza soglia; altri 19 riequilibrano il risultato, ma solo tra i partiti che superano il 4% nel Paese. Chi resta sotto può vincere qualche seggio locale.',uni:0,thr:0,method:'ste',pr:'district',ds:9,lev:1};
ELAWS.se48={name:'Proporzionale D’Hondt nei collegi',desc:'La legge svedese fino al 1950: seggi divisi collegio per collegio con il D’Hondt, senza soglia. Premia chi è già grande.',uni:0,thr:0,method:'dhondt',pr:'district',ds:8};
ELAWS.se52={name:'Sainte-Laguë modificato nei collegi',desc:'La legge svedese dal 1952 al 1968: seggi divisi collegio per collegio, senza soglia nazionale; il primo seggio si paga 1,4. Aiuta i partiti medi, non i piccolissimi.',uni:0,thr:0,method:'ste',pr:'district',ds:8};
ELAWS.ro90={name:'Proporzionale senza soglia nei distretti',desc:'La legge del primo voto libero romeno, nel 1990: seggi con il quoziente nei distretti e resti divisi a livello nazionale, senza soglia. Entrarono ventisette partiti, alcuni con un solo deputato. Le minoranze nazionali hanno un seggio ciascuna.',uni:0,thr:0,method:'dhondt',pr:'national',ro:1};
ELAWS.no45={name:'Proporzionale D’Hondt nelle contee',desc:'La legge norvegese fino al 1949: seggi divisi contea per contea con il D’Hondt, senza soglia né recupero. Chi è forte ovunque prende molti più seggi che voti.',uni:0,thr:0,method:'dhondt',pr:'district',ds:7};
ELAWS.no53={name:'Sainte-Laguë modificato nelle contee',desc:'La legge norvegese dal 1953 al 1985: seggi divisi contea per contea, senza soglia, con un metodo che aiuta i partiti medi. Nessun seggio di livellamento.',uni:0,thr:0,method:'ste',pr:'district',ds:7};
ELAWS.nor93={...ELAWS.nor,name:'Proporzionale con otto seggi di livellamento',desc:'Modello norvegese degli anni Novanta: 157 seggi nelle contee con il Sainte-Laguë modificato, senza soglia, e solo otto di livellamento per chi supera il 4%.',levn:8};
mkCountry('NO',{
 core:{name:'Norvegia',short:'Storting',chamber:'Storting',seats:169,gdp:5400,instab:1.05,rating:0,elaw:'nor',thr:.04,term:4,elecT:14,pmTitle:'Primo Ministro',cur:'kr',euro:false,
  sys:'Proporzionale in 19 contee, con 19 seggi di livellamento per chi supera il 4%.',
  econ:{gpot:1.5,ustar:4.1,g:1.4,u:4.5,i:3.4,debt:43,avgR:2.6,pol:4.5,base:3.9,basePrem:-25},
  spend:{san:7.2,ist:4.7,pen:8.3,wel:10.2,inf:4.5,dif:3.0,alt:10.5},tax:{tl:19.2,ti:3.2,iva:7.3,pat:.7,tal:19.9}},
 regions:[
  {id:'OSL',name:'Oslo',seats:20,ks:1,mix:{gio:1.5,cet:1.3,stu:1.4,imp:1.2,rur:.1},b:{NRO:0.34,NMG:0.65,NSV:0.62,NVE:0.36,NHO:-0.23,NFP:-0.68,NSP:-1.68,NKF:-1.05,NAP:-0.14}},
  {id:'AKE',name:'Akershus, Østfold e Buskerud',seats:37,ks:3,mix:{cet:1.2,imp:1.1},b:{NHO:0.04,NVE:-0.06,NSP:0.12,NKF:-0.4,NFP:0.16,NRO:-0.04,NSV:-0.14,NAP:0.07,NMG:-0.14}},
  {id:'INN',name:'Innlandet',seats:13,ks:2,mix:{rur:1.4,pen:1.2,agr:1.4},b:{NAP:0.25,NSP:0.99,NHO:-0.86,NKF:-1.02,NVE:-0.96,NMG:-0.7,NFP:-0.47,NSV:-0.25,NRO:-0.03}},
  {id:'VTE',name:'Vestfold e Telemark',seats:13,ks:2,mix:{pen:1.1,lav:1.1},b:{NFP:0.32,NAP:0.15,NSV:-0.29,NSP:0.3,NHO:0.01,NMG:-0.3,NKF:0.09,NVE:-0.37,NRO:0.18}},
  {id:'AGD',name:'Agder',seats:10,ks:2,mix:{imp:1.1,pen:1.05},b:{NKF:1.18,NFP:0.52,NAP:-0.04,NRO:-0.02,NSV:-0.34,NMG:-0.55,NVE:-0.44,NSP:0.43,NHO:0}},
  {id:'ROG',name:'Rogaland',seats:14,ks:1,mix:{imp:1.2,lav:1.1},b:{NFP:0.69,NKF:1.02,NHO:0.26,NAP:-0.01,NSV:-0.4,NMG:-0.75,NVE:-0.47,NSP:0.65,NRO:0.3}},
  {id:'VES',name:'Vestland',seats:20,ks:2,mix:{stu:1.1,imp:1.1},b:{NKF:0.04,NSV:0.01,NSP:0.59,NHO:0,NAP:0.08,NFP:-0.02,NVE:-0.36,NRO:0.08,NMG:-0.16}},
  {id:'TRO',name:'Møre og Romsdal e Trøndelag',seats:23,ks:3,mix:{rur:1.2,stu:1.1,agr:1.3},b:{NAP:0.18,NSP:0.91,NHO:-0.33,NFP:0.03,NMG:-0.25,NVE:-0.39,NKF:-0.1,NSV:-0.01,NRO:0.13}},
  {id:'NRD',name:'Nord: Nordland, Troms e Finnmark',seats:19,ks:3,mix:{rur:1.4,pen:1.1,dip:1.2},b:{NAP:0.16,NSP:0.73,NFP:-0.01,NRO:0.53,NHO:-0.52,NVE:-0.9,NMG:-0.55,NKF:-0.65,NSV:0.15}}],
 parties:[
  {id:'NAP',name:'Partito Laburista di Norvegia',leader:'Jonas Gravdal Støvre',fam:'Socialdemocrazia',color:'#d3222a',pos:[-4,-3,-2],ch:4,tgt:21.9,seats:53},
  {id:'NFP',name:'Avanti Norvegia',leader:'Sylvi Lystad',fam:'Destra liberista e populista',color:'#1b3f7a',pos:[7,6,5],ch:6,tgt:32.6,seats:47},
  {id:'NHO',name:'Destra Moderata',leader:'Ine Sørlie-Eriksen',fam:'Conservatori liberali',color:'#3a8fd6',pos:[6,1,-4],ch:4.5,tgt:13.9,seats:24},
  {id:'NRO',name:'Fronte Rosso',leader:'Marie Snevik',fam:'Sinistra radicale',color:'#8f1226',pos:[-9,-5,5],ch:5,tgt:6.9,seats:9},
  {id:'NSV',name:'Socialisti di Sinistra',leader:'Kirsti Bergseth',fam:'Sinistra ecologista',color:'#c2408f',pos:[-7,-7,2],ch:4,tgt:6,seats:9},
  {id:'NSP',name:'Unione Agraria di Centro',leader:'Trygve Slagsbrekk',fam:'Centro agrario euroscettico',color:'#2e8b3d',pos:[-2,2,7],ch:4.5,tgt:5.4,seats:9},
  {id:'NMG',name:'Alleanza Verde Norvegese',leader:'Arild Hermansrud',fam:'Verdi',color:'#7cb83a',pos:[-4,-8,-6],ch:3.5,tgt:4.7,seats:8},
  {id:'NKF',name:'Unione Cristiana Popolare',leader:'Dag-Inge Ulvestad',fam:'Cristiano-democratici',color:'#e3b41c',pos:[1,6,2],ch:4,tgt:4,seats:7},
  {id:'NVE',name:'Liberali Norvegesi',leader:'Guri Melbø',fam:'Liberali europeisti',color:'#0e8f86',pos:[4,-6,-7],ch:3.5,tgt:2.3,seats:3},
  {id:'ALT',name:'Altre liste',leader:'—',fam:'Liste minori',color:'#9aa3ad',pos:[0,0,0],ch:3,tgt:2.3,seats:0,np:true,noseat:true}],
 regColor:{OSL:'NHO',AKE:'NHO',INN:'NAP',VTE:'NFP',AGD:'NFP',ROG:'NFP',VES:'NHO',TRO:'NAP',NRD:'NAP'},rcal:[{t:6,r:['OSL','AKE','INN','VTE','AGD','ROG','VES','TRO','NRD']}],rcyc:16,
 gov:{pm:'NAP',cab:[],sup:['NSP','NSV','NRO','NMG'],sat:38},veto:{NFP:['NSV','NRO','NMG','NAP'],NRO:['NFP','NHO','NVE','NKF'],NSV:['NFP','NHO'],NMG:['NFP']},
 t:{rel:{'NAP-NSP':25,'NAP-NSV':35,'NAP-NRO':12,'NAP-NMG':15,'NAP-NHO':0,'NAP-NFP':-40,'NAP-NKF':0,'NHO-NFP':30,'NHO-NVE':45,'NHO-NKF':40,'NFP-NKF':15,'NFP-NVE':-10,'NVE-NKF':35,'NVE-NMG':25,'NSV-NRO':35,'NSV-NMG':35,'NSV-NSP':10,'NSP-NRO':10,'NSP-NMG':-25,'NSP-NKF':15,'NMG-NRO':15},
  map:{NRD:[2,0],TRO:[1,1],VES:[0,2],INN:[1,2],ROG:[0,3],VTE:[1,3],AKE:[2,2],OSL:[2,3],AGD:[1,4]},cities:[['Oslo','OSL'],['Bergen','VES'],['Trondheim','TRO'],['Stavanger','ROG'],['Tromsø','NRD'],['Kristiansand','AGD'],['Drammen','AKE'],['Hamar','INN'],['Skien','VTE']],lagg:['NRD'],
  names:[['Astrid','Bjørn','Eirik','Gunnhild','Ingvild','Kåre','Liv','Olav','Ragnhild','Torbjørn','Silje','Håkon','Marte','Sindre','Turid'],['Aasgaard','Berntsen','Dalhaug','Eikeland','Fjellstad','Granlund','Haugland','Kvamme','Lunde','Myklebust','Ramstad','Skogheim','Solheim','Tveit','Vestby']],
  papers:[['Dagens Norge',0],['Morgenbladet Nord',5],['Klassebladet',-5],['Næringsavisen',2,1]],poll:['Norsk Måling','Fjord Analyse','Statistikk Oslo','Nordlys Data'],
  union:'la confederazione dei sindacati',indus:'la confederazione delle imprese',fp:{us:62,cn:35,ru:15},turn:.79,ep:0,
  tax:{nm:'Imposta sul reddito',nt:200000,b:[[306000,31],[697000,34],[942000,43],[null,47]],med:610000,sh:10},prison:{cap:3600,occ:.95,c:120000},defb:.6,ccn:{a:'La',n:'Corte suprema'},ccp:.6,ret:67,topr:47,
  unit:['Contea','contee'],cdef:{head:'parl',premier:'parl',sen:'none',constr:false,age16:false,refProp:false,quorum:false},
  cproc:'La proposta si presenta prima delle elezioni; il nuovo Storting decide con i due terzi.',size:[150,185],
  salmin:{n:200,d:220,min:180,max:260,step:5,u:'kr l’ora'},k:.067,pAvg:24500,medNet:38500,cons:42000,pop:5.6},
 ld:{NAP:LDK(66,'dial',['navig','tecn','fedele'],['lav','eur','ist'],'OSL','Premier dal 2021, uomo di mediazione, governa da solo contando i voti a uno a uno.'),
  NFP:LDK(49,'aggr',['orat','duro','social'],['eco','sic','sov'],'VES','Guida il primo partito nei sondaggi: meno tasse, meno immigrazione, più petrolio.'),
  NHO:LDK(50,'dial',['tecn','med','navig'],['eco','eur','sic'],'OSL','Ex ministra degli Esteri e della Difesa, deve risollevare un partito in calo.'),
  NRO:LDK(41,'pop',['orat','stak','social'],['soc','lav','sov'],'OSL','Economista, chiede dentista gratuito e tetto agli affitti.'),
  NSV:LDK(45,'dial',['stak','fedele','orat'],['soc','amb','dir'],'ROG','Viene dal sindacato e difende asili e scuola pubblica.'),
  NSP:LDK(48,'pop',['terr','orat','gaff'],['rur','sov','fam'],'INN','Agricoltore ed ex ministro delle Finanze, ha lasciato il governo sulle regole europee dell’energia.'),
  NMG:LDK(52,'dial',['med','tecn','fedele'],['amb','eur','dir'],'OSL','Ex assessore, vuole una data per l’addio al petrolio.'),
  NKF:LDK(45,'dial',['med','orat','fedele'],['fam','soc','rur'],'VES','Ex ministro della Cooperazione, punta sulle famiglie.'),
  NVE:LDK(45,'dial',['tecn','orat','debole'],['eur','amb','lib'],'VES','Ex ministra dell’Istruzione, vuole entrare nell’Unione europea.')}});
Object.assign(GOVT,{NO:'presidente di contea'});

