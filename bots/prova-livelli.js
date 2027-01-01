/* Guardia della taratura: poche partite per casella, unite per livello, contro la tabella approvata.
   node bots/prova-livelli.js [index.html] [N=25] [JOBS=4] [DA=0]
   Con 100 partite per livello il caso sposta la media di circa 5 punti: il margine di 15 segnala solo gli errori veri.
   Per tarare serve bots/quote.js con N=400. */
const path=require('path'),fs=require('fs'),cp=require('child_process'),os=require('os');
const arg=(k,d)=>{const x=process.argv.find(a=>a.startsWith(k+'='));return x?x.slice(k.length+1):d};
const FILE=path.resolve(process.argv.slice(2).find(a=>/\.html$/.test(a))||path.join(__dirname,'..','index.html'));
/* primo e insegue sono i «grandi» della tabella */
const T={/* v187: in Arcade chi gioca a caso riesce più spesso di prima (era 50), come chiesto */arc:{primo:92,insegue:92,medio:89,piccolo:88,caso:68},easy:{primo:75,insegue:75,medio:71,piccolo:67,caso:33},norm:{primo:58,insegue:58,medio:50,piccolo:42,caso:17},hard:{primo:42,insegue:42,medio:33,piccolo:25,caso:4}};
const N=arg('N','25'),M=15,o=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'liv-')),'r.json'),CL=['primo','insegue','medio','piccolo'],D=Object.keys(T);
cp.execFileSync(process.execPath,[path.join(__dirname,'quote.js'),FILE,'N='+N,'ST=ragiona,caso','DIFF='+D.join(','),'JOBS='+arg('JOBS','4'),'DA='+arg('DA','0'),'OUT='+o],{stdio:['ignore','ignore','inherit'],maxBuffer:1e8});
const R=JSON.parse(fs.readFileSync(o,'utf8'));let bad=0;const ok=(t,c,x)=>{if(!c)bad++;console.log((c?'OK  ':'NO  ')+t+' · '+x)};
const riesce=x=>{const l=x.el[0],z=x.j.sz;return z==='medio'?!!l.in:z==='piccolo'?(l.s||0)>0&&l.v>=x.sh0*4/3:!!l.pm};
const q=(d,s)=>{const g=R.filter(x=>x.el.length&&x.j.diff===d&&x.j.st===s);return 100*g.filter(riesce).length/(g.length||1)};
const att=d=>CL.reduce((a,c)=>a+T[d][c],0)/4,Q={};
D.forEach(d=>{const a=Q[d]=q(d,'ragiona'),b=q(d,'caso');ok('chi ragiona, '+d,Math.abs(a-att(d))<=M,Math.round(a)+'% contro '+Math.round(att(d))+'%');ok('chi gioca a caso, '+d,Math.abs(b-T[d].caso)<=M,Math.round(b)+'% contro '+T[d].caso+'%');ok('ragionare conviene, '+d,a-b>=15,'+'+Math.round(a-b)+' punti')});
ok('ogni livello è più difficile del precedente',Q.arc>Q.easy&&Q.easy>Q.norm&&Q.norm>Q.hard,D.map(d=>Math.round(Q[d])).join(' > '));
const er=R.reduce((a,x)=>a+x.err.length,0);ok('nessun errore nelle partite',!er&&R.length===+N*32,R.length+' partite, errori '+er);
console.log('FALLITE '+bad);
