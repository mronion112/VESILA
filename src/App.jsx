import React from 'react'
import { Link, NavLink, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, BriefcaseBusiness, ListTodo, Building2, Bot, BookOpen, Award, Bell, Settings, Search, ChevronDown, CalendarClock, RotateCcw, Users, BarChart3, FileText, Menu, X, GraduationCap, SlidersHorizontal, Plus, ArrowRight, LockKeyhole, CheckCircle2, Sparkles, Mic2, Rocket } from 'lucide-react'
import { useApp } from './context/AppContext.jsx'
import { Logo, Avatar, Badge } from './components/ui.jsx'
import LandingPage from './pages/LandingPage.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { TasksPage, TaskDetail, EnterprisePage, AssistantPage, PortfolioPage, NotificationsPage, AssessmentPage, OnboardingPage, ProgramsPage, ProfilePage } from './pages/StudentPages.jsx'
import { MentorPage, OrganizationPage, CustomizePage } from './pages/OrgPages.jsx'

const InternshipRoadmapPage = React.lazy(() => import('./pages/ExperiencePages.jsx').then(module => ({ default: module.InternshipRoadmapPage })))
const TeamUpPage = React.lazy(() => import('./pages/ExperiencePages.jsx').then(module => ({ default: module.TeamUpPage })))
const InterviewPracticePage = React.lazy(() => import('./pages/ExperiencePages.jsx').then(module => ({ default: module.InterviewPracticePage })))
const ChallengesPage = React.lazy(() => import('./pages/ExperiencePages.jsx').then(module => ({ default: module.ChallengesPage })))

const studentNav = [
  { label: 'WORKSPACE', items: [['Overview', '/app', LayoutDashboard], ['My Tasks', '/app/tasks', ListTodo], ['Virtual Enterprise', '/app/enterprise', Building2], ['AI Assistant', '/app/assistant', Bot]] },
  { label: 'GROWTH', items: [['Learning Path', '/app/learning', BookOpen], ['My Portfolio', '/app/portfolio', Award], ['Notifications', '/app/notifications', Bell]] },
  { label: 'PRACTICE & GROW', collapsed: true, items: [['Team Up', '/app/team-up', Users], ['AI Interview', '/app/interview', Mic2], ['Challenges', '/app/events', Rocket]] }
]
const mentorNav = [
  { label: 'MENTOR SPACE', items: [['Overview', '/app', LayoutDashboard], ['My Interns', '/app/mentor', Users], ['Submission Reviews', '/app/mentor#reviews', ListTodo], ['Task Management', '/app/tasks', BriefcaseBusiness], ['Notifications', '/app/notifications', Bell]] }
]
const orgNav = [
  { label: 'ORGANIZATION', items: [['Overview', '/app', LayoutDashboard], ['Programs', '/app/programs', GraduationCap], ['Cohorts & Students', '/app/mentor', Users], ['Analytics & Reports', '/app/org', BarChart3], ['Customize Program', '/app/customize', SlidersHorizontal]] },
  { label: 'WORKSPACE', items: [['Virtual Enterprise', '/app/enterprise', Building2], ['Notifications', '/app/notifications', Bell]] }
]

