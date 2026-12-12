import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate, Link, useNavigate, useLocation } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import { Globe2, Sparkles, LayoutDashboard, Activity, Users, GraduationCap, WandSparkles, Store, Trophy, Bell, Menu, ArrowUpRight, ChevronRight, ShieldCheck, Zap, LogOut, Compass, CheckCircle2, LockKeyhole, Mail, Eye, EyeOff, Play, Target, Flame, BookOpen, BriefcaseBusiness, Orbit, Star, MessageCircle, Heart, Search, Plus, ArrowRight, Crown } from 'lucide-react';

const modules = [
 {name:'JVD Life Intelligence',short:'Life Intelligence',desc:'Your personal command centre for planning, goals, routines and smarter everyday decisions.',icon:WandSparkles,path:'/app/intelligence',tag:'PERSONAL AI',tone:'violet',features:['Daily intelligence','Smart planning','Personal goals']},
 {name:'JVD Universe',short:'Universe',desc:'A welcoming social space for sharing ideas, meeting people and building communities worldwide.',icon:Users,path:'/app/universe',tag:'GLOBAL COMMUNITY',tone:'pink',features:['Community feed','Creator profiles','Worldwide connections']},
 {name:'JVD Academy',short:'Academy',desc:'Learn practical skills through guided lessons, challenges and progress milestones.',icon:GraduationCap,path:'/app/academy',tag:'LEARN & LEVEL UP',tone:'cyan',features:['Learning paths','Skill challenges','Achievements']},
 {name:'JVD Creator & Business Hub',short:'Creator Hub',desc:'A workspace for creators and businesses to shape ideas, showcase work and grow.',icon:BriefcaseBusiness,path:'/app/creator',tag:'CREATE & GROW',tone:'orange',features:['Creator portfolio','Business toolkit','Collaboration']},
 {name:'JVD Global Challenges',short:'Global Challenges',desc:'Take part in positive missions, friendly competitions and shared community goals.',icon:Trophy,path:'/app/challenges',tag:'PLAY A PART',tone:'green',features:['Global missions','Leaderboards','Badges & rewards']},
];
function Brand({small=false}) { return <Link to="/" className={`brand ${small?'brand-small':''}`}><span className="brand-mark"><Globe2 size={22}/><i/></span><span>JVD<span className="brand-plus">+</span><small>POWERED BY JIM</small></span></Link>; }
function Topbar(){return <header className="topbar"><Brand/><nav className="top-links"><a href="#ecosystem">Ecosystem</a><a href="#experience">Experience</a><a href="#vision">Our vision</a><Link to="/login">Sign in</Link></nav><Link className="btn btn-primary btn-small" to="/signup">Get started <ArrowUpRight size={16}/></Link></header>}
function GlobeVisual(){return <div className="globe-stage globe-stage-v3"><div className="space-stars stars-layer-a"/><div className="space-stars stars-layer-b"/><div className="nebula nebula-a"/><div className="nebula nebula-b"/><div className="globe-orbit orbit orbit-a"><i className="orbit-node node-cyan"/></div><div className="globe-orbit orbit orbit-b"><i className="orbit-node node-violet"/></div><div className="globe-orbit orbit orbit-c"><i className="orbit-node node-blue"/></div><div className="globe-halo halo-v3"/><div className="globe-ball globe-ball-v3"><div className="globe-ocean-glow"/><div className="globe-latitudes"/><div className="globe-longitudes"/><svg className="globe-map" viewBox="0 0 320 320" aria-hidden="true"><defs><linearGradient id="landGlow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b5ffe9"/><stop offset=".48" stopColor="#39cbb9"/><stop offset="1" stopColor="#167f9c"/></linearGradient><filter id="landShadow"><feGaussianBlur stdDeviation="2.5"/></filter></defs><g fill="url(#landGlow)" stroke="#9efff0" strokeWidth="1.2" opacity=".95"><path d="M47 78l16-17 20-7 12 8 19-3 10 13-7 13-18 5-8 17-16 5-9 18-14-5-5-19-14-8z"/><path d="M101 135l16 5 9 17-5 21-10 16-3 28-11 24-12-12 3-26-9-20 6-23z"/><path d="M153 69l18-13 23 3 13 12 24-2 20 13-6 15-22 5-10 14-17-4-11 13-19-4-11-19-19-8z"/><path d="M174 127l18-8 17 10 8 22-8 24-13 14-5 29-17 15-13-18 4-25-9-17 8-24z"/><path d="M239 190l18-9 16 8 3 17-15 11-18-7z"/><path d="M119 45l10-8 14 4-2 11-13 5z"/></g><g fill="none" stroke="#d5fff7" strokeWidth="1" opacity=".28"><path d="M42 112Q160 55 278 112"/><path d="M53 173Q160 125 267 173"/><path d="M75 226Q160 195 245 226"/></g></svg><div className="globe-shine globe-shine-v3"/><div className="globe-specular"/></div><div className="globe-atmosphere"/><span className="satellite satellite-one"><Sparkles size={16}/></span><span className="satellite satellite-two"><Star size={13}/></span><span className="satellite satellite-three"><Zap size={15}/></span><span className="satellite satellite-four"><Orbit size={14}/></span><div className="globe-label label-one"><Activity size={15}/> Life, in flow</div><div className="globe-label label-two"><Users size={15}/> One connected world</div><div className="globe-label label-three"><Sparkles size={15}/> Intelligence, reimagined</div><div className="globe-data data-one"><i/> GLOBAL NETWORK <b>CONNECTED</b></div><div className="globe-data data-two"><span>✦</span> IDEAS IN ORBIT</div><div className="globe-caption"><span className="live-dot"/> A universe of possibilities</div></div>}
function MiniPreview({type}){if(type==='violet')return <div className="mini-preview ai-preview"><div className="preview-top"><span>YOUR DAY, IN FOCUS</span><span className="preview-live">● LIVE CONCEPT</span></div><div className="ai-orb"><Sparkles size={28}/></div><b>Your next move starts here.</b><div className="preview-bars"><i/><i/><i/></div><div className="preview-bottom"><span><Target size={13}/> Goals</span><span><Activity size={13}/> Daily flow</span></div></div>;if(type==='pink')return <div className="mini-preview social-preview"><div className="preview-top"><span>JVD UNIVERSE</span><span>◉  COMMUNITY</span></div><div className="social-post"><div className="post-avatar">J</div><div><b>Creative minds, together</b><small>Share a thought with the world</small></div><Heart size={16}/></div><div className="social-art"><span>IDEAS</span><b>CONNECT<br/>CREATE<br/>INSPIRE</b><i>✦</i></div><div className="preview-bottom"><span><MessageCircle size={13}/> Conversations</span><span><Users size={13}/> Communities</span></div></div>;if(type==='cyan')return <div className="mini-preview academy-preview"><div className="preview-top"><span>JVD ACADEMY</span><span>LEARNING PATH</span></div><div className="course-art"><BookOpen size={36}/><span>LEARN<br/>SOMETHING<br/>NEW</span></div><div className="course-progress"><div><b>Creative skills</b><small>Learning journey</small></div><strong>68%</strong></div><div className="progress-track"><i/></div><div className="preview-bottom"><span>✦ Milestones</span><span>⌁ Skill growth</span></div></div>;if(type==='orange')return <div className="mini-preview creator-preview"><div className="preview-top"><span>CREATOR STUDIO</span><span>YOUR WORKSPACE</span></div><div className="creator-canvas"><div className="canvas-tile tile-one">MAKE<br/>IT<br/>MATTER</div><div className="canvas-tile tile-two"><Sparkles size={25}/></div><div className="canvas-tile tile-three">BRAND<br/>IDEAS</div></div><div className="preview-bottom"><span><BriefcaseBusiness size={13}/> Portfolio</span><span><Zap size={13}/> Growth tools</span></div></div>;return <div className="mini-preview challenge-preview"><div className="preview-top"><span>GLOBAL CHALLENGES</span><span>WORLDWIDE</span></div><div className="challenge-trophy"><Trophy size={48}/><span>✦</span></div><b>Small actions. Shared impact.</b><div className="challenge-ranks"><span>01 <i/> Explorer</span><span>02 <i/> Creator</span><span>03 <i/> Changemaker</span></div></div>}
function Landing(){return <div className="landing"><div className="ambient ambient-one"/><div className="ambient ambient-two"/><Topbar/><main><section className="hero wrap"><div className="hero-copy"><div className="eyebrow"><span className="pulse-dot"/> THE NEXT CHAPTER OF DIGITAL LIFE</div><h1>One world.<br/><span>Infinite ways</span><br/>to move forward.</h1><p className="hero-lead">Life, learning, creativity and community — connected in one evolving digital universe. Discover a new space for what matters to you.</p><div className="hero-actions"><Link className="btn btn-primary" to="/signup">Enter JVD-plus <ArrowUpRight size={17}/></Link><a className="btn btn-ghost" href="#ecosystem"><Compass size={17}/> Explore the ecosystem</a></div><div className="hero-proof"><div className="proof-icon"><Globe2 size={17}/></div><span>Designed for curious minds, creators and doers everywhere.</span></div></div><GlobeVisual/></section><section className="ticker"><div className="ticker-track"><span>DISCOVER</span><i>✦</i><span>CREATE</span><i>✦</i><span>CONNECT</span><i>✦</i><span>LEARN</span><i>✦</i><span>GROW</span><i>✦</i><span>DISCOVER</span><i>✦</i><span>CREATE</span><i>✦</i><span>CONNECT</span><i>✦</i><span>LEARN</span><i>✦</i><span>GROW</span><i>✦</i></div></section><section className="section wrap" id="ecosystem"><div className="section-heading"><div><div className="eyebrow">FIVE SPACES. ONE UNIVERSE.</div><h2>Explore what moves<br/><span>you forward.</span></h2></div><p>Different experiences, connected by one idea: helping people make more of their digital lives.</p></div><div className="feature-stack">{modules.map((m,i)=><article className={`feature-card tone-${m.tone} ${i%2?'reverse':''}`} key={m.name}><div className="feature-copy"><div className="feature-index">0{i+1} <span> / JVD-PLUS ECOSYSTEM</span></div><div className="feature-icon"><m.icon size={22}/></div><div className="module-tag">{m.tag}</div><h3>{m.name}</h3><p>{m.desc}</p><div className="feature-pills">{m.features.map(f=><span key={f}>{f}</span>)}</div><Link to="/signup" className="text-link">Discover this space <ArrowUpRight size={16}/></Link></div><div className="feature-visual"><MiniPreview type={m.tone}/><div className="visual-glow"/></div></article>)}</div></section><section className="experience-band" id="experience"><div className="wrap experience-inner"><div><div className="eyebrow">BUILT TO EXPAND</div><h2>Not just another app.<br/><span>A connected experience.</span></h2><p>JVD-plus is being developed as an expandable platform. New tools, spaces and experiences can join the ecosystem as it grows.</p><Link className="btn btn-primary" to="/signup">Start your journey <ArrowRight size={17}/></Link></div><div className="experience-orbit"><div className="exp-ring ring-one"/><div className="exp-ring ring-two"/><div className="exp-core"><Globe2 size={44}/><b>JVD<span>+</span></b></div><i className="exp-node node-a"><Sparkles/></i><i className="exp-node node-b"><Users/></i><i className="exp-node node-c"><Trophy/></i><i className="exp-node node-d"><BookOpen/></i></div></div></section><section className="vision-band" id="vision"><div className="wrap vision-inner"><div className="eyebrow">POWERED BY POSSIBILITY</div><h2>Your world is bigger<br/><span>than one screen.</span></h2><p>Be part of the journey as JVD-plus grows into a place to learn, connect, create and make progress.</p><Link className="btn btn-primary" to="/signup">Join the journey <ChevronRight size={17}/></Link></div></section></main><footer className="footer wrap"><Brand small/><span>© {new Date().getFullYear()} JVD-plus. Powered by J International Marketing.</span><span className="footer-note">A new digital ecosystem in the making.</span></footer></div>}

