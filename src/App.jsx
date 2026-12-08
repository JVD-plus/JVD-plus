import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate, Link, useNavigate, useLocation } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import { 
  Globe2, Sparkles, LayoutDashboard, Activity, Users, GraduationCap, 
  WandSparkles, Store, Trophy, Settings, Bell, Menu, X, ArrowUpRight,
  ChevronRight, ShieldCheck, Zap, LogOut, LogIn, UserPlus, Compass,
  CheckCircle2, LockKeyhole, Mail, Eye, EyeOff
} from 'lucide-react';

const modules = [
  {name:'JVD Pulse', desc:'Goals, routines and personal progress', icon:Activity, path:'/app/pulse', tag:'LifeFlow'},
  {name:'JVD Universe', desc:'A community to connect and share', icon:Users, path:'/app/universe', tag:'Community'},
  {name:'JVD Academy', desc:'Learn skills and track your growth', icon:GraduationCap, path:'/app/academy', tag:'Learning'},
  {name:'JVD Intelligence', desc:'Your future AI-powered creative workspace', icon:WandSparkles, path:'/app/intelligence', tag:'AI Studio'},
  {name:'Creator Hub', desc:'Build your profile, portfolio and ideas', icon:Store, path:'/app/creator', tag:'Create'},
  {name:'Global Challenges', desc:'Take part in positive global missions', icon:Trophy, path:'/app/challenges', tag:'Challenges'},
];

function Brand({small=false}) {
  return <Link to="/" className={`brand ${small?'brand-small':''}`}><span className="brand-mark"><Globe2 size={22}/><i/></span><span>JVD<span className="brand-plus">+</span><small>POWERED BY JIM</small></span></Link>;
}

function Topbar({onMenu}) {
  return <header className="topbar"><button className="icon-btn mobile-menu" onClick={onMenu}><Menu/></button><Brand/><nav className="top-links"><a href="#ecosystem">Ecosystem</a><a href="#vision">Our vision</a><Link to="/login">Sign in</Link></nav><Link className="btn btn-primary btn-small" to="/signup">Join JVD-plus <ArrowUpRight size={16}/></Link></header>;
}

function Landing() {
  return <div className="landing">
    <Topbar/>
    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse-dot"/> THE NEXT CHAPTER OF DIGITAL LIFE</div>
          <h1>One world.<br/><span>More possibilities.</span></h1>
          <p className="hero-lead">A connected space for your everyday life, learning, creativity and community. Your journey starts here.</p>
          <div className="hero-actions"><Link className="btn btn-primary" to="/signup">Explore JVD-plus <ArrowUpRight size={17}/></Link><a className="btn btn-ghost" href="#ecosystem"><Compass size={17}/> Discover the ecosystem</a></div>
          <div className="hero-proof"><div className="avatar-stack"><b>J</b><b>+</b><b>∞</b></div><span>Built to grow with your ambitions</span></div>
        </div>
        <div className="orbital-scene" aria-label="Glowing global network illustration">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
          <div className="planet"><div className="planet-grid"/><Globe2 size={112} strokeWidth={0.7}/></div>
          <span className="float-chip chip-one"><Activity size={15}/> LifeFlow</span>
          <span className="float-chip chip-two"><Users size={15}/> Community</span>
          <span className="float-chip chip-three"><Sparkles size={15}/> Intelligence</span>
          <span className="star star-a">✦</span><span className="star star-b">✧</span><span className="star star-c">✦</span><span className="star star-d">✧</span>
        </div>
      </section>
      <section className="ticker"><span>DISCOVER</span><i>✦</i><span>CREATE</span><i>✦</i><span>CONNECT</span><i>✦</i><span>LEARN</span><i>✦</i><span>GROW</span></section>
      <section className="section wrap" id="ecosystem">
        <div className="section-heading"><div><div className="eyebrow">THE JVD-PLUS ECOSYSTEM</div><h2>Everything moves<br/><span>forward together.</span></h2></div><p>One expandable platform. Different spaces for the things that matter in your digital life.</p></div>
        <div className="module-grid">{modules.map((m,i)=><article className="module-card" key={m.name}><div className="module-top"><span className="module-icon"><m.icon size={21}/></span><span className="module-number">0{i+1}</span></div><div className="module-tag">{m.tag}</div><h3>{m.name}</h3><p>{m.desc}</p><span className="card-arrow"><ArrowUpRight size={17}/></span></article>)}</div>
      </section>
      <section className="vision-band" id="vision"><div className="wrap vision-inner"><div className="eyebrow">BUILT FOR WHAT'S NEXT</div><h2>A platform that can<br/><span>evolve with you.</span></h2><p>JVD-plus is being developed in phases, with a foundation designed to welcome new tools, communities and experiences over time.</p><Link className="btn btn-primary" to="/signup">Be part of the journey <ChevronRight size={17}/></Link></div></section>
    </main>
    <footer className="footer wrap"><Brand small/><span>© {new Date().getFullYear()} JVD-plus. Powered by J International Marketing.</span><span className="footer-note">A new digital ecosystem in the making.</span></footer>
  </div>;
}

