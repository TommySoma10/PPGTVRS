/* ---- Austria (modello: Germania) ---- */
cloneTables('AT','DE');
Object.assign(C.AT,{name:'Austria',short:'Nationalrat',chamber:'Nationalrat',seats:183,gdp:480,instab:1.25,rating:1,elaw:'pr3',thr:.04,term:5,elecT:10,pmTitle:'Cancelliere',
 sys:'Proporzionale con soglia nazionale del 4%. Il Cancelliere guida il governo; il Presidente federale lo nomina. Il Bundesrat ha solo un potere di rinvio, che nel gioco non è simulato.',
 econ:{gpot:1.0,ustar:5.0,g:.7,u:5.4,i:2.6,debt:78,avgR:1.9,pol:2,base:2.7,basePrem:8},
 spend:{san:8.2,ist:5.1,pen:13.2,wel:9.2,inf:2.9,dif:.9,alt:12.6},tax:{tl:26.5,ti:3.0,iva:11,pat:.6,tal:7.4}});
C.AT.regions=[
 {id:'WI',name:'Vienna',seats:40,mix:{gio:1.5,cet:1.2,rur:.1},b:{SDA:.5,GRU:.35,LFP:.1,CU:-.3,HP:-.15}},
 {id:'NO',name:'Bassa Austria e Burgenland',seats:41,mix:{rur:1.3,pen:1.1},b:{CU:.3,HP:.2,GRU:-.2,LFP:-.1}},
 {id:'OO',name:'Alta Austria',seats:31,mix:{imp:1.3,lav:1.1},b:{CU:.15,HP:.1,LFP:.05}},
 {id:'ST',name:'Stiria',seats:26,mix:{rur:1.1,lav:1.1},b:{HP:.3,SDA:.05,CU:-.05}},
 {id:'KT',name:'Carinzia',seats:11,mix:{rur:1.2,pen:1.2},b:{HP:.35,SDA:.2,CU:-.15,GRU:-.2}},
 {id:'SZ',name:'Salisburgo',seats:11,mix:{imp:1.2},b:{CU:.1,GRU:.15,LFP:.1}},
 {id:'TV',name:'Tirolo e Vorarlberg',seats:23,mix:{imp:1.2,rur:1.1},b:{CU:.35,GRU:.1,LFP:.2,SDA:-.2,HP:-.1}}];
C.AT.parties=[
 {id:'CU',name:'Österreichische Volksunion',leader:'Matthias Gruber',fam:'Centrodestra cristiano-democratico',color:'#4a5560',pos:[4,3,1],ch:4,tgt:26.3,seats:51},
 {id:'HP',name:'Partei der Freien Heimat',leader:'Herbert Aigner',fam:'Destra radicale',color:'#2a7fc4',pos:[2,8,9],ch:5,tgt:28.8,seats:57},
 {id:'SDA',name:'Sozialdemokratische Union',leader:'Andrea Leitner',fam:'Socialdemocrazia',color:'#d6221b',pos:[-4,-3,-3],ch:3.5,tgt:21.1,seats:41},
 {id:'GRU',name:'Die Grüne Alternative',leader:'Sophie Bauer',fam:'Verdi',color:'#59a52c',pos:[-3,-8,-7],ch:5,tgt:8.2,seats:16},
 {id:'LFP',name:'Liberale Zukunft Österreich',leader:'Clemens Wallner',fam:'Liberali',color:'#d63a8c',pos:[8,-4,-4],ch:4,tgt:9.1,seats:18},
 {id:'ALT',name:'Altre liste',leader:'—',fam:'Liste minori',color:'#9aa3ad',pos:[0,0,0],ch:3,tgt:6.5,seats:0,np:true,noseat:true}];
