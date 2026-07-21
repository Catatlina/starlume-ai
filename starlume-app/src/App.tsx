import React,{useState}from'react';import{useAuth}from'./lib/auth';import Login from'./pages/Login';import Dashboard from'./pages/Dashboard';import Novel from'./pages/Novel';import Hotspot from'./pages/Hotspot';import Agents from'./pages/Agents';import Skills from'./pages/Skills';import Plugins from'./pages/Plugins';import Settings from'./pages/Settings';

const NAV=[{k:'dashboard',l:'工作台',d:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'},{k:'novel',l:'小说创作',d:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'},{k:'hotspot',l:'热点中心',d:'M14 2l4 4-4 4M18 6H6a4 4 0 0 0 0 8h1'},{k:'agents',l:'Agent',d:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM6 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1'},{k:'skills',l:'Skill',d:'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z'},{k:'plugins',l:'Plugin',d:'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'},{k:'settings',l:'设置',d:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z'}];

const PAGES:Record<string,()=>React.ReactNode>={dashboard:Dashboard,novel:Novel,hotspot:Hotspot,agents:Agents,skills:Skills,plugins:Plugins,settings:Settings};

export default function App(){
  const{user,logout,loading}=useAuth();const[pg,setPg]=useState('dashboard');
  if(loading)return<div className="load" style={{minHeight:'100vh'}}><div className="spin"></div></div>;
  if(!user)return<Login/>;
  const P=PAGES[pg]||Dashboard;
  return<div className="app">
    <aside className="sidebar">
      <div className="sb-brand"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 2c.4 4.8 3 7.6 7.8 8M12 2c-.4 4.8-3 7.6-7.8 8M12 22c-.4-4.8-3-7.6-7.8-8M12 22c.4-4.8 3-7.6 7.8-8"/></svg><span>Starlume</span></div>
      <nav className="sb-nav">{NAV.map(n=><button key={n.k} className={pg===n.k?'on':''} onClick={()=>setPg(n.k)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={n.d}/></svg><span>{n.l}</span></button>)}</nav>
      <div className="sb-user"><div className="sb-av">{user.display_name[0].toUpperCase()}</div><span>{user.display_name}</span><button className="btn btn-g btn-s" style={{marginLeft:'auto'}} onClick={logout}>退出</button></div>
    </aside>
    <main className="main"><P/></main>
  </div>;
}
