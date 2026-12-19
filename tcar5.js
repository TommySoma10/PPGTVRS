require('./th.js')(process.argv[2],`
const errs=[];
for(const [cc,pid,city,role] of [['IT','PDP','NAP','cand'],['IT','PDP','MIL','seg'],['DE','SDA','HAM','seg'],['FR','PSD','LYO','cand'],['US','ADA','LAX','seg'],['JP','LDP','OSA','cand'],['ES','UP','MAD','seg']]){try{
 SETUP.cid=cc;SETUP.pid=pid;SETUP.car=city;newGame(cc,pid,'car');S.opt={};S.car.rep=70;carAct('go:'+role);
 const o=[];
 for(let q=0;q<18&&S.screen!=='over';q++){S.cap=5;S.modal=null;if(S.queue)S.queue.length=0;
  ['prog:lav','prog:fam','prog:gio','prog:imp','cand:mayor','tess','festa','quadri'].forEach(k=>{try{if(k.startsWith('prog')||k.startsWith('cand'))carAct(k);else segAct(k)}catch(e){errs.push(cc+' '+k+' '+e.message)}});
  for(const t of ['par','rap','ele','pan']){S.tab=t;try{const h=renderGov();if(/NaN|undefined/.test(h))errs.push(cc+' ui '+t+' '+(h.match(/.{40}(NaN|undefined).{40}/)||[''])[0])}catch(e){errs.push(cc+' render '+t+' '+e.message)}}
  S.modal=null;if(S.queue)S.queue.length=0;act('endq');
  for(let z=0;z<5;z++){const m=S.modal;if(!m)break;if(m.kind==='segm'&&m.k==='dir')segAct('dir:fight');else if(m.kind==='segm'&&m.k==='cong')segAct('cong:uni');else S.modal=null}
  let g=0;while(S.screen==='campaign'&&g++<14)act('endweek');if(S.screen==='results'){o.push('E'+q);act('toform')}g=0;while(S.screen==='formation'&&g++<12){act('propose');S.modal=null}}
 console.log(cc,role,'cid',S.cid,'screen',S.screen,'t',S.t,'cand',S.car.cand,'conf',S.seg&&Math.round(S.seg.conf),o.join(','),S.over&&S.over.why)}catch(e){errs.push(cc+' '+e.stack.slice(0,400))}}
console.log('NAT ERRS',JSON.stringify(errs.slice(0,10)));
`);
