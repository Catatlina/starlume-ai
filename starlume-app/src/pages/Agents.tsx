import{useEffect,useState}from'react';import{api}from'../lib/api';
export default function Agents(){
  const[it,setIt]=useState<any[]>([]);const[l,setL]=useState(true);
  useEffect(()=>{api.agents().then(setIt).catch(()=>setIt([])).finally(()=>setL(false))},[]);
  if(l)return<div className="load"><div className="spin"></div>加载…</div>;
  return<>
    <h1 style={{fontSize:28,fontWeight:700,marginBottom:24}}>Agent 中心</h1>
    <div className="g3">{it.length?it.map(a=><div className="card" key={a.id}><div className="ct">{a.name}</div><p style={{color:'var(--text2)',fontSize:13}}>{a.goal||''}</p><span className="tag tb" style={{marginTop:8}}>运行 {a.runs||0} 次</span></div>):<div className="empty">暂无 Agent</div>}</div></>;
}
