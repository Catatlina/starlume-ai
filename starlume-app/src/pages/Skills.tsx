import{useEffect,useState}from'react';import{api}from'../lib/api';
export default function Skills(){
  const[it,setIt]=useState<any[]>([]);const[l,setL]=useState(true);
  useEffect(()=>{api.skills().then(setIt).catch(()=>setIt([])).finally(()=>setL(false))},[]);
  if(l)return<div className="load"><div className="spin"></div>加载…</div>;
  return<>
    <h1 style={{fontSize:28,fontWeight:700,marginBottom:24}}>Skill 中心</h1>
    <div className="g3">{it.length?it.map(s=><div className="card" key={s.id}><div className="ct">{s.name}</div><p style={{color:'var(--text2)',fontSize:13}}>{s.description||''}</p><span className={'tag '+(s.category==='novel'?'tg':s.category==='editing'?'to':'tb')} style={{marginTop:8}}>{s.category||'tool'}</span></div>):<div className="empty">暂无 Skill</div>}</div></>;
}
