/* Arcade perdona, gli altri tre livelli non cambiano: node bots/prova-arcade.js index.html
   Stessa partita, stesso caso, con e senza gli aiuti della v187: in Facile, Normale e Difficile il risultato dev'essere identico cifra per cifra. */
require(require('path').resolve(__dirname,'../th.js'))(process.argv[2]||'index.html',`
const bad=[];const sem=n=>{let s=n;RNG=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648}};Math.random=()=>RNG();
const V0={...VOL216},L0=JSON.stringify(LV194);let conf=0,mag=0,tot=0,gA=0,gB=0;
const gioca=(c,p,d,seed,aiuti)=>{sem(seed);Object.assign(VOL216,V0,aiuti?{}:{fr:0,mx:0});newGame(c,p,'camp');S.diff=d;let g=0;while(S.screen==='campaign'&&g++<16){S.modal=null;S.queue=[];if(S.camp.act>0&&g%2)act('camp','rally');act('endweek')}S.modal=null;return {n:S.lastRes&&S.lastRes.nat?S.lastRes.nat:computeShares().nat,s:S.seats}};
for(const [c,p] of [['IT','PDP'],['IT','PL'],['DE','SDA'],['UK','LAB'],['RO','RPN'],['LU','LPI'],['IS','IFR'],['FR','REN']])for(let k=1;k<4;k++)for(const d of ['easy','norm','hard','arc']){const a=gioca(c,p,d,k*977,true),b=gioca(c,p,d,k*977,false);
 if(d==='arc'){tot++;const x=a.n[p]||0,y=b.n[p]||0;gA+=x;gB+=y;if(x>=y)mag++;if(x-y>.09)bad.push('Arcade regala troppo: '+c+' '+p+' '+((x-y)*100).toFixed(1))}else{conf++;if(JSON.stringify(a)!==JSON.stringify(b))bad.push(d+' cambia: '+c+' '+p)}}
if(mag<tot*.75||gA<=gB)bad.push('Arcade non aiuta: '+mag+' su '+tot);
/* al governo: solo Arcade e Facile hanno aiuti, e quelli di Facile sono gli stessi della v186 */
if(Object.keys(LV194).sort().join()!=='arc,easy')bad.push('aiuti al governo anche in altri livelli');
if(JSON.stringify(LV194.easy)!==JSON.stringify({su:7,st:.65,ri:.08,neg:.7,al:1,cap:0,sup:.7,man:1.8,bis:1}))bad.push('Facile toccato');
const {arc:_x,...CB0}=CB155;if(JSON.stringify(CB0)!==JSON.stringify({easy:{att:1.6,p:4,w:16,g:-3},norm:{att:.8,p:4,w:5,g:-6},hard:{att:1,p:5,w:-1,g:-14}}))bad.push('alleati dopo il voto: toccato un altro livello');
console.log('confronti',conf,'Arcade aiuta',mag,'su',tot,'in media',((gA-gB)/tot*100).toFixed(1),'punti',bad.join(' | '),'FALLITE '+bad.length);
`);
