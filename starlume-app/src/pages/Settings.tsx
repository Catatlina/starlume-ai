import{useEffect,useState}from'react';import{api}from'../lib/api';
export default function Settings(){
  const[prov,setProv]=useState<any[]>([]);const[sett,setSett]=useState<any[]>([]);const[l,setL]=useState(true);
  useEffect(()=>{Promise.all([api.providers(),api.settings()]).then(([p,s])=>{setProv(p);setSett(s)}).finally(()=>setL(false))},[]);
  if(l)return<div className="load"><div className="spin"></div>加载…</div>;
  return<>
    <h1 style={{fontSize:28,fontWeight:700,marginBottom:24}}>设置</h1>
    <div className="g2">
      <div className="card"><div className="ct">AI 模型</div>
        {prov.length?prov.map(p=><div key={p.name} style={{padding:'10px 0',borderBottom:'1px solid var(--border)',display:'flex',justifyContent:'space-between'}}>
          <span style={{fontWeight:500}}>{p.name}</span><span className={'tag '+(p.key_configured?'tg':'tr')}>{p.key_configured?'已配置':'未配置'} · {p.default_model}</span></div>):<div className="empty">非管理员无法查看</div>}
      </div>
      <div className="card"><div className="ct">系统设置</div>
        {sett.length?sett.map(s=><div key={s.key} style={{padding:'10px 0',borderBottom:'1px solid var(--border)',display:'flex',justifyContent:'space-between'}}>
          <span>{s.key}</span><span style={{color:'var(--text3)',fontSize:13}}>{s.value||'(空)'}</span></div>):<div className="empty">非管理员无法查看</div>}
      </div>
    </div></>;
}
