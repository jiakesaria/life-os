const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
const reply=(value,status=200)=>Response.json(value,{status,headers});
const load=async(db,id)=>db.prepare('SELECT revision,payload FROM planners WHERE owner=?').bind(id).first();
export default {
 async fetch(req,env){
  const id=req.headers.get('oai-authenticated-user-id');
  if(!id)return reply({error:'Sign in required'},401);
  const url=new URL(req.url);
  if(!['/','/index.html','/api/planner'].includes(url.pathname))return reply({},404);
  const api=url.pathname==='/api/planner';
  if(req.method==='GET'){
   let record=await load(env.DB,id);
   if(!record){
    await env.DB.prepare('INSERT OR IGNORE INTO planners(owner,revision,payload,updated_at) VALUES (?,1,?,?)').bind(id,JSON.stringify(initial),Date.now()).run();
    record=await load(env.DB,id);
   }
   if(api)return reply({revision:record.revision});
   const state=JSON.stringify({version:record.revision,data:JSON.parse(record.payload)}).replaceAll('<','\\u003c');
   return new Response(page.replace('/*BOOT_STATE*/null',()=>state),{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; img-src data:; script-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'self'"}});
  }
  if(!api||req.method!=='PUT')return reply({},405);
  if(req.headers.get('X-Life-OS')!=='save'||!req.headers.get('content-type')?.startsWith('application/json'))return reply({},403);
  const body=await req.text();
  if(new TextEncoder().encode(body).length>1500000)return reply({},413);
  let value;try{value=JSON.parse(body)}catch{return reply({},400)}
  if(!Number.isSafeInteger(value?.version)||!valid(value.data))return reply({},400);
  const result=await env.DB.prepare('UPDATE planners SET revision=revision+1,payload=?,updated_at=? WHERE owner=? AND revision=?').bind(JSON.stringify(value.data),Date.now(),id,value.version).run();
  return result.meta.changes===1?reply({version:value.version+1}):reply({error:'Version changed'},409);
 }
};