function AuthPage({mode}) {
  const navigate=useNavigate(); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [busy,setBusy]=useState(false); const [message,setMessage]=useState(''); const [show,setShow]=useState(false);
  async function submit(e){e.preventDefault();setMessage('');if(!isSupabaseConfigured){setMessage('Supabase connection is not configured yet. Add your Project URL and Publishable key to the .env file first.');return;}setBusy(true);
    try { const result=mode==='signup'?await supabase.auth.signUp({email,password}):await supabase.auth.signInWithPassword({email,password}); if(result.error) throw result.error; if(mode==='signup') setMessage('Account request submitted. Check your email if email confirmation is enabled.'); else navigate('/app'); }
    catch(err){setMessage(err.message||'Something went wrong. Please try again.');} finally{setBusy(false);}
  }
  return <div className="auth-shell"><div className="auth-art"><Brand/><div className="auth-art-content"><div className="eyebrow">YOUR WORLD, CONNECTED</div><h1>Make room for<br/><span>what's possible.</span></h1><p>Life. Learning. Ideas. Community. All moving forward together.</p><div className="auth-globe"><Globe2 size={170}/><span>✦</span></div></div><div className="auth-foot">JVD-plus · Powered by JIM</div></div><div className="auth-form-side"><Link to="/" className="back-link">← Back to home</Link><div className="auth-form-wrap"><div className="eyebrow">{mode==='signup'?'START YOUR JOURNEY':'WELCOME BACK'}</div><h2>{mode==='signup'?'Create your account':'Sign in to JVD-plus'}</h2><p>{mode==='signup'?'Your connected digital space begins with one step.':'Continue your journey across the JVD-plus ecosystem.'}</p><form onSubmit={submit}><label>Email address</label><div className="field"><Mail size={17}/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/></div><label>Password</label><div className="field"><LockKeyhole size={17}/><input type={show?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" minLength="6" required/><button type="button" className="field-action" onClick={()=>setShow(!show)}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div><button className="btn btn-primary auth-submit" disabled={busy}>{busy?'Please wait…':mode==='signup'?'Create account':'Sign in'} <ArrowUpRight size={17}/></button></form>{message&&<div className="notice">{message}</div>}<div className="auth-switch">{mode==='signup'?'Already have an account?':'New to JVD-plus?'} <Link to={mode==='signup'?'/login':'/signup'}>{mode==='signup'?'Sign in':'Create an account'}</Link></div><div className="secure-note"><ShieldCheck size={15}/> Secure account access powered by Supabase</div></div></div></div>;
}

