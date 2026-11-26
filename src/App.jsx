import React from 'react'
import { Link, NavLink, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, BriefcaseBusiness, ListTodo, Building2, Bot, BookOpen, Award, Bell, Settings, Search, ChevronDown, CalendarClock, RotateCcw, Users, BarChart3, FileText, Menu, X, GraduationCap, SlidersHorizontal, Plus, ArrowRight, CircleHelp, LogOut, LockKeyhole, CheckCircle2, Sparkles } from 'lucide-react'
import { useApp } from './context/AppContext.jsx'
import { Logo, Avatar, Badge } from './components/ui.jsx'
import LandingPage from './pages/LandingPage.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { TasksPage, TaskDetail, EnterprisePage, AssistantPage, LearningPage, PortfolioPage, NotificationsPage, AssessmentPage, OnboardingPage, ProgramsPage, ProfilePage } from './pages/StudentPages.jsx'
import { MentorPage, OrganizationPage, CustomizePage } from './pages/OrgPages.jsx'

const studentNav = [
  { label: 'WORKSPACE', items: [['Overview', '/app', LayoutDashboard], ['My Tasks', '/app/tasks', ListTodo], ['Virtual Enterprise', '/app/enterprise', Building2], ['AI Assistant', '/app/assistant', Bot]] },
  { label: 'GROWTH', items: [['Learning Path', '/app/learning', BookOpen], ['My Portfolio', '/app/portfolio', Award], ['Notifications', '/app/notifications', Bell]] }
]
const mentorNav = [
  { label: 'MENTOR SPACE', items: [['Overview', '/app', LayoutDashboard], ['My Interns', '/app/mentor', Users], ['Submission Reviews', '/app/mentor#reviews', ListTodo], ['Task Management', '/app/tasks', BriefcaseBusiness], ['Notifications', '/app/notifications', Bell]] }
]
const orgNav = [
  { label: 'ORGANIZATION', items: [['Overview', '/app', LayoutDashboard], ['Programs', '/app/programs', GraduationCap], ['Cohorts & Students', '/app/mentor', Users], ['Analytics & Reports', '/app/org', BarChart3], ['Customize Program', '/app/customize', SlidersHorizontal]] },
  { label: 'WORKSPACE', items: [['Virtual Enterprise', '/app/enterprise', Building2], ['Notifications', '/app/notifications', Bell]] }
]

