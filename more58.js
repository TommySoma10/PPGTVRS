/* ---- fabbrica di Paesi (modello: Germania) ---- */
function mkCountry(id,o,tpl){
 cloneTables(id,tpl||'DE');
 Object.assign(C[id],o.core);C[id].regions=o.regions;C[id].parties=o.parties;C[id].veto=o.veto||{};
 delete C[id].landGov;C[id].regColor=o.regColor;C[id].rcal=o.rcal;C[id].rcyc=o.rcyc||20;C[id].gov=o.gov;
 const T=o.t;
 REL0[id]=T.rel;MAPS[id]=T.map;CITIES[id]=T.cities;LAGG[id]=T.lagg||[];NAMES[id]=T.names;NAMEPOOL[id]=T.names;PAPERS[id]=T.papers;PNAMES[id]=T.poll;
 UNION[id]=T.union;INDUS[id]=T.indus;FPBASE[id]=T.fp;TURN[id]=T.turn;EPSEATS[id]=T.ep;TAXS[id]=T.tax;PRISON[id]=T.prison;DEFB[id]=T.defb;
 CCN[id]=T.ccn;CCP[id]=T.ccp;RET_AGE[id]=T.ret;TOPR[id]=T.topr;UNIT[id]=T.unit;CONST_DEF[id]=T.cdef;CPROC_TXT[id]=T.cproc;SIZE_RULE[id]=T.size;ELOPT[id]=T.elopt||['pr3','pr5','misto','fptp'];
 if(PAR.salmin)PAR.salmin[id]=T.salmin;
 {const k=T.k,c=CALD[id];if(c){['coh','pens','poorHH','hh'].forEach(x=>{if(c[x]!=null)c[x]=+(c[x]*k).toFixed(k<.03?6:3)});c.pAvg=T.pAvg;c.medNet=T.medNet;c.cons=T.cons}
  const d=CAL2[id];if(d){d.pop=T.pop;['nu','fs','ap','vac','ele'].forEach(x=>{if(d[x]!=null)d[x]=+(d[x]*k).toFixed(k<.03?6:2)})}}
 LD[id]=o.ld;BASEC.push(id)}
const LDK=(a,s,t,v,h,b)=>({age:a,sty:s,tr:t,val:v,home:h,bio:b});

