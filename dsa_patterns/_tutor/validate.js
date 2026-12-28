// Runs every lesson trace; checks code tags and answer indexes. node _tutor/validate.js
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const ENG=fs.readFileSync(path.join(__dirname,'engine.js'),'utf8');
const parseTree=eval('('+ENG.match(/function parseTree[\s\S]*?\n}/)[0]+')'),TREE=eval('('+ENG.match(/function TREE[\s\S]*?\n}/)[0]+')');
const parseIv=eval('('+fs.readFileSync(path.join(__dirname,'engine.js'),'utf8').match(/function parseIv[\s\S]*?\n}/)[0]+')');
const A=(v,o={})=>({k:'A',v,...o}),G=(v,o={})=>({k:'G',v,...o}),N=(nodes,edges,o={})=>({k:'N',nodes,edges,...o}),S=(label,v)=>({k:'S',label,v}),I=(v,o={})=>({k:'I',v,...o});
let bad=0,n=0;
for(const d of fs.readdirSync(root).sort()){
  if(!/^\d\d_/.test(d)||d.startsWith('01_'))continue;
  try{
    const html=fs.readFileSync(path.join(root,d,'index.html'),'utf8');
    new Function(html.split('<script>')[1].split('</script>')[0]);
    const src=html.split('const LESSON = ')[1].split('\nconst MORE = ')[0];
    const M=eval('('+html.split('\nconst MORE = ')[1].split('\nmount(LESSON,')[0].replace(/;\s*$/,'')+')');
    const L=eval('('+src.replace(/;\s*$/,'')+')');
    const errs=[],walks=[{code:L.code,trace:L.trace,...M.first},...(M.walks||[])],sum=[];
    for(const w of walks){
    const tags=new Set([...w.code.matchAll(/#@(\w+)/g)].map(m=>m[1])),frames=[];
    if(w.check){const c=w.check(structuredClone(w.inputs));if(c)errs.push('default fails check: '+c);}
    w.trace((t,say,views=[],vars={},ask)=>{if(frames.length>600)throw Error('runaway');frames.push(structuredClone({t,say,views,vars,ask}));},structuredClone(w.inputs||{}));
    for(const f of frames){
      if(!tags.has(f.t))errs.push('tag '+f.t);
      if(f.ask){const[,o,a]=f.ask;if(!(a>=0&&a<o.length)||new Set(o).size!==o.length)errs.push('ask '+JSON.stringify(f.ask));}
      if(/undefined|NaN/.test(JSON.stringify([f.say,f.views,f.vars,f.ask])))errs.push('undefined: '+f.say);
    }
    sum.push(frames.length+'/'+frames.filter(f=>f.ask).length+' '+frames.at(-1).say);
    }
    if(M.drive){const D=M.drive,st=D.init();let k=0;while(!D.done(st)&&k++<80){const acts=D.actions(st),r=D.right(st);if(!(r>=0&&r<acts.length)||new Set(acts).size!==acts.length){errs.push('drive action '+acts+' '+r);break;}if(/undefined|NaN/.test(D.ask(st)+JSON.stringify(D.view(st))+D.go(st)))errs.push('drive undefined');}if(!D.done(st))errs.push('drive never ends');try{D.view(st)}catch(e){errs.push('drive final view: '+e.message)}sum.push('drive '+k+': '+D.done(st));}
    n++;
    console.log(d,'\n   '+sum.join('\n   '),errs.length?'\n   ERR '+[...new Set(errs)].slice(0,4):'');
    bad+=errs.length;
  }catch(e){bad++;console.log(d,'FAIL',e.message);}
}
console.log('lessons',n,'problems',bad);
