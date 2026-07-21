const BASE='/api/v1';
let TOKEN=localStorage.getItem('st_token')||null;
export function setToken(t:string){TOKEN=t;localStorage.setItem('st_token',t)}
export function getToken(){return TOKEN}
export function clearToken(){TOKEN=null;localStorage.removeItem('st_token')}

async function r<T>(path:string,opts:RequestInit={}):Promise<T>{
  const h:Record<string,string>={'Content-Type':'application/json'};
  if(TOKEN)h['Authorization']='Bearer '+TOKEN;
  const res=await fetch(BASE+path,{headers:h,...opts});
  if(!res.ok){const b=await res.json().catch(()=>({}));throw new Error(b.message||b.detail||`${res.status}`)}
  const d=await res.json();
  return(d&&d.data!==undefined?d.data:d)as T;
}

export const api={
  login:(email:string,password:string)=>r<{access_token:string,user:{id:number,email:string,display_name:string}}>('/auth/login',{method:'POST',body:JSON.stringify({email,password})}),
  register:(email:string,password:string,display_name:string)=>r<{access_token:string,user:{id:number,email:string,display_name:string}}>('/auth/register',{method:'POST',body:JSON.stringify({email,password,display_name})}),
  me:()=>r<{id:number,email:string,display_name:string}>('/auth/me'),
  stats:()=>r<{ai_calls:number,contents:number,db_size:string}>('/stats/overview'),
  projects:()=>r<any[]>('/projects'),
  tasks:()=>r<any[]>('/tasks'),
  hotspots:()=>r<{hotspots:any[]}>('/hotspots').then(d=>d?.hotspots||[]),
  agents:()=>r<{items:any[]}>('/agents').then(d=>d?.items||[]),
  skills:()=>r<{items:any[]}>('/skills').then(d=>d?.items||[]),
  plugins:()=>r<any[]>('/plugins'),
  contents:(pid:string)=>r<any[]>(`/contents?project_id=${pid}&limit=50`),
  content:(id:string)=>r<any>('/contents/'+id),
  engine:(prompt:string,pid?:string)=>r<any>('/engine/chat',{method:'POST',body:JSON.stringify({messages:[{role:'user',content:prompt}],context:pid?{project_id:pid}:undefined})}),
  providers:()=>r<any[]>('/admin/providers').catch(()=>[]),
  settings:()=>r<any[]>('/admin/settings').catch(()=>[]),
};
