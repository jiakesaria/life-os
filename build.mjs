import fs from 'node:fs';
const read=path=>fs.readFileSync(path,'utf8');
const page=read('dist/index.html');
const initial={tasks:{},note:'',global:[],jobs:[],blocks:[],school:[],habits:[],grad2027:JSON.parse(page.split('const gradPrograms=data.grad2027??=')[1].split(';\n')[0])};
if(!page.includes('/*BOOT_STATE*/null')||initial.grad2027.length!==0)throw Error('Missing app data');
fs.mkdirSync('dist/server',{recursive:true});
fs.writeFileSync('dist/server/index.js',read('worker.mjs')+'\n'+read('valid.js')+'\nconst initial='+JSON.stringify(initial)+';\nconst page='+JSON.stringify(page)+';\n');
