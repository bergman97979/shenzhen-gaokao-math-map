
'use strict';
const katex=require('../vendor/katex.js');
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const data=name=>JSON.parse(fs.readFileSync(path.join(__dirname,'../data/'+name+'.json'),'utf8'));
let count=0;
function walk(value,prefix){
 if(typeof value==='string'){
  const p=value.split('$');assert.equal(p.length%2,1,prefix);
  for(let i=1;i<p.length;i+=2){
   try{katex.renderToString(p[i],{throwOnError:true,trust:false,strict:'error'});count++}
   catch(err){throw new Error(prefix+' '+err.message)}
  }
 }else if(value&&typeof value==='object')for(const [k,v] of Object.entries(value))walk(v,prefix+'/'+k);
}
for(const name of ['worked','path','coach','focus','compass','writing'])walk(data(name),name);
console.log('KaTeX',count);
