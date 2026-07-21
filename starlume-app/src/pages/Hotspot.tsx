import{useEffect,useState}from'react';import{api}from'../lib/api';
function F(n:number){return n>=10000?(n/10000).toFixed(1)+'万':String(n||0)}
export default function Hotspot(){
  const[it,setIt]=useState<any[]>([]);const[l,setL]=useState(true);
  useEffect(()=>{api.hotspots().then(setIt).catch(()=>setIt([])).finally(()=>setL(false))},[]);
  if(l)return<div className="load"><div className="spin"></div>加载热点…</div>;
  return<>
    <h1 style={{fontSize:28,fontWeight:700,marginBottom:4}}>热点中心</h1>
    <p style={{color:'var(--text2)',fontSize:15,marginBottom:24}}>多平台实时热点 · {it.length} 条</p>
    <div className="card card-flush">
      <table><thead><tr><th>标题</th><th>来源</th><th>热度</th></tr></thead>
        <tbody>{it.length?it.map((h,i)=><tr key={h.dedup_key||i}><td><b>{h.title}</b></td><td>{h.source||'-'}</td><td>{F(h.raw_score||0)}</td></tr>):<tr><td colSpan={3}><div className="empty">暂无热点</div></td></tr>}</tbody></table>
    </div></>;
}
