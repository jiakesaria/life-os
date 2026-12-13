function valid(d){
 const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
 const list=(arr,check)=>Array.isArray(arr)&&arr.every(v=>obj(v)&&check(v));
 const str=x=>typeof x==='string';
 return obj(d)&&obj(d.tasks)&&Object.values(d.tasks).every(a=>list(a,x=>str(x.text)))&&
 list(d.global,x=>str(x.text))&&list(d.habits,h=>str(h.name)&&Array.isArray(h.days)&&h.days.every(str))&&
 list(d.jobs,j=>str(j.company)&&str(j.role)&&list(j.steps,s=>str(s.due)&&str(s.type)))&&
 list(d.blocks,b=>str(b.date)&&str(b.time))&&list(d.school,s=>str(s.at)&&[0,1,2].includes(s.tab))&&
 list(d.grad2027,p=>str(p.uni)&&str(p.program)&&str(p.date)&&str(p.links)&&list(p.letters,l=>str(l.name)&&str(l.status)))
}
