/* ===== v63b: città per tutti i Paesi (almeno 15 per Paese) ===== */
(function(){
const DEF={
 IT:{unit:['Quartiere','quartieri'],govt:'presidente di municipio',head:'pres',elaw:'comu',civ:8,m:1},
 FR:{unit:['Quartier','quartieri'],govt:'maire de quartier',head:'pres',elaw:'comu',civ:6,m:1.6},
 DE:{unit:['Stadtbezirk','distretti'],govt:'Bezirksbürgermeister',head:'pres',elaw:'pr5',civ:3,m:1.6},
 ES:{unit:['Distrito','distretti'],govt:'concejal presidente',head:'parl',elaw:'dhondt',civ:4,m:.7},
 UK:{unit:['Collegio','collegi'],govt:'leader del consiglio',head:'parl',elaw:'fptp',civ:3,m:1.45},
 NL:{unit:['Wijk','quartieri'],govt:'wijkwethouder',head:'parl',elaw:'pr3',civ:5,m:1},
 PL:{unit:['Dzielnica','distretti'],govt:'przewodniczący dzielnicy',head:'pres',elaw:'pr3',civ:8,m:.85},
 GR:{unit:['Quartiere','quartieri'],govt:'presidente di comunità',head:'pres',elaw:'comu',civ:8,m:1.2},
 PT:{unit:['Freguesia','freguesias'],govt:'presidente da junta',head:'pres',elaw:'pr3',civ:8,m:1.3},
 AT:{unit:['Stadtteil','quartieri'],govt:'Bezirksvorsteher',head:'parl',elaw:'pr3',civ:3,m:1.3},
 CA:{unit:['Quartiere','quartieri'],govt:'councillor',head:'pres',elaw:'fptp',civ:5,m:.4},
 JP:{unit:['Ward','ward'],govt:'ku mayor',head:'pres',elaw:'pr3',civ:8,m:1.5},
 US:{unit:['Distretto','distretti'],govt:'council member',head:'pres',elaw:'fptp',civ:2,m:.35},
 SE:{unit:['Stadsdel','stadsdelar'],govt:'stadsdelsnämndens ordförande',head:'parl',elaw:'pr3',civ:2,m:1.5},
 BE:{unit:['Quartiere','quartieri'],govt:'bourgmestre',head:'parl',elaw:'pr5',civ:4,m:1},
 IE:{unit:['Area elettorale locale','aree elettorali'],govt:'councillor',head:'parl',elaw:'pr3',civ:8,m:.8},
 DK:{unit:['Bydel','quartieri'],govt:'borgmester di quartiere',head:'parl',elaw:'pr3',civ:3,m:1.2},
 FI:{unit:['Kaupunginosa','quartieri'],govt:'presidente di circoscrizione',head:'parl',elaw:'pr3',civ:3,m:1.1},
 NO:{unit:['Bydel','quartieri'],govt:'presidente del consiglio di quartiere',head:'parl',elaw:'pr3',civ:4,m:1.35},
 CZ:{unit:['Quartiere','quartieri'],govt:'sindaco di quartiere',head:'parl',elaw:'pr5',civ:9,m:1.2},
 LU:{unit:['Quartiere','quartieri'],govt:'delegato di quartiere',head:'parl',elaw:'dhondt',civ:5,m:.9},
 BR:{unit:['Quartiere','quartieri'],govt:'amministratore regionale',head:'pres',elaw:'dhondt',civ:6,m:.8},
 KR:{unit:['Distretto','distretti'],govt:'sindaco di distretto',head:'pres',elaw:'fptp',civ:6,m:.8},
 AR:{unit:['Quartiere','quartieri'],govt:'presidente di quartiere',head:'pres',elaw:'dhondt',civ:7,m:.8},
 AU:{unit:['Quartiere','quartieri'],govt:'presidente di quartiere',head:'parl',elaw:'fptp',civ:8,m:.8},
 NZ:{unit:['Quartiere','quartieri'],govt:'presidente di quartiere',head:'parl',elaw:'dhondt',civ:8,m:.8},
 AL:{unit:['Unità amministrativa','unità amministrative'],govt:'amministratore di quartiere',head:'parl',elaw:'dhondt',civ:6,m:.8},
 SM:{unit:['Curazia','curazie'],govt:'consigliere di curazia',head:'parl',elaw:'dhondt',civ:8,m:.8},
 IS:{unit:['Quartiere','quartieri'],govt:'presidente di quartiere',head:'parl',elaw:'dhondt',civ:8,m:.8},
 AD:{unit:['Quart','quarts'],govt:'cònsol menor',head:'parl',elaw:'dhondt',civ:14,m:.8},
 MT:{unit:['Quartiere','quartieri'],govt:'presidente di quartiere',head:'parl',elaw:'dhondt',civ:3,m:.6},
 RO:{unit:['Quartiere','quartieri'],govt:'delegato di quartiere',head:'pres',elaw:'pr5',civ:5,m:.9}};
const fixLD=()=>Object.keys(LD).forEach(k=>Object.values(LD[k]||{}).forEach(l=>{if(l&&l.val)l.val=l.val.filter(v=>VALS[v]);if(l&&l.tr)l.tr=l.tr.filter(t=>TRAITS[t])}));fixLD();
const TXT=window.__CITYTXT||'';
const out=[],coll=[];let cc=null;
const nItal=p=>p>=1000?60:p>=500?48:p>=250?40:p>=100?36:32;
TXT.split('\n').forEach(line=>{line=line.trim();if(!line)return;if(line[0]==='@'){cc=line.slice(1);return}
 const f=line.split('#');if(f.length<5)return;const id=f[0],name=f[1],[pk,nk]=f[2].split('!'),popK=+pk,lp=+f[3];let ds=f.slice(4).join('#'),reg=null;
 const mm=/\|r:([A-Z]+)$/.exec(ds);if(mm){reg=[mm[1]];ds=ds.replace(/\|r:[A-Z]+$/,'')}
 const D0=DEF[cc];if(!D0||!C[cc])return;if(C[id]){coll.push(id);return}
 const nd=ds.split(';').length;
 let N=cc==='IT'?nItal(popK):Math.round((14+5.5*Math.log2(popK/20))*D0.m);N=Math.max(cc==='US'||cc==='CA'||cc==='IE'?9:15,Math.min(170,N));if(nk)N=+nk; /* seggi veri del consiglio, dove indicati */
 const natPop=(CAL2[cc]&&CAL2[cc].pop)||60;const gs=Math.min(.35,1.15*(popK/1000)/natPop);
 out.push({id,cc,name,pop:popK/1000,gs:Math.max(.003,gs),N,head:(id==='BRE')?'parl':D0.head,elaw:D0.elaw,unit:D0.unit,govt:D0.govt,civ:D0.civ+(popK<100?4:0),lp,d:ds,reg:reg||undefined})});
/* Oslo 2023, Praga 2026, Bucarest, Cluj, Iași e Timișoara 2024: quote dai risultati o dai seggi in consiglio */
window.CITYQ={OSL:{NHO:33,NAP:18.5,NMG:9.5,NSV:10,NVE:10,NFP:6.5,NRO:6.5,NKF:1.8,NSP:1,CIV:1.5},
 PRG:{CST:23.2,COD:13,CTO:7,CKD:2,CAN:14.4,CPI:9.4,CSP:3.5,CMO:2.9,CSC:.9,CIV:18},
 BUH:{RUS:30,RPS:28,RPN:12,RAU:9,RSO:2,RPO:1,RUD:.2,CIV:14},CLJ:{RPN:52,RUS:17,RUD:14,RPS:8,RAU:3,RSO:.8,RPO:.8,CIV:3},
 IAS:{RPN:25,RUS:25,RPS:21,RAU:14,RSO:2,RPO:1,RUD:.2,CIV:9},TSR:{RUS:45,RPS:21,RPN:20,RAU:10,RSO:1,RPO:.6,RUD:.8,CIV:1}};
/* nel voto locale romeno i sindaci dei partiti storici tengono, i nazionalisti raccolgono circa la metà del voto nazionale */
window.CITYW={RO:{RAU:.45,RPN:1.7,RPS:1.5,RUS:1.2,RUD:.08}};window.CITYX2={TGM:{RUD:7},ORA:{RUD:2.5},ARD:{RUD:1},BRV:{RUD:.8},SBU:{RUD:.2}};
const bad=[];out.forEach(d=>{try{CITYMK(d)}catch(e){bad.push(d.id+':'+e.message)}});if(C.BUH){UNIT.BUH=['Settore','settori'];GOVT.BUH='sindaco di settore'}
fixLD();window.CITYBAD2=bad;window.CITYCOLL=coll;
const ALLC=Object.keys(C).filter(k=>C[k].city);window.CITYIDS=ALLC;
const BYCC={};ALLC.forEach(k=>{const c=C[k].cc||'IT';(BYCC[c]=BYCC[c]||[]).push(k)});
const ORD=['IT','FR','DE','ES','UK','NL','PL','GR','PT','AT','SE','BE','IE','DK','FI','NO','CZ','RO','LU','IS','AD','MT','SM','AL','CA','AU','NZ','JP','KR','US','BR','AR'];
window.cityButtons=()=>'';
window.cityPanel=function(){const c=C[SETUP.cid];if(!c||c.scen||c.custom)return '';const cc=c.city?c.cc:SETUP.cid;const L=BYCC[cc];if(!L||!L.length)return '';
 const open=!!SETUP.cshow;
 let h=`<div style="margin:8px 0"><button class="btn sm ${c.city?'on':''}" data-a="setcg" data-v="${cc}"><b>${open?'▾':'▸'} Città di ${esc(C[cc].name)} (${L.length})</b><span>${c.city?'Stai giocando a '+esc(c.name):'Oppure gioca nel consiglio comunale di una città'}</span></button>`;
 if(open)h+='<div class="opts" style="margin-top:6px">'+(c.city?`<button class="btn sm" data-a="setc" data-v="${cc}"><b>← ${esc(C[cc].name)}</b><span>Torna al Paese</span></button>`:'')+L.map(k=>{const x=C[k];return `<button class="btn sm ${SETUP.cid===k?'on':''}" data-a="setc" data-v="${k}"><b>${esc(x.name)}</b><span>${x.seats} seggi · ${x.regions.length} ${esc(UNIT[k][1])}</span></button>`}).join('')+'</div>';
 return h+'</div>'};
ORD.forEach(c=>{if(C[c])C[c].cityIds=BYCC[c]||[]});
})();