function AppShell() {
  const { state, setRole, advanceDays, reset, resetClock, language, setLanguage, t } = useApp()
  const location = useLocation(), navigate = useNavigate()
  const [menuOpen, setMenuOpen] = React.useState(false), [demoOpen, setDemoOpen] = React.useState(false), [demoToolsOpen, setDemoToolsOpen] = React.useState(false), [search, setSearch] = React.useState('')
  const nav = state.role === 'Student' ? studentNav : state.role === 'Mentor' ? mentorNav : orgNav
  const mobileNav = state.role === 'Student'
    ? [['Overview', '/app', LayoutDashboard], ['My Tasks', '/app/tasks', ListTodo], ['AI Assistant', '/app/assistant', Bot], ['Learning Path', '/app/learning', BookOpen]]
    : state.role === 'Mentor'
      ? [['Overview', '/app', LayoutDashboard], ['My Interns', '/app/mentor', Users], ['Submission Reviews', '/app/mentor#reviews', ListTodo], ['Task Management', '/app/tasks', BriefcaseBusiness]]
      : [['Overview', '/app', LayoutDashboard], ['Programs', '/app/programs', GraduationCap], ['Analytics & Reports', '/app/org', BarChart3], ['Customize Program', '/app/customize', SlidersHorizontal]]
  const date = new Date(new Date('2026-11-27T09:00:00.000Z').getTime() + (state.demoOffset || 0) * 86400000)
  const active = location.pathname
  React.useEffect(()=>{const requested=new URLSearchParams(location.search).get('role');if(['Student','Mentor','Organization','Admin'].includes(requested)&&requested!==state.role)setRole(requested)},[location.search])
  function goRole(role) { setRole(role); setMenuOpen(false); navigate(role === 'Mentor' ? '/app/mentor' : role === 'Student' ? '/app' : '/app/org') }
  const unread = state.notifications.filter(n => n.unread).length
  return <div className="app-shell">
    <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
      <div className="sidebar-top"><Link to="/app" className="brand-link"><Logo/></Link><button className="icon-button mobile-close" onClick={() => setMenuOpen(false)}><X size={18}/></button></div>
      <div className="org-switch"><div className="org-logo">G</div><span><b>GreenBite</b><small>Thailand expansion</small></span><ChevronDown size={14}/></div>
      <div className="sidebar-scroll">{nav.map(group => {
        const links = group.items.map(([label, to, Icon]) => <NavLink key={label} to={to} end={to === '/app'} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-link ${isActive || (to === '/app/mentor' && active.startsWith('/app/mentor')) ? 'active' : ''}`}><Icon size={17}/><span>{t(label)}</span>{label === 'Notifications' && unread > 0 && <span className="nav-count">{unread}</span>}</NavLink>)
        return group.collapsed
          ? <details className="nav-group nav-group-expandable" key={group.label}><summary className="nav-label">{t(group.label)} <ChevronDown size={13}/></summary>{links}</details>
          : <div className="nav-group" key={group.label}><div className="nav-label">{t(group.label)}</div>{links}</div>
      })}
        <div className="nav-group"><div className="nav-label">{t('QUICK ACCESS')}</div><NavLink className="nav-link" to="/app/profile" onClick={() => setMenuOpen(false)}><Settings size={17}/><span>{t('Profile & Settings')}</span></NavLink><button className="nav-link" onClick={() => { setMenuOpen(false); navigate('/app/programs') }}><Plus size={17}/><span>{t('Explore programs')}</span></button></div>
        <div className="sidebar-promo"><div className="promo-icon"><SparklesIcon/></div><b>{t('Build real work evidence')}</b><p>{t('Every approved deliverable can become part of your career portfolio.')}</p><Link to="/app/portfolio">{t('View portfolio')} <ArrowRight size={13}/></Link></div>
      </div>
      <button className="profile-switch" onClick={() => setDemoOpen(!demoOpen)}><Avatar initials={state.role === 'Student' ? 'MA' : state.role === 'Mentor' ? 'NH' : 'GB'} color={state.role === 'Mentor' ? 'violet' : state.role === 'Organization' ? 'green' : 'blue'}/><span><b>{state.role === 'Student' ? 'Minh Anh' : state.role === 'Mentor' ? 'Hoàng Nam' : 'GreenBite Admin'}</b><small>{t(state.role)} {t('demo view','bản mô phỏng')}</small></span><ChevronDown size={15}/></button>
      {demoOpen && <div className="role-popover"><div className="nav-label">{t('SWITCH DEMO ROLE')}</div>{['Student', 'Mentor', 'Organization', 'Admin'].map(role => <button key={role} onClick={() => goRole(role)}>{t(role)}<span>{state.role === role ? t('Active') : ''}</span></button>)}</div>}
    </aside>
    {menuOpen && <button className="sidebar-scrim" onClick={() => setMenuOpen(false)} aria-label="Close menu"/>}
    <main className="main-shell">
      <header className="topbar"><button className="icon-button menu-trigger" onClick={() => setMenuOpen(true)}><Menu size={19}/></button><div className="crumb"><span>GreenBite</span><span className="crumb-sep">/</span><b>{t(pageName(active))}</b></div>
        <div className="topbar-tools"><label className="search-box"><Search size={15}/><input placeholder={t('Search workspace')} value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){const found=state.tasks.find(t=>`${t.id} ${t.title}`.toLowerCase().includes(search.toLowerCase()));if(found)navigate(`/app/tasks/${found.id}`);else if(/portfolio|hồ sơ/i.test(search))navigate('/app/portfolio');else if(/mentor/i.test(search))navigate('/app/mentor');else if(/team|nhóm/i.test(search))navigate('/app/team-up');else if(/interview|phỏng vấn/i.test(search))navigate('/app/interview');else if(/challenge|hackathon|thử thách/i.test(search))navigate('/app/events');setSearch('')}}}/><kbd>⌘ K</kbd></label><div className="language-switch app-language-switch"><button className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')} aria-pressed={language === 'en'}>EN</button><span/><button className={language === 'vi' ? 'active' : ''} onClick={() => setLanguage('vi')} aria-pressed={language === 'vi'}>VI</button></div><div className="top-role"><span className="role-dot"/><select aria-label={t('Switch demo role','Đổi vai trò mô phỏng')} value={state.role} onChange={e => goRole(e.target.value)}>{['Student', 'Mentor', 'Organization', 'Admin'].map(r => <option key={r} value={r}>{t(r)}</option>)}</select><ChevronDown size={13}/></div><Link className="top-notify" to="/app/notifications" aria-label={t('Notifications')}><Bell size={18}/>{unread > 0 && <i/>}</Link><Avatar initials={state.role === 'Student' ? 'MA' : state.role === 'Mentor' ? 'NH' : 'GB'} color={state.role === 'Mentor' ? 'violet' : state.role === 'Organization' ? 'green' : 'blue'} size="sm"/></div>
      </header>
      <div className={`demo-toolbar ${demoToolsOpen ? 'expanded' : ''}`}><div className="demo-toolbar-summary"><div className="demo-toolbar-info"><span className="demo-pill"><span/> {t('LIVE DEMO')}</span><span className="demo-time"><CalendarClock size={14}/>{date.toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US', { month: 'short', day: 'numeric' })} · 9:00</span><span className="role-chip"><span/> {t(state.role)} {t('view','xem')}</span></div><button className="demo-tools-toggle" aria-expanded={demoToolsOpen} onClick={() => setDemoToolsOpen(open => !open)}><SlidersHorizontal size={14}/>{t('Demo controls','Điều khiển demo')}<ChevronDown size={13}/></button></div>{demoToolsOpen&&<div className="demo-actions"><button onClick={() => advanceDays(1)}>+1 {t('day','ngày')}</button><button onClick={() => advanceDays(3)}>+3 {t('days','ngày')}</button><button onClick={resetClock}><RotateCcw size={13}/> {t('Reset time','Đặt lại thời gian')}</button><span className="demo-divider"/><button onClick={() => { if (window.confirm(t('Reset all VESILA demo data to its starting state?','Đặt lại toàn bộ dữ liệu mô phỏng VESILA?'))) reset() }}><RotateCcw size={13}/> {t('Reset demo','Đặt lại dữ liệu')}</button></div>}</div>
      <section className="page-content">{state.role==='Student'&&!state.assessment.passed&&!['/app/assessment','/app/programs'].includes(location.pathname)?<AccessGate type="assessment"/>:state.role==='Student'&&state.assessment.passed&&!state.student.onboardingComplete&&!['/app/onboarding','/app/assessment','/app/programs'].includes(location.pathname)?<AccessGate type="onboarding"/>:<React.Suspense fallback={<div className="panel page-loading" role="status">{t('Loading your workspace…','Đang tải workspace…')}</div>}><Outlet context={{ search }}/></React.Suspense>}</section>
      <footer className="app-footer"><span>VESILA · GreenBite {t('simulation','mô phỏng')}</span><span>{t('Demo data','Dữ liệu mô phỏng')} · AI Simulation</span></footer>
    </main>
    <nav className="android-bottom-nav" aria-label={t('Main navigation','Điều hướng chính')}>{mobileNav.map(([label,to,Icon])=><NavLink key={label} to={to} end={to==='/app'} className={()=>{const path=to.split('#')[0],hash=to.includes('#')?to.slice(to.indexOf('#')):'';const pathActive=path==='/app'?active==='/app':active===path||active.startsWith(`${path}/`);const selected=pathActive&&(hash?location.hash===hash:!(state.role==='Mentor'&&label==='My Interns'&&location.hash==='#reviews'));return `android-bottom-tab ${selected?'active':''}`}}><Icon size={19}/><span>{t(label)}</span></NavLink>)}</nav>
  </div>
}
function SparklesIcon() { return <Sparkles size={16}/> }
function AccessGate({type}) { const { t } = useApp(); const assessment=type==='assessment'; return <div className="access-gate panel"><span className="access-lock">{assessment?<LockKeyhole size={20}/>:<CheckCircle2 size={20}/>}</span><div className="eyebrow">{assessment?t('APPLICATION STEP','BƯỚC ĐĂNG KÝ'):t('COMPANY ONBOARDING','HỘI NHẬP DOANH NGHIỆP')}</div><h1>{assessment?t('Complete your entry assessment','Hoàn thành đánh giá đầu vào'):t('Finish onboarding to join the workspace','Hoàn tất hội nhập để vào không gian làm việc')}</h1><p>{assessment?t('Your assessment result is below the program threshold. Review the readiness topics and try again before starting the internship.','Kết quả đánh giá hiện thấp hơn ngưỡng chương trình. Hãy xem lại các chủ đề gợi ý và thử lại trước khi bắt đầu thực tập.'):t('You passed the entry assessment. Complete the GreenBite onboarding checklist to unlock your work tasks and company resources.','Bạn đã đạt đánh giá đầu vào. Hoàn tất danh sách hội nhập GreenBite để mở khóa nhiệm vụ và tài nguyên doanh nghiệp.')}</p><Link className="button primary" to={assessment?'/app/assessment':'/app/onboarding'}>{assessment?t('Go to assessment','Đến trang đánh giá'):t('Continue onboarding','Tiếp tục hội nhập')} <ArrowRight size={15}/></Link><small>{t('Results are stored in this browser’s demo workspace.','Kết quả được lưu trong workspace mô phỏng trên trình duyệt này.')}</small></div> }
function pageName(path) { return ({ '/app': 'Overview', '/app/tasks': 'My Tasks', '/app/enterprise': 'Virtual Enterprise', '/app/assistant': 'AI Assistant', '/app/learning': 'Learning Path', '/app/portfolio': 'My Portfolio', '/app/notifications': 'Notifications', '/app/mentor': 'Mentor Space', '/app/org': 'Organization Analytics', '/app/customize': 'Program Customization', '/app/programs': 'Programs', '/app/profile': 'Profile & Settings', '/app/assessment': 'Entry Assessment', '/app/onboarding': 'Company Onboarding', '/app/team-up': 'Team Up', '/app/interview': 'AI Interview', '/app/events': 'Challenges' })[path] || 'Task Details' }

export default function App() {
  return <Routes><Route path="/" element={<LandingPage/>}/><Route path="/app" element={<AppShell/>}><Route index element={<Dashboard/>}/><Route path="tasks" element={<TasksPage/>}/><Route path="tasks/:taskId" element={<TaskDetail/>}/><Route path="enterprise" element={<EnterprisePage/>}/><Route path="assistant" element={<AssistantPage/>}/><Route path="learning" element={<InternshipRoadmapPage/>}/><Route path="portfolio" element={<PortfolioPage/>}/><Route path="notifications" element={<NotificationsPage/>}/><Route path="assessment" element={<AssessmentPage/>}/><Route path="onboarding" element={<OnboardingPage/>}/><Route path="programs" element={<ProgramsPage/>}/><Route path="profile" element={<ProfilePage/>}/><Route path="mentor" element={<MentorPage/>}/><Route path="org" element={<OrganizationPage/>}/><Route path="customize" element={<CustomizePage/>}/><Route path="team-up" element={<TeamUpPage/>}/><Route path="interview" element={<InterviewPracticePage/>}/><Route path="events" element={<ChallengesPage/>}/></Route><Route path="*" element={<LandingPage/>}/></Routes>
}