function AppLayout({children,user,onSignOut}) {
  const [open,setOpen]=useState(false); const location=useLocation();
  return <div className="app-shell"><aside className={`sidebar ${open?'sidebar-open':''}`}><div className="side-brand"><Brand/></div><div className="side-label">WORKSPACE</div><Link to="/app" className={`side-link ${location.pathname==='/app'?'active':''}`}><LayoutDashboard/> Overview</Link>{modules.map(m=><Link key={m.path} to={m.path} className={`side-link ${location.pathname===m.path?'active':''}`}><m.icon/> {m.name}</Link>)}<div className="side-spacer"/><div className="side-user"><div className="user-avatar">{user?.email?.[0]?.toUpperCase()||'J'}</div><div className="user-meta"><b>{user?.email||'JVD Member'}</b><small>Member workspace</small></div><button className="icon-btn" title="Sign out" onClick={onSignOut}><LogOut size={17}/></button></div></aside>{open&&<button className="sidebar-scrim" onClick={()=>setOpen(false)} aria-label="Close menu"/>}<main className="app-main"><header className="dash-top"><button className="icon-btn mobile-menu" onClick={()=>setOpen(!open)}><Menu/></button><div><span className="top-kicker">JVD-PLUS / WORKSPACE</span><b>Your digital space</b></div><div className="dash-actions"><span className="status-pill"><i/> Foundation release</span><button className="icon-btn"><Bell size={18}/></button></div></header><div className="dash-content">{children}</div></main></div>;
}

function Dashboard({user}) {
  return <><div className="welcome-row"><div><div className="eyebrow">YOUR SPACE TO GROW</div><h1>Welcome to your <span>universe.</span></h1><p>Your JVD-plus journey starts here. Choose a space to explore.</p></div><div className="welcome-orb"><Globe2 size={54}/></div></div><div className="stats-grid"><div className="stat-card"><span>YOUR WORKSPACE</span><b>Ready to explore</b><small><CheckCircle2 size={14}/> Account area created</small></div><div className="stat-card"><span>ECOSYSTEM</span><b>6 connected spaces</b><small><Zap size={14}/> Expandable foundation</small></div><div className="stat-card"><span>YOUR NEXT STEP</span><b>Start with JVD Pulse</b><small><Activity size={14}/> Build your daily flow</small></div></div><div className="dash-section-title"><div><div className="eyebrow">EXPLORE YOUR ECOSYSTEM</div><h2>Choose your next space</h2></div><span className="muted">More experiences will be added in future releases</span></div><div className="dash-module-grid">{modules.map((m,i)=><Link to={m.path} className="dash-module" key={m.name}><span className="module-icon"><m.icon size={21}/></span><span className="module-number">0{i+1}</span><h3>{m.name}</h3><p>{m.desc}</p><span className="open-module">Explore space <ArrowUpRight size={15}/></span></Link>)}</div></>;
}

function ModulePage({module}) {
  const Icon=module.icon;
  return <div className="module-page"><Link to="/app" className="back-link">← Workspace overview</Link><div className="module-hero-icon"><Icon size={30}/></div><div className="eyebrow">{module.tag.toUpperCase()} / JVD-PLUS</div><h1>{module.name}</h1><p>{module.desc}.</p><div className="coming-panel"><Sparkles size={24}/><h2>This space is being built.</h2><p>This is part of the JVD-plus platform foundation. Its working features, database structure and permissions will be implemented in the next development phase.</p><span className="status-pill"><i/> Foundation stage</span></div></div>;
}

function Protected({user,children}) { return user?children:<Navigate to="/login" replace/>; }

export default function App(){
  const [user,setUser]=useState(null); const [checking,setChecking]=useState(true);
  useEffect(()=>{if(!supabase){setChecking(false);return;}supabase.auth.getSession().then(({data})=>{setUser(data.session?.user??null);setChecking(false);});const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>setUser(session?.user??null));return()=>subscription.unsubscribe();},[]);
  async function signOut(){if(supabase) await supabase.auth.signOut();setUser(null);}
  if(checking)return <div className="loading-screen"><Globe2/><span>Preparing your JVD-plus space…</span></div>;
  return <Routes><Route path="/" element={<Landing/>}/><Route path="/login" element={<AuthPage mode="login"/>}/><Route path="/signup" element={<AuthPage mode="signup"/>}/><Route path="/app" element={<Protected user={user}><AppLayout user={user} onSignOut={signOut}><Dashboard user={user}/></AppLayout></Protected>}/>{modules.map(m=><Route key={m.path} path={m.path} element={<Protected user={user}><AppLayout user={user} onSignOut={signOut}><ModulePage module={m}/></AppLayout></Protected>}/>)} /><Route path="*" element={<Navigate to="/" replace/>}/></Routes>;
}
