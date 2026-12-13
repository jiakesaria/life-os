import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const db=new DatabaseSync(':memory:');
db.exec(readFileSync('drizzle/0000_planners.sql','utf8'));
const env={DB:{prepare(sql){const stmt=db.prepare(sql);return {bind(...args){return {first:()=>stmt.get(...args),run:()=>({meta:stmt.run(...args)})}}}}}};
const worker=(await import('./dist/server/index.js')).default;
const get=(id,path='/',update)=>worker.fetch(new Request('https://example.org'+path,{headers:id?{'oai-authenticated-user-id':id,'Content-Type':'application/json','X-Life-OS':'save'}:{},...(update?{method:'PUT',body:JSON.stringify(update)}:{})}),env);
assert.equal((await get()).status,401);
const state=async id=>{
 const page=await (await get(id)).text();
 const js=page.split('<script>')[1].split('</script>')[0];
 new vm.Script(js);
 return JSON.parse(js.split('const boot=')[1].split(';\n')[0])
};
const one=await state('one');
assert.equal(one.data.grad2027.length,0);
one.data.habits.push({name:'Read </script>',days:['2026-12-12']});
assert.equal((await get('one','/api/planner',one)).status,200);
assert.equal((await get('one','/api/planner',one)).status,409);
assert.equal((await state('one')).data.habits[0].name,'Read </script>');
assert.equal((await state('two')).data.habits.length,0);
assert.equal((await get('one','/api/planner',{version:2,data:{}})).status,400);
console.log('Planner persistence, isolation and conflict checks passed');
