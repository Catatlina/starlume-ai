import{useEffect,useState}from'react';import{api}from'../lib/api';
function ex(b:any){if(!b)return'';if(typeof b==='string')return b;if(b.content)return b.content.map((c:any)=>c.text||'').join('\n');return ''}
export default function Novel(){
  const[pr,setPr]=useState<any>(null);const[ch,setCh]=useState<any[]>([]);const[sel,setSel]=useState<any>(null);const[body,setBody]=useState('');const[l,setL]=useState(true);
  useEffect(()=>{api.projects().then(async p=>{const r=p[0];setPr(r);if(r){const c=await api.contents(r.id).catch(()=>[]);setCh(c);if(c.length){const d=await api.content(c[0].id);setSel(d);setBody(ex(d.body))}}setL(false)}).catch(()=>setL(false))},[]);
  async function load(id:string){const d=await api.content(id);setSel(d);setBody(ex(d.body))}
  async function ai(label:string){if(!sel)return;try{const r=await api.engine(`对以下小说进行${label}：\n${body?.slice(0,2000)}`,pr?.id);setBody(r?.output||r?.content||'AI 完成')}catch(x:any){setBody('AI 失败: '+x.message)}}
  if(l)return<div className="load"><div className="spin"></div>加载编辑器…</div>;
  if(!pr)return<div className="card"><div className="empty">请先在控制台创建项目</div></div>;
  return<>
    <h1 style={{fontSize:28,fontWeight:700,marginBottom:4}}>小说创作</h1>
    <p style={{color:'var(--text2)',fontSize:15,marginBottom:24}}>{pr.name} · {ch.length} 章</p>
    <div className="ed">
      <div className="ed-p"><div className="ct" style={{fontSize:14}}>章节</div>
        {ch.length===0?<div className="empty" style={{fontSize:13}}>暂无章节</div>:
          ch.map(c=><button key={c.id} className={'ed-ch'+(c.id===sel?.id?' sel':'')} onClick={()=>load(c.id)}>{c.title||'未命名'}</button>)}
      </div>
      <div className="ed-p"><div className="ct" style={{fontSize:14}}>正文 · {sel?.title||'选择章节'}</div>
        <div style={{fontSize:17,lineHeight:2,whiteSpace:'pre-wrap'}}>{body||'点击左侧章节查看内容'}</div>
      </div>
      <div className="ed-p"><div className="ct" style={{fontSize:14}}>AI 协同</div>
        {['✨ 续写建议','🔧 润色优化','🎨 去AI味','🔍 审核检查'].map((l,i)=>
          <button key={i} className="btn btn-o btn-w btn-b" style={{marginBottom:8}} onClick={()=>ai(l.slice(2))}>{l}</button>)}
      </div>
    </div></>;
}
