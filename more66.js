/* ===== v65: mappe delle città, collegio elettorale USA, scenari FR/US, sindaco, primarie, referendum ===== */
(function(){
/* ---------- A. Mappe delle città (schematiche) ---------- */
const hsh=s=>{let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)/4294967296};
const WS={};
/* acqua: s=mare dal lato dell'angolo (0=E,90=S,180=O,270=N); r=fiume con direzione e spostamento laterale */
('GEN:s90;NAP:s175;PMO:s280;BRI:s270;CTA:s5;CAG:s95;TRS:s210;VCE:s0;MRS:s200;NCE:s100;TLN:s100;BCN:s125;VLC:s20;AGP:s95;ALC:s75;PMI:s130;LPA:s45;VGO:s235;BIO:s320;'+
 'LPL:s200;CWL:s130;BTN:s100;SOU:s110;EDI:s300;GDN:s340;GDY:s330;ATH:s215;SKG:s205;PAT:s330;HER:s340;VOL:s135;CHQ:s330;RHO:s30;KVA:s150;AXD:s150;KLX:s190;CFU:s90;PIR:s195;'+
 'LIS:s100;OPO:s255;FNC:s120;FAO:s110;STB:s100;AVR:s255;ALM2:s330;YVR:s255;YHZ:s100;YYZ:s105;TYO:s135;YOK:s85;OSA:s215;NGO:s150;KWS:s60;UKB:s135;CHB:s85;FUK:s300;HIJ:s150;'+
 'NYC:s150;LAX:s235;CHI:s25;SAN:s235;SEA:s200;BOS:s70;HOU:s125;STO:s80;GOT:s250;MMA:s255;HEL:s245;UME:s70;OST:s340;DUB:s40;ORK:s105;GWY:s220;BRY:s20;DDK:s30;DOG:s30;SLG:s330;'+
 'ROM:r90,-.15;FIR:r0,.05;TOR:r90,.55;PAR:r0,.1;LON:r0,.3;BER:r0,0;VIE:r20,.35;MAD:r90,-.55;HAM:r0,.4;KOL:r90,.15;FRA:r0,.15;DUS:r90,-.5;BOD:r90,-.4;LYO:r90,0;NTE:r0,.3;TLS:r90,-.35;SXB:r90,.4;'+
 'RTM:r0,.35;DHG:r0,.9;UTC:r0,-.2;AMS:r0,-.35;ANR:r90,-.5;GNE:r0,0;LGE:r20,0;NMR:r90,0;CRL:r0,.1;WAW:r90,.45;KRK:r0,.2;POZ:r90,.1;BZG:r0,0;'+
 'LDS:r0,.3;BHX:r90,.2;GLW:r0,.1;BRS:r0,.2;SHF:r90,0;NCL:r0,.4;YOW:r0,.4;YUL:r0,.5;YQB:r0,.4;YWG:r90,0;YEG:r0,.2;YYC:r0,-.1;PHL:r90,.45;DEN:r0,-.3;SAT:r90,0;AUS:r0,.2;DAL:r0,0;'+
 'SZG:r0,.1;INN:r0,.05;LNZ:r0,.2;GRZ:r90,0;COI:r0,.2;LMK:r0,.1;WAT:r0,.3;SLG:r0,0;KKY:r90,0;ATH2:r90,0;CLW:r90,0;LEJ:r90,0;DRS:r0,.1;STR:r0,0;MUC:r90,.35;NUE:r0,0;BRE:r0,.2;HAJ:r0,0;DUI:r0,.3;ESS:r0,.5;DTM:r0,.6').split(';').forEach(x=>{const [k,v]=x.split(':');if(!k||!v)return;WS[k]=v[0]==='s'?{k:'s',a:+v.slice(1)}:{k:'r',a:+v.slice(1).split(',')[0],o:+v.slice(1).split(',')[1]}});
const DIRX=[['n',/(^|[^a-z])(nord|north|norte|noord|nordic|noroeste|nordest|nordeste)/],['s',/(^|[^a-z])(sud|south|sur(?![a-z])|zuid|sul(?![a-z])|sued|süd)/],['e',/(^|[^a-z])(est(?![a-z])|east|este(?![a-z])|oost|ost(?![a-z])|leste|oriental)/],['w',/(^|[^a-z])(ovest|west|oeste|ouest|occidental)/]];
const CENX=/(centro|centre|center|centrum|mitte|altstadt|casco|old town|downtown|innenstadt|zentrum|stare miasto|srodmiescie|śródmieście|storico|sentrum|stadtkern)/;
const norm=s=>String(s).toLowerCase();
function rtype(r){const m=r.mix||{};if((m.stu||0)>1)return 'U';if((m.rur!=null&&m.rur<.5))return 'A';if((m.lav||0)>=1.3)return 'I';if((m.lav||0)>=1.2&&(m.pre||0)>=1.2)return 'P';if((m.cet||0)>=1.15&&(m.imp||0)>=1.1)return 'R';return 'S'}
const RAD={A:.14,U:.3,S:.5,P:.62,I:.74,R:.84};
function clip(poly,a,b,c){/* tiene a*x+b*y<=c */const out=[];for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length];const dp=a*p[0]+b*p[1]-c,dq=a*q[0]+b*q[1]-c;
 if(dp<=0)out.push(p);if((dp<0&&dq>0)||(dp>0&&dq<0)){const t=dp/(dp-dq);out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}}return out}
