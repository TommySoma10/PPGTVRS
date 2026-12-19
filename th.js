const fs=require('fs');
module.exports=function(file,body){const html=fs.readFileSync(file,'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
global.window=global;global.scrollTo=()=>{};global.localStorage={getItem(){return null},setItem(){},removeItem(){}};
(0,eval)(js+'\nrender=()=>{};\n'+body)};
