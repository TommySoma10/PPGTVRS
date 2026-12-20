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
 FI:{unit:['Kaupunginosa','quartieri'],govt:'presidente di circoscrizione',head:'parl',elaw:'pr3',civ:3,m:1.1}};
const fixLD=()=>Object.keys(LD).forEach(k=>Object.values(LD[k]||{}).forEach(l=>{if(l&&l.val)l.val=l.val.filter(v=>VALS[v]);if(l&&l.tr)l.tr=l.tr.filter(t=>TRAITS[t])}));fixLD();
const TXT=window.__CITYTXT||'';
const out=[],coll=[];let cc=null;
const nItal=p=>p>=1000?60:p>=500?48:p>=250?40:p>=100?36:32;
TXT.split('\n').forEach(line=>{line=line.trim();if(!line)return;if(line[0]==='@'){cc=line.slice(1);return}
 const f=line.split('#');if(f.length<5)return;const id=f[0],name=f[1],popK=+f[2],lp=+f[3];let ds=f.slice(4).join('#'),reg=null;
 const mm=/\|r:([A-Z]+)$/.exec(ds);if(mm){reg=[mm[1]];ds=ds.replace(/\|r:[A-Z]+$/,'')}
 const D0=DEF[cc];if(!D0||!C[cc])return;if(C[id]){coll.push(id);return}
 const nd=ds.split(';').length;
 let N=cc==='IT'?nItal(popK):Math.round((14+5.5*Math.log2(popK/20))*D0.m);N=Math.max(cc==='US'||cc==='CA'||cc==='IE'?9:15,Math.min(170,N));
 const natPop=(CAL2[cc]&&CAL2[cc].pop)||60;const gs=Math.min(.35,1.15*(popK/1000)/natPop);
 out.push({id,cc,name,pop:popK/1000,gs:Math.max(.003,gs),N,head:(id==='BRE')?'parl':D0.head,elaw:D0.elaw,unit:D0.unit,govt:D0.govt,civ:D0.civ+(popK<100?4:0),lp,d:ds,reg:reg||undefined})});
const bad=[];out.forEach(d=>{try{CITYMK(d)}catch(e){bad.push(d.id+':'+e.message)}});
fixLD();window.CITYBAD2=bad;window.CITYCOLL=coll;
const ALLC=Object.keys(C).filter(k=>C[k].city);window.CITYIDS=ALLC;
const BYCC={};ALLC.forEach(k=>{const c=C[k].cc||'IT';(BYCC[c]=BYCC[c]||[]).push(k)});
const ORD=['IT','FR','DE','ES','UK','NL','PL','GR','PT','AT','SE','BE','IE','DK','FI','CA','JP','US'];
window.cityButtons=()=>'';
window.cityPanel=function(){const c=C[SETUP.cid];if(!c||c.scen||c.custom)return '';const cc=c.city?c.cc:SETUP.cid;const L=BYCC[cc];if(!L||!L.length)return '';
 const open=!!SETUP.cshow;
 let h=`<div style="margin:8px 0"><button class="btn sm ${c.city?'on':''}" data-a="setcg" data-v="${cc}"><b>${open?'▾':'▸'} Città di ${esc(C[cc].name)} (${L.length})</b><span>${c.city?'Stai giocando a '+esc(c.name):'Oppure gioca nel consiglio comunale di una città'}</span></button>`;
 if(open)h+='<div class="opts" style="margin-top:6px">'+(c.city?`<button class="btn sm" data-a="setc" data-v="${cc}"><b>← ${esc(C[cc].name)}</b><span>Torna al Paese</span></button>`:'')+L.map(k=>{const x=C[k];return `<button class="btn sm ${SETUP.cid===k?'on':''}" data-a="setc" data-v="${k}"><b>${esc(x.name)}</b><span>${x.seats} seggi · ${x.regions.length} ${esc(UNIT[k][1])}</span></button>`}).join('')+'</div>';
 return h+'</div>'};
ORD.forEach(c=>{if(C[c])C[c].cityIds=BYCC[c]||[]});
})();