function cen(poly){let A=0,x=0,y=0;for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length];const f=p[0]*q[1]-q[0]*p[1];A+=f;x+=(p[0]+q[0])*f;y+=(p[1]+q[1])*f}if(Math.abs(A)<1e-6){return poly[0]||[0,0]}return [x/(3*A),y/(3*A)]}
const GEO={};
function geoLayout(cid){if(GEO[cid])return GEO[cid];const c=C[cid];const R=c.regions;const n=R.length;const sd=hsh(cid);const W=WS[cid];
 const sea=W&&W.k==='s'?W.a*Math.PI/180:null;const ux=sea!=null?Math.cos(sea):0,uy=sea!=null?Math.sin(sea):0;const dco=.72;
 const sites=R.map((r,i)=>{const nm=norm(r.name);let ax=0,ay=0;DIRX.forEach(([d,rx])=>{if(rx.test(nm)){if(d==='n')ay-=1;if(d==='s')ay+=1;if(d==='e')ax+=1;if(d==='w')ax-=1}});
  const t=rtype(r);let rad=RAD[t];const isC=CENX.test(nm);if(isC)rad=.08;let ang=null;if(ax||ay){ang=Math.atan2(ay,ax);rad=Math.max(rad,.5)}
  return {r,t,rad,ang,isC,pop:Math.max(1,r.seats)}});
 let k=0;sites.forEach((s,i)=>{if(s.ang==null){const g=(sd*6.283+(k++)*2.399963+(hsh(cid+s.r.id)-.5)*.6);s.ang=g}
  if(sea!=null&&s.ang!=null&&!s.isC){let d=Math.atan2(Math.sin(s.ang-sea),Math.cos(s.ang-sea));if(Math.abs(d)<1.0){s.ang=sea+(d>=0?1:-1)*(1.0+(1-Math.abs(d))*.5)}}
  const jr=(hsh(cid+'r'+s.r.id)-.5)*.14;s.x=Math.cos(s.ang)*(s.rad+jr);s.y=Math.sin(s.ang)*(s.rad+jr)});
 /* repulsione */
 const md=n<=3?.45:Math.min(.5,1.15/Math.sqrt(n));
 for(let it=0;it<60;it++){for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=sites[i],b=sites[j];let dx=b.x-a.x,dy=b.y-a.y;let d=Math.hypot(dx,dy)||.001;if(d<md){const f=(md-d)/2;dx/=d;dy/=d;if(!a.isC){a.x-=dx*f;a.y-=dy*f}if(!b.isC){b.x+=dx*f;b.y+=dy*f}}}
  sites.forEach(s=>{const d=Math.hypot(s.x,s.y);if(d>.9){s.x*=.9/d;s.y*=.9/d}if(sea!=null){const p=s.x*ux+s.y*uy;if(p>dco-.14){s.x-=(p-(dco-.14))*ux;s.y-=(p-(dco-.14))*uy}}})}
 /* contorno organico */
 const s1=sd*6.28,s2=hsh(cid+'x')*6.28,ex=1+(hsh(cid+'e')-.5)*.2;const out=[];for(let i=0;i<48;i++){const f=i/48*6.2832;const rr=1.0+.05*Math.sin(3*f+s1)+.035*Math.sin(5*f+s2);out.push([Math.cos(f)*rr*ex*1.04,Math.sin(f)*rr/ex*1.04])}
 const avgp=R.reduce((a,x)=>a+x.seats,0)/n;const wt=sites.map(s=>Math.min(.03,.02*Math.sqrt(s.pop/avgp)));
 const cells=sites.map((s,i)=>{let P=out.slice();sites.forEach((o,j)=>{if(j===i)return;const a=2*(o.x-s.x),b=2*(o.y-s.y),cc=o.x*o.x+o.y*o.y-s.x*s.x-s.y*s.y-wt[j]+wt[i];P=clip(P,a,b,cc)});const ce=P.length>2?cen(P):[s.x,s.y];return {id:s.r.id,poly:P,cx:ce[0],cy:ce[1]}});
 let water=null,river=null;
 if(sea!=null){const vx=-uy,vy=ux;const pts=[];for(let i=-14;i<=14;i++){const t=i/10;const d=dco+.09*Math.sin(2.3*t+sd*6)+.05*Math.sin(5.1*t+sd*3);pts.push([ux*d+vx*t,uy*d+vy*t])}
  pts.push([ux*2.2+vx*1.6,uy*2.2+vy*1.6]);pts.unshift([ux*2.2-vx*1.6,uy*2.2-vy*1.6]);water=pts}
 if(W&&W.k==='r'){const f=W.a*Math.PI/180,fx=Math.cos(f),fy=Math.sin(f),px=-fy,py=fx;const pts=[];for(let i=-14;i<=14;i++){const t=i/10;const w=.12*Math.sin(2.2*t+sd*5)+.05*Math.sin(5*t);pts.push([fx*t+px*(W.o+w),fy*t+py*(W.o+w)])}river=pts}
 return GEO[cid]={cells,water,river,sites:sites.map(s=>[s.x,s.y])}}