C.AT.veto={HP:['SDA','GRU','LFP']};
delete C.AT.landGov;C.AT.regColor={WI:'SDA',NO:'CU',OO:'CU',ST:'HP',KT:'SDA',SZ:'CU',TV:'CU'};
C.AT.rcal=[{t:5,r:['NO']},{t:7,r:['OO']},{t:10,r:['ST','WI']},{t:14,r:['TV']},{t:18,r:['KT','SZ']}];C.AT.rcyc=20;
C.AT.gov={pm:'CU',cab:['SDA','LFP'],sup:[],sat:38};
REL0.AT={'CU-SDA':25,'CU-HP':-20,'SDA-HP':-90,'GRU-HP':-95,'CU-GRU':10,'SDA-GRU':35,'CU-LFP':40,'SDA-LFP':20,'GRU-LFP':-5,'HP-LFP':-30};
MAPS.AT={TV:[0,1],SZ:[1,1],KT:[1,2],OO:[2,0],ST:[2,1],NO:[3,0],WI:[4,0]};
CITIES.AT=[['Vienna','WI'],['Graz','ST'],['Linz','OO'],['Salisburgo','SZ'],['Innsbruck','TV'],['Klagenfurt','KT'],['Sankt Pölten','NO']];
LAGG.AT=['KT'];
NAMES.AT=[['Thomas','Maria','Johann','Anna','Stefan','Eva','Markus','Christina','Florian','Katharina','Georg','Sabine','Lukas','Verena','Franz'],['Gruber','Huber','Bauer','Wagner','Müller','Pichler','Steiner','Moser','Mayer','Hofer','Leitner','Berger','Fuchs','Eder','Fischer']];
NAMEPOOL.AT=[['Anna','Jakob','Katharina','Lukas','Sabine','Felix','Martina','Stefan','Julia','Matthias'],['Gruber','Pichler','Moser','Steiner','Eder','Wallner','Haas','Aigner','Brandl','Kogler']];
PAPERS.AT=[['Alpenzeitung',0],['Wiener Kurier',5],['Der Tagesbote Süd',-5],['Wirtschaftsblatt Alpen',2,1]];
PNAMES.AT=['Institut Alpenblick','Meinungsraum','Forum Donau','Datenwerk Wien'];
UNION.AT='la federazione dei sindacati';INDUS.AT='la camera dell’industria';
FPBASE.AT={us:58,cn:45,ru:35};TURN.AT=.77;EPSEATS.AT=20;
TAXS.AT={nm:'Imposta sul reddito',nt:12816,b:[[20818,20],[34513,30],[66612,40],[99266,48],[1000000,50],[null,55]],med:38000,sh:9};
PRISON.AT={cap:9500,occ:1.1,c:50000};DEFB.AT=.9;CCN.AT={a:'La',n:'Corte costituzionale'};CCP.AT=.9;RET_AGE.AT=65;TOPR.AT=55;
UNIT.AT=['Land o gruppo di Länder','Länder'];
CONST_DEF.AT={head:'parl',premier:'parl',sen:'none',constr:true,age16:true,refProp:false,quorum:true};
CPROC_TXT.AT='Articolo 44: servono i due terzi del Nationalrat. Una revisione totale della Costituzione richiede anche un referendum.';
SIZE_RULE.AT=[150,220];
if(PAR.salmin)PAR.salmin.AT={n:11,d:12.5,min:11.5,max:15,step:.5,u:'€ l’ora'};
ELOPT.AT=['pr3','pr5','misto','fptp'];
{const k=.108;const c=CALD.AT;if(c){['coh','pens','poorHH','hh'].forEach(x=>{if(c[x]!=null)c[x]=+(c[x]*k).toFixed(3)});c.pAvg=1650;c.medNet=2500;c.cons=3300}
 const d=CAL2.AT;if(d){d.pop=9.1;['nu','fs','ap','vac','ele'].forEach(x=>{if(d[x]!=null)d[x]=+(d[x]*k).toFixed(2)})}}
if(typeof LD!=='undefined')LD.AT={
 CU:{age:38,sty:'aggr',tr:['tecn','duro','navig'],val:['eco','sic','fam'],home:'NO',bio:'Ex ministro e uomo di partito della Bassa Austria: punta su economia e sicurezza.'},
 HP:{age:55,sty:'pop',tr:['terr','duro','orat'],val:['sov','sic','fam'],home:'ST',bio:'Veterano della destra radicale, protagonista di molte campagne contro Bruxelles.'},
 SDA:{age:52,sty:'dial',tr:['med','fedele','debole'],val:['lav','soc','eur'],home:'WI',bio:'Medico e sindacalista viennese: tiene unito un partito diviso tra ali opposte.'},
 GRU:{age:45,sty:'dial',tr:['tecn','med','stak'],val:['amb','eur','dir'],home:'WI',bio:'Ex ministra dell’Ambiente, pragmatica e favorevole al governo.'},
 LFP:{age:49,sty:'aggr',tr:['tv','navig','tecn'],val:['lib','eco','eur'],home:'SZ',bio:'Imprenditrice-politico, volto televisivo dei liberali.'}};
BASEC.push('AT');