/* ===== Svezia ===== */
mkCountry('SE',{
 core:{name:'Svezia',short:'Riksdag',chamber:'Riksdag',seats:349,gdp:6000,instab:1.15,rating:0,elaw:'pr3',thr:.04,term:4,elecT:10,pmTitle:'Primo Ministro',cur:'kr',euro:false,
  sys:'Proporzionale con soglia nazionale del 4%. Il Primo Ministro governa spesso con maggioranze di minoranza sostenute da partiti esterni al governo.',
  econ:{gpot:1.8,ustar:6.5,g:1.0,u:8.2,i:2.8,debt:33,avgR:2.2,pol:2,base:2.7,basePrem:0},
  spend:{san:7.5,ist:6.5,pen:7.5,wel:10,inf:3.3,dif:2.1,alt:14.5},tax:{tl:27,ti:2.5,iva:9.5,pat:.7,tal:8}},
 regions:[
  {id:'ST',name:'Stoccolma',seats:55,mix:{gio:1.4,cet:1.3,imp:1.2,rur:.1},b:{M:.3,L:.2,S:-.2,SD:-.15}},
  {id:'UP',name:'Svealand e Uppsala',seats:60,mix:{lav:1.1},b:{S:.05}},
  {id:'VG',name:'Götaland occidentale',seats:60,mix:{imp:1.1},b:{M:.1,S:.05}},
  {id:'SK',name:'Scania e sud',seats:56,mix:{rur:1.1,pen:1.1},b:{SD:.35,M:.05,MP:-.1}},
  {id:'OS',name:'Götaland orientale e Småland',seats:55,mix:{rur:1.2,pen:1.1},b:{SD:.15,KD:.2,C:.1,V:-.15}},
  {id:'NO',name:'Norrland',seats:63,mix:{rur:1.5,pen:1.2},b:{S:.35,C:.2,V:.2,SD:-.15,M:-.3,MP:-.1}}],
 parties:[
  {id:'S',name:'Förbundet för Arbete och Rättvisa',leader:'Karin Lindqvist',fam:'Socialdemocrazia',color:'#d62d2d',pos:[-4,-3,-3],ch:3.5,tgt:30.3,seats:107},
  {id:'SD',name:'Nationella Demokraterna',leader:'Johan Ekström',fam:'Destra radicale',color:'#e0c12b',pos:[0,7,8],ch:5,tgt:20.5,seats:73},
  {id:'M',name:'Konservativa Unionen',leader:'Anders Holm',fam:'Centrodestra liberal-conservatore',color:'#2e7fd1',pos:[6,3,0],ch:4,tgt:19.1,seats:68},
  {id:'V',name:'Vänsterfronten',leader:'Elin Nyström',fam:'Sinistra radicale',color:'#a31c3c',pos:[-8,-6,-3],ch:5,tgt:6.8,seats:24},
  {id:'C',name:'Landsbygdscentern',leader:'Oskar Berglund',fam:'Centro agrario-liberale',color:'#3ca046',pos:[2,-4,-2],ch:4.5,tgt:6.7,seats:24},
  {id:'KD',name:'Kristna Samlingen',leader:'Maria Sandberg',fam:'Cristiano-democratici',color:'#2a4f9c',pos:[3,5,1],ch:4,tgt:5.3,seats:19},
  {id:'MP',name:'Gröna Horisonten',leader:'Sara Lundgren',fam:'Verdi',color:'#6bbf3a',pos:[-4,-8,-6],ch:5,tgt:5.1,seats:18},
  {id:'L',name:'Frisinnade Alternativet',leader:'Erik Wahlström',fam:'Liberali',color:'#4aa8d8',pos:[6,-5,-4],ch:4,tgt:4.6,seats:16},
  {id:'ALT',name:'Altre liste',leader:'—',fam:'Liste minori',color:'#9aa3ad',pos:[0,0,0],ch:3,tgt:1.6,seats:0,np:true,noseat:true}],
 regColor:{ST:'M',UP:'S',VG:'M',SK:'M',OS:'M',NO:'S'},rcal:[{t:10,r:['ST','UP','VG','SK','OS','NO']}],rcyc:16,
 gov:{pm:'M',cab:['KD','L'],sup:['SD'],sat:40},veto:{S:['SD'],V:['SD','M'],MP:['SD'],C:['SD']},
 t:{rel:{'S-V':25,'S-MP':30,'S-C':20,'S-M':-35,'S-SD':-85,'M-KD':50,'M-L':35,'M-SD':15,'M-C':20,'KD-SD':20,'L-SD':-50,'C-SD':-60,'C-L':40,'MP-V':20,'C-MP':25,'L-S':0},
  map:{NO:[1,0],UP:[1,1],ST:[2,1],VG:[0,2],OS:[1,2],SK:[1,3]},
  cities:[['Stoccolma','ST'],['Göteborg','VG'],['Malmö','SK'],['Uppsala','UP'],['Linköping','OS'],['Umeå','NO']],lagg:['NO'],
  names:[['Erik','Anna','Lars','Karin','Johan','Eva','Anders','Maria','Per','Sara','Mats','Elin','Oskar','Ingrid','Nils'],['Andersson','Johansson','Karlsson','Nilsson','Eriksson','Larsson','Olsson','Persson','Svensson','Gustafsson','Pettersson','Lindqvist','Holm','Berg','Lund']],
  papers:[['Nordisk Dagblad',0],['Svenska Kuriren',5],['Folkets Röst',-5],['Näringslivsbladet',2,1]],poll:['Institutet Norr','Opinionsbyrån','Mätpunkt','Väljarforum'],
  union:'la confederazione dei sindacati',indus:'la confederazione delle imprese',fp:{us:60,cn:42,ru:10},turn:.84,ep:21,
  tax:{nm:'Imposta sul reddito',nt:20000,b:[[598500,32],[null,52]],med:400000,sh:10},prison:{cap:8500,occ:.95,c:900000},defb:2.0,ccn:{a:'Il',n:'Consiglio sulla legislazione'},ccp:.3,ret:66,topr:52,
  unit:['Area','aree'],cdef:{head:'parl',premier:'parl',sen:'none',constr:false,age16:false,refProp:false,quorum:true},
  cproc:'Servono due votazioni identiche del Riksdag con elezioni nel mezzo. Nel gioco: due terzi del Riksdag.',size:[300,400],
  salmin:{n:130,d:145,min:135,max:180,step:2.5,u:'kr l’ora'},k:.125,pAvg:17000,medNet:26000,cons:30000,pop:10.5},
 ld:{S:LDK(55,'dial',['med','fedele','debole'],['lav','soc','eur'],'UP','Ex ministra del Lavoro: guida con prudenza un partito che ha governato per decenni.'),
  SD:LDK(46,'aggr',['duro','orat','social'],['sov','sic','fam'],'SK','Giovane leader della destra nazionalista: sa trattare e sa attaccare.'),
  M:LDK(52,'dial',['tecn','navig','med'],['eco','sic','eur'],'ST','Ex ministro delle Finanze, tecnico e pragmatico, abile nelle coalizioni.'),
  V:LDK(41,'pop',['orat','social','stak'],['soc','lav','amb'],'NO','Giovane leader della sinistra radicale, molto seguita online.'),
  C:LDK(49,'dial',['terr','med','navig'],['amb','lib','eco'],'NO','Agricoltrice diventata parlamentare, difende le aree rurali.'),
  KD:LDK(58,'dial',['fedele','med','debole'],['fam','eur','dir'],'OS','Pastora e parlamentare, voce morale della coalizione.'),
  MP:LDK(38,'pop',['stak','tv','social'],['amb','eur','dir'],'ST','Attivista del clima, popolare tra i giovani delle città.'),
  L:LDK(50,'aggr',['tv','gaff','navig'],['lib','eco','dir'],'ST','Economista liberale, spesso in bilico sull’alleanza con la destra.')}});

