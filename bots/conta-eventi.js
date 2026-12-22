/* Eventi con scelta in 5 anni a settimane, al governo e all’opposizione. Uso: CID0=IT node -e "require('./th.js')('index.html',require('fs').readFileSync('bots/conta-eventi.js','utf8'))" */
const cid=process.env.CID0,all={};let stuck=0;
for(const who of ['gov','opp'])for(let k=1;k<=2;k++){let s=11*k;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296};
const inn=[C[cid].gov.pm,...C[cid].gov.cab,...(C[cid].gov.sup||[])];SETUP.cid=cid;SETUP.pid=who==='gov'?C[cid].gov.pm:C[cid].parties.filter(p=>!p.np&&!p.fixed&&!inn.includes(p.id)).sort((a,b)=>b.tgt-a.tgt)[0].id;SETUP.mode='now';act('start');S.wkmode='w';S.wk=0;
const seen={};let ev=0,rep=0,w=0,quiet=0,maxq=0;const kn={};
for(let i=0;i<260;i++){S.elecT=Math.floor(S.t)+30;S.unity=70;S.ult=null;S.badQ=0;if(S.rival)S.rival.str=10;let g=0,had=0;
 while((S.modal||S.queue.length)&&g++<80){if(!S.modal){popModal();if(!S.modal)break}const m=S.modal,kd=m.kind;kn[kd]=(kn[kd]||0)+1;
  if((kd==='event'||kd==='story'||kd==='arc123')&&m.res==null){const id=kd==='arc123'?S.arc.id+S.arc.i:kd==='story'?m.sid+((S.stories.find(x=>x.id===m.sid)||{}).i):(m.ev&&m.ev.id)||m.id||m.t||'?';if(seen[id])rep++;seen[id]=1;ev++;had=1}
  let b=null;try{const h=renderModal();b=[...h.matchAll(/<button([^>]*)>/g)].map(x=>x[1]).filter(x=>!/disabled/.test(x)).map(x=>[(/data-a="([^"]+)"/.exec(x)||[])[1],(/data-v="([^"]*)"/.exec(x)||[])[1]]).filter(x=>x[0]&&!/help|menu|home/.test(x[0]))}catch(e){console.log('ERR',kd,e.message)}
  if((kd==='event'||kd==='story'||kd==='arc123')&&b&&b.length){const j=b[Math.floor(Math.random()*b.length)];act(j[0],j[1]);if(S.modal===m&&m.res==null){stuck++;console.log('BLOCCATA',cid,who,kd,m.id||m.sid||'',S.arc?S.arc.id+S.arc.i:'',JSON.stringify(j),S.cap)}if(S.modal===m&&m.res!=null)popModal();else if(S.modal===m)S.modal=null}else S.modal=null}
 if(had)quiet=0;else{quiet++;maxq=Math.max(maxq,quiet)}
 if(S.screen!=='gov'&&S.screen!=='ai')break;act('endq');w++}
const a=all[who]=all[who]||{w:0,ev:0,ids:{},rep:0,mq:0,kn:{}};a.w+=w;a.ev+=ev;a.mq=Math.max(a.mq,maxq);a.rep+=rep;Object.keys(seen).forEach(x=>a.ids[x]=1);Object.keys(kn).forEach(x=>a.kn[x]=(a.kn[x]||0)+kn[x])}
Object.entries(all).forEach(([k,a])=>console.log(cid,k,'sett.',a.w,'scelte/anno',(a.ev/a.w*52).toFixed(1),'ripetute',Math.round(100*a.rep/a.ev)+'%','diverse',Object.keys(a.ids).length,'silenzio max',a.mq,'bloccate',stuck,'arc',a.kn.arc123||0));
