require('./th.js')('palazzo_v65.html',`
const out=[];const errs=[];
for(let r=0;r<5;r++){try{
 newGame('IT','PDP','car');S.opt={};S.cap=9;
 S.car.rep=100;S.car.ally=100;S.car.base=100;S.car.media=100;
 act('car','mpri');
 let h=0;while(h++<16&&S.screen!=='over'&&!S.car.mayor){S.modal=null;if(S.queue)S.queue.length=0;S.cap=5;S.car.rep=Math.max(S.car.rep,90);
   if(S.screen==='campaign'){act('endweek');continue}
   if(S.screen==='results'){out.push(' results mayorCand '+S.car.mayorCand+' direct '+(S.direct&&S.direct.win)+' me '+S.me);act('toform');let k=0;while(S.screen==='formation'&&k++<12){act('propose');S.modal=null}continue}
   act('endq')}
 out.push('run'+r+' mayor '+S.car.mayor+' cand '+S.car.mayorCand+' name '+S.car.name+' leader '+me().leader+' rname ok')
}catch(e){errs.push(r+' '+e.stack.split('\\n').slice(0,4).join('|'))}}
console.log('@@@'+out.join('\\n')+'\\nERRS '+JSON.stringify(errs));
`);