/* ===== Belgio ===== */
mkCountry('BE',{
 core:{name:'Belgio',short:'Camera',chamber:'Camera dei rappresentanti',seats:150,gdp:600,instab:1.5,rating:1,elaw:'pr5',thr:.05,term:5,elecT:10,pmTitle:'Primo Ministro',cur:'€',euro:true,
  sys:'Proporzionale con soglia del 5% per circoscrizione. Fiandre, Vallonia e Bruxelles hanno sistemi politici quasi separati: i governi nascono da coalizioni lunghe e difficili.',
  econ:{gpot:1.2,ustar:6.0,g:1.0,u:5.7,i:2.8,debt:105,avgR:2.2,pol:2,base:2.7,basePrem:15},
  spend:{san:8.3,ist:6.0,pen:12,wel:9.5,inf:2.4,dif:1.3,alt:16.5},tax:{tl:29,ti:3.5,iva:11,pat:1.2,tal:10}},
 regions:[
  {id:'FL',name:'Fiandre',seats:87,mix:{imp:1.15,rur:1.1,pen:1.05},b:{NVA:.3,VB:.2,PS:-1,MR:-1,EN:-1,ECO:-1}},
  {id:'WA',name:'Vallonia',seats:48,mix:{lav:1.15,pre:1.2},b:{PS:.3,MR:.1,EN:.15,NVA:-1,VB:-1,CDV:-1,VLD:-1,VRU:-1,GRN:-1}},
  {id:'BR',name:'Bruxelles',seats:15,mix:{gio:1.4,cet:1.3,pre:1.2,rur:.1},b:{PS:.2,MR:.15,EN:.05,ECO:.1,PVDA:.15}}],
 parties:[
  {id:'NVA',name:'Alleanza Fiamminga',leader:'Pieter Maes',fam:'Nazionalismo fiammingo',color:'#f0b324',pos:[5,4,5],ch:4,tgt:16.7,seats:24,only:['FL','BR']},
  {id:'VB',name:'Interesse Fiammingo',leader:'Jan Verhoeven',fam:'Destra radicale',color:'#3a3a3a',pos:[1,8,8],ch:5,tgt:13.8,seats:20,only:['FL','BR']},
  {id:'CDV',name:'Cristiani Fiamminghi',leader:'Liesbeth Claes',fam:'Cristiano-democratici',color:'#d97a1f',pos:[2,3,0],ch:3.5,tgt:4.5,seats:11,only:['FL','BR']},
  {id:'VLD',name:'Liberali Fiamminghi',leader:'Tom De Smet',fam:'Liberali',color:'#2f6db5',pos:[8,-3,-3],ch:3.5,tgt:3.4,seats:7,only:['FL','BR']},
  {id:'VRU',name:'Avanti Insieme',leader:'Sarah Peeters',fam:'Socialdemocrazia',color:'#e0332b',pos:[-5,-3,-3],ch:3.5,tgt:5.5,seats:13,only:['FL','BR']},
  {id:'GRN',name:'Verdi Fiamminghi',leader:'Els Janssens',fam:'Verdi',color:'#59a52c',pos:[-3,-8,-7],ch:5,tgt:3.9,seats:6,only:['FL','BR']},
  {id:'PVDA',name:'Partito del Lavoro Belga',leader:'Rudy Mertens',fam:'Sinistra radicale',color:'#b5192b',pos:[-9,-6,-4],ch:6,tgt:8.3,seats:15},
  {id:'PS',name:'Partito Socialista Vallone',leader:'Philippe Dumont',fam:'Socialdemocrazia',color:'#c8201f',pos:[-5,-3,-2],ch:3.5,tgt:8.9,seats:16,only:['WA','BR']},
  {id:'MR',name:'Movimento Liberale Vallone',leader:'Julie Lambert',fam:'Liberali',color:'#2c6bb3',pos:[7,-1,-2],ch:4,tgt:7.3,seats:20,only:['WA','BR']},
  {id:'EN',name:'Impegno Centrista',leader:'Antoine Renard',fam:'Centro cristiano-democratico',color:'#18a999',pos:[2,0,-1],ch:4.5,tgt:5.7,seats:14,only:['WA','BR']},
  {id:'ECO',name:'Ecologisti Valloni',leader:'Camille Leroy',fam:'Verdi',color:'#6bbf3a',pos:[-4,-8,-6],ch:5,tgt:3.4,seats:3,only:['WA','BR']},
  {id:'ALT',name:'Altre liste',leader:'—',fam:'Liste minori',color:'#9aa3ad',pos:[0,0,0],ch:3,tgt:3.1,seats:1,np:true,noseat:true}],
 regColor:{FL:'NVA',WA:'MR',BR:'PS'},rcal:[{t:10,r:['FL','WA','BR']}],rcyc:20,
 gov:{pm:'NVA',cab:['EN','MR','CDV','VRU'],sup:[],sat:30},veto:{PVDA:['NVA','VB'],VB:['PS','VRU','PVDA','ECO','GRN']},
 t:{rel:{'NVA-CDV':40,'NVA-VLD':35,'NVA-VRU':-5,'NVA-MR':15,'NVA-EN':20,'NVA-PS':-30,'NVA-VB':-10,'MR-EN':45,'MR-PS':-15,'PS-VRU':35,'PS-EN':5,'PS-PVDA':-10,'PS-ECO':35,'VRU-GRN':35,'CDV-VRU':10,'CDV-EN':25,'VLD-MR':45,'GRN-ECO':50,'MR-VLD':45},
  map:{FL:[1,0],BR:[1,1],WA:[1,2]},cities:[['Bruxelles','BR'],['Anversa','FL'],['Gand','FL'],['Liegi','WA'],['Charleroi','WA'],['Lovanio','FL']],lagg:['WA'],
  names:[['Jan','Marie','Pieter','Els','Luc','Sophie','Thomas','Julie','Marc','Anne','Tom','Camille','Philippe','Sarah','Bart'],['Peeters','Janssens','Maes','Jacobs','Mertens','Willems','Claes','Goossens','Dubois','Lambert','Dumont','Martin','Leroy','Renard','Simon']],
  papers:[['De Gazet van het Land',0],['La Dernière Heure Belge',5],['Le Matin Rouge',-5],['L’Économiste Belge',2,1]],poll:['Instituut Brabant','Opinie Belga','Sondages Meuse','Datalab BE'],
  union:'la confederazione dei sindacati',indus:'la federazione delle imprese',fp:{us:58,cn:45,ru:20},turn:.88,ep:22,
  tax:{nm:'Imposta sul reddito',nt:10570,b:[[15200,25],[26830,40],[46440,45],[null,50]],med:38000,sh:10},prison:{cap:11000,occ:1.2,c:60000},defb:1.3,ccn:{a:'La',n:'Corte costituzionale'},ccp:.9,ret:66,topr:50,
  unit:['Regione','regioni'],cdef:{head:'parl',premier:'parl',sen:'none',constr:true,age16:false,refProp:false,quorum:true},
  cproc:'Articolo 195: il Parlamento dichiara che c’è motivo di rivedere la Costituzione, le Camere sono sciolte e la nuova Camera vota con i due terzi.',size:[130,180],
  salmin:{n:1955,d:2100,min:2000,max:2400,step:25,u:'€ al mese'},k:.13,pAvg:1700,medNet:2400,cons:3200,pop:11.7},
 ld:{NVA:LDK(54,'dial',['tecn','navig','duro'],['sov','eco','sic'],'FL','Sindaco di una grande città fiamminga: moderato nel tono, autonomista nella sostanza.'),
  VB:LDK(50,'aggr',['duro','orat','social'],['sov','sic','fam'],'FL','Leader della destra radicale fiamminga: molto popolare tra gli elettori giovani.'),
  CDV:LDK(48,'dial',['med','fedele','navig'],['fam','eco','eur'],'FL','Ex ministra regionale, esperta di mediazioni.'),
  VLD:LDK(45,'aggr',['tv','gaff','tecn'],['lib','eco','eur'],'FL','Ex ministro delle Finanze, liberale e polemico.'),
  VRU:LDK(43,'pop',['orat','social','med'],['soc','lav','eur'],'FL','Giovane leader socialdemocratica.'),
  GRN:LDK(41,'dial',['tecn','stak','med'],['amb','dir','eur'],'FL','Ex assessora all’ambiente di una grande città.'),
  PVDA:LDK(39,'pop',['social','orat','stak'],['soc','lav','dir'],'BR','Leader della sinistra radicale, forte nei quartieri popolari.'),
  PS:LDK(60,'dial',['fedele','med','debole'],['lav','soc','eur'],'WA','Ex premier regionale della Vallonia, veterano della sinistra.'),
  MR:LDK(47,'aggr',['tv','navig','tecn'],['lib','eco','eur'],'WA','Ex ministra europea, stratega del partito liberale.'),
  EN:LDK(51,'dial',['med','navig','fedele'],['fam','eco','eur'],'WA','Ex ministro regionale, guida il partito di centro.'),
  ECO:LDK(44,'dial',['stak','med','tecn'],['amb','dir','eur'],'BR','Ex ministra del Clima, pragmatica.')}});

