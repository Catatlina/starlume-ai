import{useEffect,useState}from'react';import{api}from'../lib/api';
export default function Plugins(){
  const[it,setIt]=useState<any[]>([]);const[l,setL]=useState(true);
  useEffect(()=>{api.plugins().then(setIt).catch(()=>setIt([])).finally(()=>setL(false))},[]);
  if(l)return<div className="load"><div className="spin"></div>加载…</div>;
  return<>
    <h1 style={{fontSize:28,fontWeight:700,marginBottom:24}}>Plugin 中心</h1>
    <div className="g3">{it.length?it.map(p=><div className="card" key={p.id}><div className="ct">{p.name}</div><p style={{color:'var(--text2)',fontSize:13}}>{p.desc||''}</p>
      <div style={{marginTop:8,display:'flex',gap:6}}><span className="tag tg">{p.installed?'已安装':'可安装'}</span><span className={'tag '+(p.enabled?'tb':'tr')}>{p.enabled?'启用':'禁用'}</span></div></div>):<div className="empty">暂无 Plugin</div>}</div></>;
}
