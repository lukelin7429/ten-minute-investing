// node tools/apply_distractors.js  -> rewrites distractors in content/days*.js
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');const P=JSON.parse(fs.readFileSync(path.join(__dirname,'distractors.json'),'utf8'));
for(const f of ['days1.js','days2.js']){
  const file=path.join(root,'content',f);let src=fs.readFileSync(file,'utf8');
  global.window={DAYS:[]};eval(src);
  for(const d of window.DAYS){d.quiz.forEach((q,i)=>{const k=d.day+'.'+(i+1);if(!P[k])return;
    const old=q.o.filter((_,j)=>j!==q.a);const neu=P[k];if(neu.length!==3)throw k;
    old.forEach((o,j)=>{const a=JSON.stringify(o),b=JSON.stringify(neu[j]);if(!src.includes(a))throw 'missing '+k+o;src=src.replace(a,b);});});}
  fs.writeFileSync(file,src);
}
console.log('ok');