/* ===== Irlanda ===== */
mkCountry('IE',{
 core:{name:'Irlanda',short:'Dáil',chamber:'Dáil',seats:174,gdp:520,instab:1.15,rating:2,elaw:'pr3',thr:0,term:5,elecT:10,pmTitle:'Primo Ministro',cur:'€',euro:true,
  sys:'Voto singolo trasferibile in circoscrizioni piccole: nel gioco è simulato come proporzionale. Le coalizioni sono frequenti e gli indipendenti pesano.',
  econ:{gpot:3.0,ustar:4.8,g:2.5,u:4.3,i:2.4,debt:43,avgR:2.0,pol:2,base:2.7,basePrem:0},
  spend:{san:6.2,ist:3.6,pen:3.5,wel:5.0,inf:2.0,dif:.3,alt:8.5},tax:{tl:17,ti:3.0,iva:7,pat:.6,tal:6}},
 regions:[
  {id:'DU',name:'Dublino',seats:45,mix:{gio:1.4,cet:1.2,rur:.1},b:{SF:.1,LAB:.15,SD:.2,GRN:.15,FG:.05,FF:-.1}},
  {id:'LE',name:'Leinster',seats:42,mix:{lav:1.05},b:{FG:.1,FF:.05}},
  {id:'MU',name:'Munster',seats:49,mix:{rur:1.3,pen:1.1,agr:1.4},b:{FF:.2,FG:.1,IND:.15,SF:-.05}},
  {id:'CN',name:'Connacht e Ulster',seats:38,mix:{rur:1.5,pen:1.2,agr:1.5},b:{FF:.2,SF:.1,IND:.25,FG:.1,GRN:-.3}}],
 parties:[
  {id:'FF',name:'Partito della Repubblica',leader:'Michael Doyle',fam:'Centrodestra repubblicano',color:'#3a8a4a',pos:[2,2,1],ch:4,tgt:21.9,seats:48},
  {id:'SF',name:'Partito Noi Stessi',leader:'Aoife Gallagher',fam:'Sinistra nazionalista',color:'#2a6b4a',pos:[-6,-3,-4],ch:5,tgt:19.0,seats:39},
  {id:'FG',name:'Famiglia degli Irlandesi',leader:'Declan Murphy',fam:'Centrodestra liberale',color:'#3b82c4',pos:[4,1,-2],ch:4,tgt:20.8,seats:38},
  {id:'LAB',name:'Partito del Lavoro Irlandese',leader:'Siobhán Walsh',fam:'Socialdemocrazia',color:'#d8222a',pos:[-5,-4,-3],ch:3.5,tgt:4.8,seats:11},
  {id:'SD',name:'Socialdemocratici Uniti',leader:'Niamh Brennan',fam:'Sinistra progressista',color:'#6c3d91',pos:[-5,-7,-5],ch:5,tgt:4.8,seats:11},
  {id:'GRN',name:'Verdi d’Irlanda',leader:'Ronan Kelly',fam:'Verdi',color:'#59a52c',pos:[-3,-8,-6],ch:5,tgt:3.0,seats:1},
  {id:'PBP',name:'Solidarietà Popolare',leader:'Eoin Byrne',fam:'Sinistra radicale',color:'#a31c3c',pos:[-9,-6,-4],ch:6,tgt:3.0,seats:3},
  {id:'AON',name:'Fronte Nazionale Cristiano',leader:'Colm Ryan',fam:'Destra conservatrice',color:'#2f3d4f',pos:[1,7,7],ch:5,tgt:1.9,seats:2},
  {id:'IND',name:'Indipendenti',leader:'—',fam:'Indipendenti',color:'#8a8f98',pos:[0,1,0],ch:4,tgt:17.5,seats:21},
  {id:'ALT',name:'Altre liste',leader:'—',fam:'Liste minori',color:'#9aa3ad',pos:[0,0,0],ch:3,tgt:7.3,seats:0,np:true,noseat:true}],
 regColor:{DU:'SF',LE:'FG',MU:'FF',CN:'FF'},rcal:[{t:10,r:['DU','LE','MU','CN']}],rcyc:20,
 gov:{pm:'FF',cab:['FG'],sup:['IND'],sat:42},veto:{SF:['FG','FF']},
 t:{rel:{'FF-FG':35,'FF-SF':-15,'FG-SF':-45,'FF-LAB':20,'FG-LAB':25,'LAB-SD':35,'SD-SF':25,'LAB-SF':10,'GRN-FF':10,'GRN-FG':20,'GRN-SD':30,'AON-FG':-40,'AON-FF':-10,'PBP-SF':20,'FF-IND':25,'FG-IND':20},
  map:{CN:[0,0],DU:[2,0],MU:[0,1],LE:[1,1]},cities:[['Dublino','DU'],['Cork','MU'],['Limerick','MU'],['Galway','CN'],['Waterford','LE'],['Kilkenny','LE']],lagg:['CN'],
  names:[['Seán','Aoife','Patrick','Siobhán','Declan','Niamh','Michael','Orla','Conor','Ciara','Brian','Máire','Eoin','Sinéad','Liam'],['Murphy','Kelly','O’Sullivan','Walsh','Smith','O’Brien','Byrne','Ryan','O’Connor','Doyle','McCarthy','Gallagher','Doherty','Brennan','Quinn']],
  papers:[['The Irish Courier',0],['The Dublin Standard',5],['The People’s Voice',-5],['Business & Markets IE',2,1]],poll:['Emerald Polling','Opinion Isle','Celtic Insight','Dublin Data'],
  union:'il congresso dei sindacati',indus:'l’associazione degli imprenditori',fp:{us:70,cn:38,ru:10},turn:.60,ep:14,
  tax:{nm:'Imposta sul reddito',nt:3500,b:[[42000,20],[null,40]],med:38000,sh:10},prison:{cap:4400,occ:1,c:80000},defb:.3,ccn:{a:'La',n:'Corte suprema'},ccp:.6,ret:66,topr:52,
  unit:['Regione','regioni'],cdef:{head:'parl',premier:'parl',sen:'none',constr:true,age16:false,refProp:false,quorum:true},
  cproc:'Una modifica alla Costituzione deve essere approvata dal Parlamento e poi da un referendum popolare.',size:[160,200],
  salmin:{n:12.7,d:13.5,min:13,max:16,step:.25,u:'€ l’ora'},k:.06,pAvg:1500,medNet:2400,cons:3400,pop:5.2},
 ld:{FF:LDK(60,'dial',['navig','fedele','med'],['eco','fam','eur'],'MU','Veterano di governo, esperto di trattative di coalizione.'),
  SF:LDK(48,'pop',['orat','social','duro'],['soc','sov','dir'],'DU','Leader della sinistra nazionalista, molto forte tra i giovani.'),
  FG:LDK(52,'dial',['tecn','navig','tv'],['eco','eur','lib'],'LE','Ex ministro delle Finanze, abile comunicatore.'),
  LAB:LDK(49,'dial',['med','fedele','debole'],['lav','soc','eur'],'DU','Ex sindacalista, guida il partito con prudenza.'),
  SD:LDK(42,'pop',['social','stak','orat'],['soc','dir','amb'],'DU','Leader giovane della sinistra progressista.'),
  GRN:LDK(46,'dial',['tecn','stak','med'],['amb','eur','dir'],'DU','Ex ministro dell’Ambiente.'),
  PBP:LDK(40,'pop',['social','orat','duro'],['soc','lav','dir'],'DU','Attivista della sinistra radicale.'),
  AON:LDK(44,'aggr',['duro','orat','gaff'],['fam','sov','sic'],'MU','Ex deputato cattolico conservatore.'),
  IND:LDK(55,'dial',['terr','navig','fedele'],['rur','fam','eco'],'CN','Indipendente rurale, abituato a trattare con ogni governo.')}});