const SC=125,pt=p=>(p[0]*SC).toFixed(1)+','+(p[1]*SC).toFixed(1);
function geoSvg(cid,colorOf,textOf,sel,attrs){const g=geoLayout(cid);
 let h=`<svg viewBox="-150 -140 300 280" class="geomap" style="width:100%;max-width:420px;height:auto;display:block;margin:0 auto" role="img" aria-label="Mappa schematica dei distretti">`;
 g.cells.forEach(cl=>{if(cl.poly.length<3)return;const [bg,fg]=colorOf(cl.id);h+=`<polygon points="${cl.poly.map(pt).join(' ')}" fill="${bg}" stroke="var(--bg)" stroke-width="${sel===cl.id?3.2:1.6}" stroke-linejoin="round" ${attrs?attrs(cl.id):''} style="${attrs?'cursor:pointer':''}"/>`});
 if(g.water)h+=`<polygon points="${g.water.map(pt).join(' ')}" fill="#9cc7e6" opacity=".92" stroke="#7fb1d6" stroke-width="1.2" pointer-events="none"/>`;
 if(g.river)h+=`<polyline points="${g.river.map(pt).join(' ')}" fill="none" stroke="#9cc7e6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>`;
 g.cells.forEach(cl=>{if(cl.poly.length<3)return;const [bg,fg]=colorOf(cl.id);const t=textOf(cl.id);h+=`<text x="${(cl.cx*SC).toFixed(1)}" y="${(cl.cy*SC-1).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="600" font-family="IBM Plex Mono, monospace" fill="${fg}" stroke="rgba(0,0,0,.38)" stroke-width="2.4" paint-order="stroke" pointer-events="none">${esc(cl.id)}</text><text x="${(cl.cx*SC).toFixed(1)}" y="${(cl.cy*SC+9).toFixed(1)}" text-anchor="middle" font-size="7.5" font-family="IBM Plex Mono, monospace" fill="${fg}" stroke="rgba(0,0,0,.38)" stroke-width="2" paint-order="stroke" pointer-events="none">${esc(t)}</text>`});
 return h+'</svg>'}
const _tm=tileMap;
tileMap=function(ctx){const c=CO();if(!c.city)return _tm.apply(this,arguments);
 let mode=S.ui.mapmode||'voto';if(mode==='giunta')mode='voto';const reg=computeShares().reg;const sel=S.ui.mapsel;
 const modes=[['voto','Primo partito'],['me','Il tuo partito']];
 const colorOf=id=>{const r=c.regions.find(x=>x.id===id);if(!reg[id])return ['var(--raised)','var(--ink)'];
  if(mode==='me'){const v=reg[id][S.me]||0;return [hexA(me().color,clamp(.12+v*2.4,.12,1)),v<.2?'var(--ink)':'#fff']}
  const top=Object.entries(reg[id]).filter(([q])=>!S.P[q].fixed).sort((a,b)=>b[1]-a[1]);return [col(top[0][0]),'#fff']};
 const textOf=id=>{if(!reg[id])return '';if(mode==='me'){const r=c.regions.find(x=>x.id===id);return regionPresent(me(),r)?pct(reg[id][S.me]||0):'—'}
  const top=Object.entries(reg[id]).filter(([q])=>!S.P[q].fixed).sort((a,b)=>b[1]-a[1]);return lab(top[0][0])+' '+Math.round(top[0][1]*100)};
 return `<div class="row wrapr" style="gap:6px;margin-bottom:10px">${modes.map(([k,l])=>`<button class="btn sm ${mode===k?'on':''}" data-a="mapmode" data-v="${k}">${l}</button>`).join('')}</div>${geoSvg(S.cid,colorOf,textOf,sel,id=>`data-a="mapsel" data-v="${id}"`)}${sel?regionDetail(sel,ctx):'<p class="note" style="margin-top:8px;text-align:center">Mappa schematica, non i confini ufficiali: tocca un '+esc((UNIT[S.cid]||['distretto'])[0].toLowerCase())+' per i dettagli. L’azzurro è il mare o il fiume.</p>'}`};
const _nm=nightMap;
nightMap=function(m){const c=CO();if(!c.city)return _nm.apply(this,arguments);
 return geoSvg(S.cid,id=>[m[id]?col(m[id]):'var(--line)','#fff'],id=>'',null,null).replace('style="width:100%;max-width:420px','style="width:100%;max-width:340px')};
window.GEOLAYOUT=geoLayout;window.GEOSVG=geoSvg;
})();