function AppShell() {
  const { state, setRole, advanceDays, reset, resetClock } = useApp()
  const location = useLocation(), navigate = useNavigate()
  const [menuOpen, setMenuOpen] = React.useState(false), [demoOpen, setDemoOpen] = React.useState(false), [search, setSearch] = React.useState('')
  const nav = state.role === 'Student' ? studentNav : state.role === 'Mentor' ? mentorNav : orgNav
  const date = new Date(new Date('2026-11-26T09:00:00.000Z').getTime() + (state.demoOffset || 0) * 86400000)
  const active = location.pathname
  React.useEffect(()=>{const requested=new URLSearchParams(location.search).get('role');if(['Student','Mentor','Organization','Admin'].includes(requested)&&requested!==state.role)setRole(requested)},[location.search])
  function goRole(role) { setRole(role); setMenuOpen(false); navigate(role === 'Mentor' ? '/app/mentor' : role === 'Student' ? '/app' : '/app/org') }
  const unread = state.notifications.filter(n => n.unread).length
  return <div className="app-shell">
    <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
      <div className="sidebar-top"><Link to="/app" className="brand-link"><Logo/></Link><button className="icon-button mobile-close" onClick={() => setMenuOpen(false)}><X size={18}/></button></div>
      <div className="org-switch"><div className="org-logo">G</div><span><b>GreenBite</b><small>Thailand expansion</small></span><ChevronDown size={14}/></div>
      <div className="sidebar-scroll">{nav.map(group => <div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(([label, to, Icon]) => <NavLink key={label} to={to} end={to === '/app'} className={({ isActive }) => `nav-link ${isActive || (to === '/app/mentor' && active.startsWith('/app/mentor')) ? 'active' : ''}`}><Icon size={17}/><span>{label}</span>{label === 'Notifications' && unread > 0 && <span className="nav-count">{unread}</span>}</NavLink>)}</div>)}
        <div className="nav-group"><div className="nav-label">QUICK ACCESS</div><NavLink className="nav-link" to="/app/profile"><Settings size={17}/><span>Profile & Settings</span></NavLink><button className="nav-link" onClick={() => navigate('/app/programs')}><Plus size={17}/><span>Explore programs</span></button></div>
        <div className="sidebar-promo"><div className="promo-icon"><SparklesIcon/></div><b>Build real work evidence</b><p>Every approved deliverable can become part of your career portfolio.</p><Link to="/app/portfolio">View portfolio <ArrowRight size={13}/></Link></div>
      </div>
      <button className="profile-switch" onClick={() => setDemoOpen(!demoOpen)}><Avatar initials={state.role === 'Student' ? 'MA' : state.role === 'Mentor' ? 'NH' : 'GB'} color={state.role === 'Mentor' ? 'violet' : state.role === 'Organization' ? 'green' : 'blue'}/><span><b>{state.role === 'Student' ? 'Minh Anh' : state.role === 'Mentor' ? 'Hoàng Nam' : 'GreenBite Admin'}</b><small>{state.role} demo view</small></span><ChevronDown size={15}/></button>
      {demoOpen && <div className="role-popover"><div className="nav-label">SWITCH DEMO ROLE</div>{['Student', 'Mentor', 'Organization', 'Admin'].map(role => <button key={role} onClick={() => goRole(role)}>{role}<span>{state.role === role ? 'Active' : ''}</span></button>)}</div>}
    </aside>
    {menuOpen && <button className="sidebar-scrim" onClick={() => setMenuOpen(false)} aria-label="Close menu"/>}
    <main className="main-shell">
      <header className="topbar"><button className="icon-button menu-trigger" onClick={() => setMenuOpen(true)}><Menu size={19}/></button><div className="crumb"><span>GreenBite</span><span className="crumb-sep">/</span><b>{pageName(active)}</b></div>
        <div className="topbar-tools"><label className="search-box"><Search size={15}/><input placeholder="Search workspace" value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){const found=state.tasks.find(t=>`${t.id} ${t.title}`.toLowerCase().includes(search.toLowerCase()));if(found)navigate(`/app/tasks/${found.id}`);else if(/portfolio/i.test(search))navigate('/app/portfolio');else if(/mentor/i.test(search))navigate('/app/mentor');setSearch('')}}}/><kbd>⌘ K</kbd></label><div className="top-role"><span className="role-dot"/><select aria-label="Switch demo role" value={state.role} onChange={e => goRole(e.target.value)}>{['Student', 'Mentor', 'Organization', 'Admin'].map(r => <option key={r}>{r}</option>)}</select><ChevronDown size={13}/></div><Link className="top-notify" to="/app/notifications" aria-label="Notifications"><Bell size={18}/>{unread > 0 && <i/>}</Link><Avatar initials={state.role === 'Student' ? 'MA' : state.role === 'Mentor' ? 'NH' : 'GB'} color={state.role === 'Mentor' ? 'violet' : state.role === 'Organization' ? 'green' : 'blue'} size="sm"/></div>
      </header>
      <div className="demo-toolbar"><div><span className="demo-pill"><span/> LIVE DEMO</span><span className="demo-time"><CalendarClock size={14}/>{date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · 9:00 AM</span></div><div className="demo-actions"><button onClick={() => advanceDays(1)}>+1 day</button><button onClick={() => advanceDays(3)}>+3 days</button><button onClick={resetClock}><RotateCcw size={13}/> Reset time</button><span className="demo-divider"/><button onClick={() => { if (window.confirm('Reset all VESILA demo data to its starting state?')) reset() }}><RotateCcw size={13}/> Reset demo</button><span className="demo-divider"/><span className="role-chip"><span/> {state.role} view</span></div></div>
      <section className="page-content">{state.role==='Student'&&!state.assessment.passed&&!['/app/assessment','/app/programs'].includes(location.pathname)?<AccessGate type="assessment"/>:state.role==='Student'&&state.assessment.passed&&!state.student.onboardingComplete&&!['/app/onboarding','/app/assessment','/app/programs'].includes(location.pathname)?<AccessGate type="onboarding"/>:<Outlet context={{ search }}/>}</section>
      <footer className="app-footer"><span>VESILA · GreenBite simulation</span><span>Demo data · AI Simulation</span></footer>
    </main>
  </div>
}
function SparklesIcon() { return <Sparkles size={16}/> }
function AccessGate({type}) { const assessment=type==='assessment'; return <div className="access-gate panel"><span className="access-lock">{assessment?<LockKeyhole size={20}/>:<CheckCircle2 size={20}/>}</span><div className="eyebrow">{assessment?'APPLICATION STEP':'COMPANY ONBOARDING'}</div><h1>{assessment?'Complete your entry assessment':'Finish onboarding to join the workspace'}</h1><p>{assessment?'Your assessment result is below the program threshold. Review the readiness topics and try again before starting the internship.':'You passed the entry assessment. Complete the GreenBite onboarding checklist to unlock your work tasks and company resources.'}</p><Link className="button primary" to={assessment?'/app/assessment':'/app/onboarding'}>{assessment?'Go to assessment':'Continue onboarding'} <ArrowRight size={15}/></Link><small>Results are stored in this browser’s demo workspace.</small></div> }
function pageName(path) { return ({ '/app': 'Overview', '/app/tasks': 'My Tasks', '/app/enterprise': 'Virtual Enterprise', '/app/assistant': 'AI Assistant', '/app/learning': 'Learning Path', '/app/portfolio': 'My Portfolio', '/app/notifications': 'Notifications', '/app/mentor': 'Mentor Space', '/app/org': 'Organization Analytics', '/app/customize': 'Program Customization', '/app/programs': 'Programs', '/app/profile': 'Profile & Settings', '/app/assessment': 'Entry Assessment', '/app/onboarding': 'Company Onboarding' })[path] || 'Task Details' }

export default function App() {
  return <Routes><Route path="/" element={<LandingPage/>}/><Route path="/app" element={<AppShell/>}><Route index element={<Dashboard/>}/><Route path="tasks" element={<TasksPage/>}/><Route path="tasks/:taskId" element={<TaskDetail/>}/><Route path="enterprise" element={<EnterprisePage/>}/><Route path="assistant" element={<AssistantPage/>}/><Route path="learning" element={<LearningPage/>}/><Route path="portfolio" element={<PortfolioPage/>}/><Route path="notifications" element={<NotificationsPage/>}/><Route path="assessment" element={<AssessmentPage/>}/><Route path="onboarding" element={<OnboardingPage/>}/><Route path="programs" element={<ProgramsPage/>}/><Route path="profile" element={<ProfilePage/>}/><Route path="mentor" element={<MentorPage/>}/><Route path="org" element={<OrganizationPage/>}/><Route path="customize" element={<CustomizePage/>}/></Route><Route path="*" element={<LandingPage/>}/></Routes>
}
