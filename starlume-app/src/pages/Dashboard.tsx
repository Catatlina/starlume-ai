import{useEffect,useState}from'react';import{api}from'../lib/api';import{useAuth}from'../lib/auth';
function F(n:number){return n>=10000?(n/10000).toFixed(1)+'万':String(n||0)}
export default function Dashboard(){
  const{user}=useAuth();const[st,setSt]=useState<any>({});const[pr,setPr]=useState<any[]>([]);const[tk,setTk]=useState<any[]>([]);const[l,setL]=useState(true);
  useEffect(()=>{Promise.all([api.stats().catch(()=>({})),api.projects().catch(()=>[]),api.tasks().catch(()=>[])]).then(([s,p,t])=>{setSt(s);setPr(p);setTk(t)}).finally(()=>setL(false))},[]);
  if(l)return<div className="load"><div className="spin"></div>加载中…</div>;
  return<>
    <h1 style={{fontSize:28,fontWeight:700,marginBottom:4}}>工作台</h1>
    <p style={{color:'var(--text2)',fontSize:15,marginBottom:24}}>{user?.display_name} · AI 创作全景</p>
    <div className="stat-row">
      <div className="stat-item"><div className="v">{F(st?.ai_calls)}</div><div className="l">AI 调用次数</div></div>
      <div className="stat-item"><div className="v">{st?.contents||0} 篇</div><div className="l">内容产出</div></div>
      <div className="stat-item"><div className="v">{st?.db_size||'0'}</div><div className="l">数据量</div></div>
      <div className="stat-item"><div className="v">{pr.length}</div><div className="l">项目数</div></div>
    </div>
    <div className="g2">
      <div className="card"><div className="ct">项目</div>
        {pr.length?pr.map(p=><div key={p.id} style={{padding:'12px 0',borderBottom:'1px solid var(--border)',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div><b style={{fontSize:15}}>{p.name}</b><br/><span style={{color:'var(--text3)',fontSize:13}}>{p.description||''}</span></div>
          <span className="tag tg">活跃</span></div>):<div className="empty">暂无项目</div>}
      </div>
      <div className="card"><div className="ct">任务</div>
        {tk.length?tk.map(t=><div key={t.id} style={{padding:'10px 0',borderBottom:'1px solid var(--border)',display:'flex',justifyContent:'space-between'}}>
          <span>{t.name}</span><span className={t.status==='done'?'tag tg':'tag tb'}>{t.status||'pending'}</span></div>):<div className="empty">暂无任务</div>}
      </div>
    </div></>;
}