function AuthPage({mode}) {
  const navigate = useNavigate();
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState('');
  const [show,setShow] = useState(false);

  async function googleSignIn() {
    setMessage('');
    if (!isSupabaseConfigured) {
      setMessage('Supabase connection is not configured.');
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/app`
      }
    });
    if (error) {
      setMessage(error.message);
      setBusy(false);
    }
  }

  async function submit(e) {
    e.preventDefault();
    setMessage('');
    if (!isSupabaseConfigured) {
      setMessage('Supabase connection is not configured yet.');
      return;
    }
    setBusy(true);
    try {
      const result = mode === 'signup'
        ? await supabase.auth.signUp({email,password})
        : await supabase.auth.signInWithPassword({email,password});

      if (result.error) throw result.error;

      if (mode === 'signup') {
        setMessage('Account request submitted. Check your email if confirmation is enabled.');
      } else {
        navigate('/app');
      }
    } catch(err) {
      setMessage(err.message || 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-art">
        <Brand/>
        <div className="auth-art-content">
          <div className="eyebrow">YOUR WORLD, CONNECTED</div>
          <h1>Make room for<br/><span>what’s possible.</span></h1>
          <p>Life. Learning. Ideas.<br/>Community.<br/>All moving forward together.</p>
          <div className="auth-globe"><Globe2 size={170}/><span>✦</span></div>
        </div>
        <div className="auth-foot">JVD-plus · Powered by JIM</div>
      </div>

      <div className="auth-form-side">
        <Link to="/" className="back-link">← Back to home</Link>
        <div className="auth-form-wrap">
          <div className="eyebrow">{mode === 'signup' ? 'START YOUR JOURNEY' : 'WELCOME BACK'}</div>
          <h2>{mode === 'signup' ? 'Create your account' : 'Sign in to JVD-plus'}</h2>
          <p>{mode === 'signup' ? 'Your connected digital space begins with one step.' : 'Continue your journey across the JVD-plus ecosystem.'}</p>

          <button
            type="button"
            className="btn btn-ghost auth-submit"
            disabled={busy}
            onClick={googleSignIn}
          >
            <span className="google-mark">G</span>
            {busy ? 'Connecting…' : 'Continue with Google'}
          </button>

          <div className="auth-divider">OR CONTINUE WITH EMAIL</div>

          <form onSubmit={submit}>
            <label>Email address</label>
            <div className="field">
              <Mail size={17}/>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/>
            </div>
            <label>Password</label>
            <div className="field">
              <LockKeyhole size={17}/>
              <input type={show?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" minLength="6" required/>
              <button type="button" className="field-action" onClick={()=>setShow(!show)}>
                {show ? <EyeOff size={17}/> : <Eye size={17}/>}
              </button>
            </div>
            <button className="btn btn-primary auth-submit" disabled={busy}>
              {busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Sign in'}
              <ArrowUpRight size={17}/>
            </button>
          </form>

          {message && <div className="notice">{message}</div>}
          <div className="auth-switch">
            {mode === 'signup' ? 'Already have an account?' : 'New to JVD-plus?'}
            {' '}
            <Link to={mode === 'signup' ? '/login' : '/signup'}>
              {mode === 'signup' ? 'Sign in' : 'Create an account'}
            </Link>
          </div>
          <div className="secure-note"><ShieldCheck size={15}/> Secure account access powered by Supabase</div>
        </div>
      </div>
    </div>
  );
}

function LandingBackup() {
  return (
    <div className="landing-page">
      <Topbar />
      <section className="hero" id="experience">
        <div className="hero-copy">
          <div className="eyebrow">ONE WORLD. ENDLESS POSSIBILITIES.</div>
          <h1>Meet your world of <span>possibilities.</span></h1>
          <p>
            One AI-powered platform for everyday life.
            Discover intelligence, community, learning and creativity
            in one connected ecosystem.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="btn btn-primary">
              Explore JVD-plus <ArrowUpRight size={17}/>
            </Link>
            <Link to="/login" className="btn">
              Sign in
            </Link>
          </div>
          <div className="hero-trust">
            <span><Globe2 size={15}/> Global ecosystem</span>
            <span><Sparkles size={15}/> Built for tomorrow</span>
          </div>
        </div>
        <div className="hero-visual">
          <GlobeVisual />
        </div>
      </section>

      <section className="ecosystem-section" id="ecosystem">
        <div className="eyebrow">THE JVD-PLUS ECOSYSTEM</div>
        <h2>Five spaces. One connected world.</h2>
        <div className="dash-module-grid">
          {modules.map((m, i) => (
            <div className={`dash-module tone-${m.tone}`} key={m.name}>
              <span className="module-icon"><m.icon size={21}/></span>
              <span className="module-number">0{i + 1}</span>
              <h3>{m.short}</h3>
              <p>{m.desc}</p>
              <span className="open-module">{m.tag}</span>
            </div>
          ))}
        </div>
      </section>

      <footer className="landing-footer" id="vision">
        <Brand />
        <p>Powered by J International Marketing</p>
        <span>© JVD-plus</span>
      </footer>
    </div>
  );
}


function AppLayout({ children, user, onSignOut }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    { label: "YOUR OVERVIEW", items: [
      { path: "/app", name: "Command Centre", icon: LayoutDashboard }
    ]},
    { label: "YOUR UNIVERSE", items: modules.map(m => ({
      path: m.path,
      name: m.short,
      icon: m.icon
    }))}
  ];

  return (
    <div className="app-shell-v5">
      {menuOpen && (
        <button
          className="v5-sidebar-overlay"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <aside className={`v5-sidebar ${menuOpen ? "v5-sidebar-open" : ""}`}>
        <div className="v5-brand">
          <Brand small />
          <span className="v5-brand-caption">YOUR DIGITAL UNIVERSE</span>
        </div>

        <div className="v5-nav-caption">NAVIGATION</div>

        {navigation.map(group => (
          <div className="v5-nav-group" key={group.label}>
            <div className="v5-nav-label">{group.label}</div>
            {group.items.map(item => {
              const Icon = item.icon;
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`v5-nav-link ${active ? "v5-active" : ""}`}
                >
                  <span className="v5-nav-icon"><Icon size={18}/></span>
                  <span>{item.name}</span>
                  {active && <span className="v5-nav-indicator"/>}
                </Link>
              );
            })}
          </div>
        ))}

        <div className="v5-sidebar-bottom">
          <div className="v5-powered">
            <Globe2 size={16}/>
            <span>CONNECTED ECOSYSTEM</span>
          </div>
          <div className="v5-user-card">
            <div className="v5-user-avatar">
              {(user?.email || "J").charAt(0).toUpperCase()}
            </div>
            <div className="v5-user-info">
              <strong>JVD Member</strong>
              <small>{user?.email || "Welcome to JVD-plus"}</small>
            </div>
          </div>
          <button className="v5-logout" onClick={onSignOut}>
            <LogOut size={17}/> Sign out
          </button>
          <div className="v5-sidebar-footer">POWERED BY J INTERNATIONAL MARKETING</div>
        </div>
      </aside>

      <main className="v5-main">
        <header className="v5-topbar">
          <div className="v5-topbar-left">
            <button
              className="v5-menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
            >
              <Menu size={21}/>
            </button>
            <div>
              <div className="v5-topbar-kicker">JVD-PLUS / DIGITAL ECOSYSTEM</div>
              <div className="v5-topbar-title">
                {location.pathname === "/app"
                  ? "Command Centre"
                  : modules.find(m => m.path === location.pathname)?.short || "Your Space"}
              </div>
            </div>
          </div>
          <div className="v5-topbar-right">
            <span className="v5-online"><i/> WORKSPACE</span>
            <span className="v5-topbar-avatar">
              {(user?.email || "J").charAt(0).toUpperCase()}
            </span>
          </div>
        </header>

        <section className="v5-content">
          {children}
        </section>
      </main>
    </div>
  );
}



function Dashboard(){
  const [orbitPaused, setOrbitPaused] = useState(false);

  return (
    <div className="command-centre">
      <div className="cc-stars" aria-hidden="true">
        {Array.from({length: 24}, (_, i) => (
          <i key={i} style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            animationDelay: `${(i % 7) * 0.6}s`
          }}/>
        ))}
      </div>

      <section className="cc-hero">
        <div className="cc-intro">
          <div className="eyebrow">
            <span className="pulse-dot"/> YOUR GLOBAL COMMAND CENTRE
          </div>
          <h1>Your universe.<br/><span>Your next move.</span></h1>
          <p>
            One connected space to explore ideas, build skills,
            create opportunities and move forward.
          </p>
          <div className="cc-status">
            <span className="cc-status-dot"/>
            YOUR JVD-PLUS WORKSPACE
          </div>
        </div>

        <div className={`cc-globe-stage ${orbitPaused ? 'orbit-paused' : ''}`}>
          <div className="cc-orbit cc-orbit-one"/>
          <div className="cc-orbit cc-orbit-two"/>
          <div className="cc-orbit cc-orbit-three"/>
          <div className="cc-globe-halo"/>
          <div className="cc-earth">
            <div className="cc-earth-grid"/>
            <div className="cc-earth-land"/>
            <div className="cc-earth-shine"/>
          </div>
          <div className="cc-satellite cc-satellite-one"><Sparkles size={15}/></div>
          <div className="cc-satellite cc-satellite-two"><Star size={13}/></div>
          <div className="cc-satellite cc-satellite-three"><Zap size={14}/></div>
          <div className="cc-globe-label cc-label-top">ONE WORLD · MANY POSSIBILITIES</div>
          <div className="cc-globe-label cc-label-bottom">JVD+ GLOBAL NETWORK</div>
        </div>

        <div className="cc-hero-footer">
          <span><Globe2 size={15}/> A universe built to expand</span>
          <button
            className="cc-orbit-control"
            onClick={() => setOrbitPaused(!orbitPaused)}
            type="button"
          >
            {orbitPaused ? <Play size={14}/> : <span className="cc-pause-symbol">Ⅱ</span>}
            {orbitPaused ? 'Resume motion' : 'Pause motion'}
          </button>
        </div>
      </section>

      <section className="cc-module-section">
        <div className="cc-section-heading">
          <div>
            <div className="eyebrow">EXPLORE YOUR DIGITAL UNIVERSE</div>
            <h2>Choose your <span>destination.</span></h2>
            <p>Five connected spaces. One expanding ecosystem.</p>
          </div>
          <div className="cc-section-count">
            <strong>05</strong>
            <span>CORE SPACES</span>
          </div>
        </div>

        <div className="cc-portal-grid">
          {modules.map((m, i) => (
            <Link
              to={m.path}
              className={`cc-portal tone-${m.tone}`}
              key={m.name}
            >
              <div className="cc-portal-top">
                <span className="cc-portal-icon"><m.icon size={23}/></span>
                <span className="cc-portal-index">0{i+1} / 05</span>
              </div>
              <div className="cc-portal-orb">
                <div className="cc-portal-orb-inner">
                  <m.icon size={31}/>
                </div>
              </div>
              <div className="cc-portal-copy">
                <span className="cc-portal-tag">{m.tag}</span>
                <h3>{m.name}</h3>
                <p>{m.desc}</p>
              </div>
              <div className="cc-portal-bottom">
                <span>ENTER SPACE</span>
                <span className="cc-portal-arrow"><ArrowUpRight size={17}/></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="cc-future-strip">
        <div className="cc-future-icon"><Orbit size={25}/></div>
        <div>
          <div className="eyebrow">THE UNIVERSE KEEPS EXPANDING</div>
          <h3>More possibilities are on the horizon.</h3>
          <p>New tools, experiences and connections can become part of JVD-plus as the platform evolves.</p>
        </div>
        <div className="cc-future-mark">JVD<span>+</span></div>
      </section>
    </div>
  );
}
function ModuleShowcase({module}){
 const tone=module.tone;
 if(tone==='violet')return <div className="module-showcase tone-violet"><div className="showcase-head"><span>YOUR PERSONAL INTELLIGENCE</span><span className="preview-live">✦ CONCEPT PREVIEW</span></div><div className="life-orb-wrap"><div className="life-orb-ring ring-a"/><div className="life-orb-ring ring-b"/><div className="life-orb"><Sparkles size={34}/></div><span className="orb-caption">JVD INTELLIGENCE</span></div><div className="life-widget-grid"><div><small>DAILY FOCUS</small><b>Make today count</b><span>3 priorities to explore</span></div><div><small>YOUR MOMENTUM</small><b>68%</b><span className="tiny-progress"><i/></span></div></div><div className="showcase-foot"><span><Target size={14}/> Goals</span><span><Activity size={14}/> Daily flow</span><span><Sparkles size={14}/> Smart ideas</span></div></div>;
 if(tone==='pink')return <div className="module-showcase tone-pink"><div className="showcase-head"><span>JVD UNIVERSE / COMMUNITY</span><span className="preview-live">◉ CONNECT</span></div><div className="universe-stories"><div className="story story-one"><b>J</b><small>Your story</small></div><div className="story story-two"><b>A</b><small>Alex</small></div><div className="story story-three"><b>M</b><small>Maya</small></div><div className="story story-four"><b>K</b><small>Kim</small></div></div><div className="universe-post"><div className="universe-user"><span className="user-bubble">A</span><span><b>Alex Morgan</b><small>Creator · 2 min ago</small></span><span className="post-menu">•••</span></div><div className="universe-art"><span>IDEAS HAVE<br/>NO BORDERS.</span><i>✦</i><b>CREATE / SHARE / INSPIRE</b></div><div className="universe-actions"><span><Heart size={15}/> 248</span><span><MessageCircle size={15}/> 36</span><span><Users size={15}/> Community</span></div></div><div className="showcase-foot"><span>Global connections</span><span>Creator profiles</span><span>Community spaces</span></div></div>;
 if(tone==='cyan')return <div className="module-showcase tone-cyan"><div className="showcase-head"><span>JVD ACADEMY / LEARNING SPACE</span><span className="preview-live">✦ LEARN</span></div><div className="academy-stage"><div className="academy-cube"><BookOpen size={38}/><span>SKILL<br/>UNLOCKED</span></div><div className="academy-orbit orbit-one"/><div className="academy-orbit orbit-two"/><div className="academy-floating-tag">LEVEL UP <b>+120 XP</b></div></div><div className="academy-course-row"><div><small>CONTINUE LEARNING</small><b>Creative thinking essentials</b><span>8 lessons · Beginner</span></div><div className="academy-progress"><b>68%</b><i/></div></div><div className="showcase-foot"><span><BookOpen size={14}/> Learning paths</span><span><Trophy size={14}/> Achievements</span><span><Zap size={14}/> Skill missions</span></div></div>;
 if(tone==='orange')return <div className="module-showcase tone-orange"><div className="showcase-head"><span>CREATOR & BUSINESS STUDIO</span><span className="preview-live">✦ WORKSPACE</span></div><div className="creator-workspace"><div className="creator-side-tools"><i/><i/><i/><i/></div><div className="creator-artboard"><span>YOUR NEXT<br/><b>BIG IDEA.</b></span><i>✦</i><small>CREATE WITHOUT LIMITS</small></div><div className="creator-float-card"><Sparkles size={17}/><b>Brand concept</b><small>Creative board</small></div></div><div className="creator-metrics"><div><small>PROJECTS</small><b>08</b></div><div><small>PORTFOLIO VIEWS</small><b>2.4k</b></div><div><small>IDEAS SAVED</small><b>16</b></div></div><div className="showcase-foot"><span><BriefcaseBusiness size={14}/> Portfolio</span><span><WandSparkles size={14}/> Creative tools</span><span><Zap size={14}/> Growth</span></div></div>;
 return <div className="module-showcase tone-green"><div className="showcase-head"><span>JVD GLOBAL CHALLENGES</span><span className="preview-live">✦ WORLDWIDE</span></div><div className="challenge-stage"><div className="challenge-halo halo-one"/><div className="challenge-halo halo-two"/><div className="challenge-medal"><Trophy size={48}/><Sparkles size={17}/></div><div className="challenge-orbit-label label-left">DAILY MISSIONS</div><div className="challenge-orbit-label label-right">TEAM SPIRIT</div></div><div className="leaderboard-preview"><div className="leaderboard-title"><b>Community leaderboard</b><small>DEMO PREVIEW</small></div><div><span className="rank-number">01</span><span className="rank-avatar avatar-a">A</span><b>Alex Morgan</b><strong>1,280 XP</strong></div><div><span className="rank-number">02</span><span className="rank-avatar avatar-b">M</span><b>Maya Chen</b><strong>1,140 XP</strong></div><div><span className="rank-number">03</span><span className="rank-avatar avatar-c">J</span><b>Jordan Lee</b><strong>980 XP</strong></div></div><div className="showcase-foot"><span><Target size={14}/> Missions</span><span><Trophy size={14}/> Leaderboards</span><span><Star size={14}/> Badges</span></div></div>;
}
function ModulePage({module}){const Icon=module.icon;return <div className={`module-page module-page-v4 tone-${module.tone}`}><Link to="/app" className="back-link">← Workspace overview</Link><div className="module-page-grid"><div className="module-page-copy"><div className={`module-hero-icon tone-${module.tone}`}><Icon size={30}/></div><div className="eyebrow">{module.tag} / JVD-PLUS ECOSYSTEM</div><h1>{module.name}</h1><p>{module.desc}</p><div className="module-feature-list">{module.features.map((f,i)=><span key={f}><i>0{i+1}</i>{f}</span>)}</div><span className="status-pill"><i/> Visual concept preview</span></div><ModuleShowcase module={module}/></div><div className="module-build-note"><Sparkles size={18}/><div><b>This is a design preview, not a live feature yet.</b><p>Interactive product functions, saved data, AI connections and community actions will be built and tested in separate development steps. Your account and Supabase connection remain unchanged.</p></div></div></div>}
function Protected({user,children}){return user?children:<Navigate to="/login" replace/>}
export default function App(){const[user,setUser]=useState(null);const[checking,setChecking]=useState(true);useEffect(()=>{if(!supabase){setChecking(false);return;}supabase.auth.getSession().then(({data})=>{setUser(data.session?.user??null);setChecking(false);});const{data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>setUser(session?.user??null));return()=>subscription.unsubscribe();},[]);async function signOut(){if(supabase)await supabase.auth.signOut();setUser(null);}if(checking)return <div className="loading-screen"><Globe2/><span>Preparing your JVD-plus space…</span></div>;return <Routes><Route path="/" element={<Landing/>}/><Route path="/login" element={<AuthPage mode="login"/>}/><Route path="/signup" element={<AuthPage mode="signup"/>}/><Route path="/app" element={<Protected user={user}><AppLayout user={user} onSignOut={signOut}><Dashboard/></AppLayout></Protected>}/>{modules.map(m=><Route key={m.path} path={m.path} element={<Protected user={user}><AppLayout user={user} onSignOut={signOut}><ModulePage module={m}/></AppLayout></Protected>}/>)} /><Route path="*" element={<Navigate to="/" replace/>}/></Routes>}
