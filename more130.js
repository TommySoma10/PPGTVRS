/* v142: lo sfidante interno si muove, tenere buona la stessa persona rende sempre meno, e puoi andare tu al congresso prima che sia forte */
(function(){
if(typeof S==='undefined')return;
const on=()=>!!(S&&(S.screen==='gov'||S.screen==='ai')&&on0());
const on0=()=>!!(S&&S.P&&S.P[S.me]&&!S.preview&&!S.over&&!S.hot&&!S.min125&&!S.dopo125&&!CO().city&&!(S.car&&S.car.phase==='loc')&&(!S.regime||S.regime==='dem'));
const E_=s=>esc(String(s)),RN=Math.round,UN=v=>S.unity=clamp(S.unity+v,0,100),RV=v=>S.rival.str=clamp(S.rival.str+v,0,100);
const D=()=>S.diff||'norm',FREQ={arc:.06,easy:.12,norm:.25,hard:.42};
/* quanto rende ancora dare spazio o isolare la stessa persona: ogni anno senza farlo si recupera un gradino */
const COI=[10,7,4,2],ISO=[15,10,6,3];
const steps=k=>{const u=S.rival&&S.rival.use130&&S.rival.use130[k];return u?Math.max(0,u.n-Math.floor((S.t-u.t)/4)):0};
const gain=k=>(k==='coinv'?COI:ISO)[Math.min(3,steps(k))],split=()=>5+2*Math.min(3,steps('isola'));
const mark=k=>{const R=S.rival,n=steps(k)+1;R.use130={...(R.use130||{}),[k]:{n:Math.min(4,n),t:S.t}}};
const _ra=rivalAct;rivalAct=function(k){if(!on()||(k!=='coinv'&&k!=='isola'))return _ra.apply(this,arguments);if(S.cap<1)return;initRival();S.cap--;const R=S.rival,g=gain(k),u=split();mark(k);RV(-g);
 if(k==='coinv'){UN(3);logm('Dai spazio a '+R.name+' nella segreteria: la sua area perde '+g+' punti di forza.')}else{UN(-u);logm('Isoli '+R.name+': la sua area perde '+g+' punti di forza, ma il partito si divide.')}};

/* ---------- le mosse dello sfidante: sceglie il tuo punto debole ---------- */
const MV={
 sez:{w:()=>1,s:5,tx:()=>'ha passato il trimestre nelle sezioni, a stringere mani e raccogliere numeri di telefono.',f:()=>{}},
 int:{w:()=>S.gov&&S.gov.pm===S.me&&approval()<42?3:1,s:3,tx:()=>'ha dato un’intervista in cui dice tutto quello che, secondo i tuoi, non si può dire. Unità −3.',f:()=>UN(-3)},
 cena:{w:()=>S.unity<55?3:.6,s:6,tx:()=>'ha riunito a cena una parte dei tuoi parlamentari. Unità −2.',f:()=>UN(-2)},
 num:{w:()=>{const l=S.lastRes&&S.lastRes.nat?S.lastRes.nat[S.me]||0:0;return l&&(computeShares().nat[S.me]||0)<l*.9?3.5:0},s:7,tx:()=>'gira per il partito con il foglio dei sondaggi: «Eravamo più su».',f:()=>{}}};
/* dopo un voto andato male chi ti sfida non aspetta: in difficile gli basta poca forza, in normale di più, in facile aspetta sempre */
const MOM={arc:999,easy:999,norm:55,hard:40};
function moment(){const L=S.lastRes;if(!L||!L.nat||S.mom130===L.t)return false;if(S.t-L.t>2){S.mom130=L.t;return false}if(S.ult||S.conto)return false;const p0=L.prevNat?L.prevNat[S.me]||0:0,v=L.nat[S.me]||0,lost=!!S.pm130&&govRole(S.me)<.5;
 if(!(lost||p0&&v<p0*.93)||S.rival.str<MOM[D()]||[S.modal,...S.queue].some(m=>m&&(m.kind==='sfida'||m.kind==='resa122')))return false;S.mom130=L.t;if(D()==='hard')S.viceT=S.vn130=L.t;
 S.rival.mv130={k:'mom',t:S.t,tx:'ha chiesto il congresso subito dopo il voto: «Se non ora, quando?»',s:0};
 openModal({kind:'msg',kick:'Il tuo partito',t:'«Se non ora, quando?»',tx:S.rival.name+' non aspetta che le acque si calmino. '+(lost?'Hai perso il governo':'Hai perso voti')+', e le firme per il congresso arrivano in una settimana.'});openModal({kind:'sfida',res:null});return true}
function step(){if(!on()||!S.rival||S.modal&&S.modal.kind==='sfida')return;if(moment())return;if(S.rival.str<18)return;if(RNG()>=FREQ[D()])return;const K=Object.keys(MV),W=K.map(k=>Math.max(0,MV[k].w())*(k===(S.rival.mv130||{}).k?.4:1)),tot=W.reduce((a,b)=>a+b,0);let r=RNG()*tot,k=K[0];
 /* in difficile non tira a indovinare: va dove sei più debole */
 if(D()==='hard')k=K[W.indexOf(Math.max(...W))];else for(let i=0;i<K.length;i++){r-=W[i];if(r<=0){k=K[i];break}}
 const m=MV[k];RV(m.s);m.f();S.rival.ch=clamp(S.rival.ch+.12,0,8.5);S.rival.mv130={k,t:S.t,tx:m.tx(),s:m.s};logm(S.rival.name+' '+m.tx())}
/* eri al governo prima del voto? serve per capire se è andato male */
const _sc=startCampaign;startCampaign=function(){try{S.pm130=govRole(S.me)>=.5}catch(e){}return _sc.apply(this,arguments)};
const _fg=formGov;formGov=function(){const r=_fg.apply(this,arguments);try{if(on0()&&S.rival&&S.lastRes&&S.lastRes.t===S.t&&!(S.modal&&S.modal.kind==='sfida'))moment()}catch(e){console.log('130f',e.message)}return r};
const _qr=quarterRival;quarterRival=function(){const r=_qr.apply(this,arguments);try{step()}catch(e){console.log('130',e.message)}return r};

/* ---------- il congresso anticipato: lo chiami tu, quando ti conviene ---------- */
const can=()=>on()&&S.rival&&S.rival.str>=30&&S.t-(S.cong130==null?-99:S.cong130)>=6&&S.elecT-S.t>2&&!S.ult&&!S.conto;
const why=()=>S.rival.str<30?'Finché la sua area è sotto 30 nessuno capirebbe un congresso.':S.t-(S.cong130==null?-99:S.cong130)<6?'Un congresso c’è appena stato.':S.elecT-S.t<=2?'Troppo vicino al voto.':'Prima chiudi la verifica in corso nel partito.';
function decide(k){const m=S.modal;if(!m||m.kind!=='cong130'||m.res)return;const R=S.rival;if(k==='no'){S.modal=null;popModal();return}
 if(S.cap<1||!can())return;S.cap--;S.cong130=S.t;const p=congP();
 if(RNG()<p){R.str=clamp(R.str*.3,5,20);S.congMod=0;UN(8);ch(S.me,.1);S.ppl&&S.ppl.forEach(x=>{x.plot=(x.plot||0)*.5});unlock('congress');m.res='I delegati votano per tre ore. Vinci tu, e '+R.name+' lo riconosce dal palco. Per un po’ nessuno parlerà più di successione.';m.fx='Unità +8 · sfidante a '+RN(R.str);logm('Chiami il congresso in anticipo e lo vinci contro '+R.name+'.')}
 else{m.res='Hai voluto tu la conta, e la conta dà ragione a '+R.name+'.';window.loseLead?loseLead('Hai chiamato tu il congresso e l’hai perso: '+R.name+' è alla guida di '+me().name+'.',{n:R.name,k:'cong'}):(S.over={why:m.res},S.screen='over')}}
function modal(){const m=S.modal,R=S.rival,p=RN(congP()*100);return `<div class="modal" role="dialog" aria-modal="true"><div class="box"><div class="kick">Il tuo partito</div><h2>${m.res?'I delegati hanno votato':'Chiamare il congresso adesso?'}</h2>`+(m.res?`<p class="lead" style="margin:10px 0">${E_(m.res)}</p>${m.fx?`<p><span class="chip up">${E_(m.fx)}</span></p>`:''}<button class="btn pri" data-a="mclose" style="width:100%;margin-top:12px">Continua</button>`
 :`<p class="lead" style="margin:10px 0">${E_(R.name)} oggi ha una forza di ${RN(R.str)} su 100. Se aspetti può crescere, se vai ora decidi tu il momento.</p><div class="stack"><button class="btn" data-a="cong130" data-v="si" ${S.cap<1?'disabled':''}><b>Chiama il congresso · 1</b><span>Possibilità di vincere: circa ${p}%. Se perdi, il partito cambia guida</span></button><button class="btn" data-a="cong130" data-v="no"><b>Non ora</b><span>Resta tutto com’è</span></button></div>`)+'</div></div>'}
const _rm=renderModal;renderModal=function(){const m=S&&S.modal;if(m&&m.kind==='sfida'&&!m.res&&S.vn130!=null&&S.vn130===S.viceT)return _rm.apply(this,arguments).replace('L’hai già offerta in questa legislatura: stavolta vuole la guida','Non cerca un posto accanto a te: vuole il tuo');if(!m||m.kind!=='cong130')return _rm.apply(this,arguments);if(!m.res&&!can()){S.modal=null;popModal();return renderModal()}return modal()};
const _a=act;act=function(a,v){if(a!=='cong130')return _a.apply(this,arguments);if(v==='apri'){if(can()){S.modal={kind:'cong130',res:null}}}else decide(v);render()};

/* ---------- la scheda ---------- */
const _pt=partyTab;partyTab=function(){let h=_pt.apply(this,arguments);if(!on()||!S.rival)return h;
 const no=S.cap<1?'disabled':'',R=S.rival,mv=R.mv130&&S.t-R.mv130.t<=2?`<p style="margin-top:8px"><b>Ultima mossa.</b> ${E_(R.name)} ${E_(R.mv130.tx)} ${R.mv130.s?`<span class="chip dn">Forza +${R.mv130.s}</span>`:''}</p>`:'';
 return h.replace(/<button class="btn sm" data-a="rival" data-v="coinv"[^>]*>[\s\S]*?<\/button>\s*<button class="btn sm" data-a="rival" data-v="isola"[^>]*>[\s\S]*?<\/button>/,()=>`<button class="btn sm" data-a="rival" data-v="coinv" ${no}>Dai spazio · 1</button><button class="btn sm" data-a="rival" data-v="isola" ${no}>Isola · 1</button><button class="btn sm" data-a="cong130" data-v="apri" ${can()?'':'disabled'}>Vai al congresso</button></div>${mv}<p class="note" style="margin-top:8px">Dare spazio: forza −${gain('coinv')}, unità +3. Isolare: forza −${gain('isola')}, unità −${split()}. Rifarlo con la stessa persona rende ogni volta meno; dopo un anno torna a rendere di più. ${!/arc|easy/.test(D())&&S.rival.str<65?'Un voto andato male gli darebbe almeno altri '+(D()==='hard'?12:10)+' punti, e da '+MOM[D()]+' chiederebbe subito il congresso. ':''}${can()?'Il congresso oggi: vinceresti circa '+RN(congP()*100)+' volte su 100.':E_(why())}</p><div>`)};
const _hm=helpModal;helpModal=function(){let h=_hm.apply(this,arguments);const i=h.indexOf('<div><b>Le persone intorno a te</b>');if(i>=0)h=h.slice(0,i)+'<div><b>Chi vuole il tuo posto</b><p class="note" style="margin-top:2px">Nel partito c’è sempre qualcuno che punta alla guida, e non aspetta: gira le sezioni, dà interviste, invita a cena i parlamentari, sfrutta i sondaggi in calo. In facile si muove di rado, in difficile quasi un trimestre su due e sempre dove sei più debole. Dopo un voto andato male può chiedere subito il congresso: in difficile gli bastano 40 di forza, in normale 55. Puoi dare spazio alla sua area o isolarla, ma con la stessa persona rende ogni volta meno. Da 30 di forza in su puoi anche chiamare tu il congresso: prima è, più è facile vincerlo.</p></div>'+h.slice(i);return h};
window.RIV130={MV,MOM,moment,step,gain,split,can,steps,on};
})();
