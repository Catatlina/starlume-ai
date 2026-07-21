import{useState,FormEvent}from'react';import{useAuth}from'../lib/auth';
export default function Login(){
  const{login,register}=useAuth();const[m,setM]=useState<'login'|'register'>('login');
  const[e,setE]=useState('');const[p,setP]=useState('');const[n,setN]=useState('');
  const[err,setErr]=useState('');const[s,setS]=useState(false);
  async function sub(ev:FormEvent){ev.preventDefault();setErr('');setS(true);
    try{if(m==='login')await login(e,p);else await register(e,p,n)}catch(x:any){setErr(x.message)}finally{setS(false)}}
  return<div className="login-wrap"><div className="login-card">
    <div style={{textAlign:'center',marginBottom:28}}>
      <svg viewBox="0 0 24 24" width="40" height="40" style={{color:'var(--primary)'}}><path d="M12 2c.4 4.8 3 7.6 7.8 8M12 2c-.4 4.8-3 7.6-7.8 8M12 22c-.4-4.8-3-7.6-7.8-8M12 22c.4-4.8 3-7.6 7.8-8" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg>
      <h2 style={{fontSize:20,marginTop:8}}>Starlume</h2><p style={{color:'var(--text3)',fontSize:15,marginTop:4}}>AI 创作工作台</p></div>
    <div className="tabs"><button className={m==='login'?'on':''} onClick={()=>{setM('login');setErr('')}}>登录</button>
      <button className={m==='register'?'on':''} onClick={()=>{setM('register');setErr('')}}>注册</button></div>
    {err&&<div className="err">{err}</div>}
    <form onSubmit={sub}>
      <label>邮箱</label><input type="email" value={e} onChange={x=>setE(x.target.value)} placeholder="your@email.com" required style={{marginBottom:16}}/>
      {m==='register'&&<><label>显示名称</label><input value={n} onChange={x=>setN(x.target.value)} placeholder="你的名字" required style={{marginBottom:16}}/></>}
      <label>密码</label><input type="password" value={p} onChange={x=>setP(x.target.value)} placeholder="••••••••" required minLength={8} style={{marginBottom:20}}/>
      <button className="btn btn-p btn-w" disabled={s}>{s?'处理中…':m==='login'?'登录':'创建账户'}</button>
    </form></div></div>;
}
