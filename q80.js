require('./th.js')('palazzo_v65.html',`
const out=[];const errs=[];
for(let r=0;r<6;r++){try{
 newGame('IT','PDP','car');S.opt={};S.cap=9;
 S.car.rep=62;S.car.ally=40;S.car.base=45;S.car.media=30;
 // portare vicino all'elezione cittadina
 let g=0;while(S.elecT-S.t>5&&g++<40){S.modal=null;if(S.queue)S.queue.length=0;act('endq');if(S.screen==='campaign'){break}}
 S.modal=null;S.cap=9;S.car.rep=62;
 const e1=S.screen;
 act('car','mpri');out.push('run'+r+' t '+S.t+' elecT '+S.elecT+' pri '+!!S.car.pri+' scr '+S.screen);
 act('car','refl');out.push(' refl '+JSON.stringify(S.car.refl));
 let h=0;while(h++<14&&S.screen!=='over'){S.modal=null;if(S.queue)S.queue.length=0;S.cap=5;
   if(S.screen==='campaign'){act('endweek');continue}
   if(S.screen==='results'){act('toform');let k=0;while(S.screen==='formation'&&k++<12){act('propose');S.modal=null}continue}
   for(const t of ['pan','par','leg','ele','rap']){S.tab=t;const x=renderGov();if(/NaN|undefined/.test(x))errs.push('ui '+t)}
   act('endq');if(S.car&&S.car.phase==='loc'&&S.car.mayorCand&&r===0&&h<3)out.push(' cand!')}
 out.push(' mayor '+S.car.mayor+' cand '+S.car.mayorCand+' rep '+Math.round(S.car.rep)+' refl '+JSON.stringify(S.car.refl)+' log '+S.log.slice(0,3).map(l=>l.s).join(' / '))
}catch(e){errs.push(r+' '+e.stack.split('\\n').slice(0,4).join('|'))}}
// nazionale
try{newGame('IT','PDP','car');S.car.rep=70;S.car.ally=60;S.car.base=60;S.car.media=40;S.cap=9;
 // forza passaggio nazionale
 act('car','go:seg');out.push('nat phase '+S.car.phase+' cid '+S.cid);S.opt={};
 for(let q=0;q<6;q++){S.cap=6;S.modal=null;if(S.queue)S.queue.length=0;S.tab='par';const x=partyTab();if(q===0&&!/Referendum e riforme/.test(x))errs.push('no referendum card');
  act('car','constp');act('car','refabr');
  if(S.screen==='campaign'){let g=0;while(S.screen==='campaign'&&g++<20){S.modal=null;act('endweek')}continue}
  if(S.screen==='results'){act('toform');let k=0;while(S.screen==='formation'&&k++<12){act('propose');S.modal=null}continue}
  act('endq')}
 out.push('constp '+S.car.constp+' refN '+S.car.refN+' refs '+JSON.stringify(S.refs))}catch(e){errs.push('nat '+e.stack.split('\\n').slice(0,4).join('|'))}
console.log('@@@'+out.join('\\n')+'\\nERRS '+JSON.stringify(errs));
`);
