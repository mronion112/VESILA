import React from 'react'
import { Link, NavLink, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, BriefcaseBusiness, ListTodo, Building2, Bot, BookOpen, Award, Bell, Settings, Search, ChevronDown, CalendarClock, RotateCcw, Users, BarChart3, FileText, Menu, X, GraduationCap, SlidersHorizontal, Plus, ArrowRight, LockKeyhole, CheckCircle2, Sparkles, Mic2, Rocket, FolderKanban, CalendarDays, CircleHelp, Moon, Sun } from 'lucide-react'
import { useApp } from './context/AppContext.jsx'
import { Logo, Avatar, Badge } from './components/ui.jsx'
import { ErrorBoundary } from './components/ErrorBoundary.jsx'

// Route-level code splitting keeps the first load small: each page group is
// only downloaded when the learner opens it.
const lazyNamed = (loader, name) => React.lazy(() => loader().then(module => ({ default: module[name] })))
const LandingPage = React.lazy(() => import('./pages/LandingPage.jsx'))
const Dashboard = React.lazy(() => import('./pages/Dashboard.jsx'))
const studentPages = () => import('./pages/StudentPages.jsx')
const orgPages = () => import('./pages/OrgPages.jsx')
const referencePages = () => import('./pages/ReferencePages.jsx')
const experiencePages = () => import('./pages/ExperiencePages.jsx')
const TasksPage = lazyNamed(studentPages, 'TasksPage')
const TaskDetail = lazyNamed(studentPages, 'TaskDetail')
const EnterprisePage = lazyNamed(studentPages, 'EnterprisePage')
const AssistantPage = lazyNamed(studentPages, 'AssistantPage')
const PortfolioPage = lazyNamed(studentPages, 'PortfolioPage')
const NotificationsPage = lazyNamed(studentPages, 'NotificationsPage')
const AssessmentPage = lazyNamed(studentPages, 'AssessmentPage')
const OnboardingPage = lazyNamed(studentPages, 'OnboardingPage')
const ProgramsPage = lazyNamed(studentPages, 'ProgramsPage')
const ProfilePage = lazyNamed(studentPages, 'ProfilePage')
const MentorPage = lazyNamed(orgPages, 'MentorPage')
const OrganizationPage = lazyNamed(orgPages, 'OrganizationPage')
const CustomizePage = lazyNamed(orgPages, 'CustomizePage')
const PremiumPage = lazyNamed(() => import('./pages/PremiumPage.jsx'), 'PremiumPage')
const PremiumFeatureLock = lazyNamed(() => import('./pages/PremiumPage.jsx'), 'PremiumFeatureLock')
const CompanyWorkspacePage = React.lazy(() => import('./pages/CompanyWorkspace.jsx'))
const CalendarPage = lazyNamed(referencePages, 'CalendarPage')
const CareersPage = lazyNamed(referencePages, 'CareersPage')
const HelpPage = lazyNamed(referencePages, 'HelpPage')
const ProjectsPage = lazyNamed(referencePages, 'ProjectsPage')
const InternshipRoadmapPage = lazyNamed(experiencePages, 'InternshipRoadmapPage')
const TeamUpPage = lazyNamed(experiencePages, 'TeamUpPage')
const InterviewPracticePage = lazyNamed(experiencePages, 'InterviewPracticePage')
const ChallengesPage = lazyNamed(experiencePages, 'ChallengesPage')

const studentNav = [
  { label: 'LEARNING SPACE', items: [['Overview', '/app', LayoutDashboard], ['Virtual Enterprise', '/app/enterprise', Building2]] },
  { label: 'PERSONAL GROWTH', items: [['My projects', '/app/projects', FolderKanban], ['Work calendar', '/app/calendar', CalendarDays], ['Notifications', '/app/notifications', Bell], ['Mock interview', '/app/interview', Mic2], ['Team Up', '/app/team-up', Users], ['Challenges', '/app/events', Rocket]] },
  { label: 'UTILITIES', items: [['My Portfolio', '/app/portfolio', Award], ['Profile & Settings', '/app/profile', Settings], ['Membership plans', '/app/premium', Sparkles], ['Career Programs', '/app/careers', BriefcaseBusiness], ['Help & Support', '/app/help', CircleHelp]] }
]
const mentorNav = [
  { label: 'MENTOR SPACE', items: [['Overview', '/app', LayoutDashboard], ['My Interns', '/app/mentor', Users], ['Submission Reviews', '/app/mentor#reviews', ListTodo], ['Task Management', '/app/tasks', BriefcaseBusiness], ['Notifications', '/app/notifications', Bell]] }
]
const orgNav = [
  { label: 'ORGANIZATION', items: [['Overview', '/app', LayoutDashboard], ['Programs', '/app/programs', GraduationCap], ['Cohorts & Students', '/app/mentor', Users], ['Analytics & Reports', '/app/org', BarChart3], ['Customize Program', '/app/customize', SlidersHorizontal]] },
  { label: 'WORKSPACE', items: [['Virtual Enterprise', '/app/enterprise', Building2], ['Notifications', '/app/notifications', Bell]] }
]

function AppShell() {
  const { state, setRole, advanceDays, reset, resetClock, language, setLanguage, theme, toggleTheme, t, isPremium, hasPremiumAccess, setToast } = useApp()
  const location = useLocation(), navigate = useNavigate()
  const [menuOpen, setMenuOpen] = React.useState(false), [demoOpen, setDemoOpen] = React.useState(false), [demoToolsOpen, setDemoToolsOpen] = React.useState(false), [search, setSearch] = React.useState(''), searchInputRef = React.useRef(null)
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || '')
  const nav = state.role === 'Student' ? studentNav : state.role === 'Mentor' ? mentorNav : orgNav
  const mobileNav = state.role === 'Student'
    ? [['Overview', '/app', LayoutDashboard], ['Virtual Enterprise', '/app/enterprise', Building2], ['My projects', '/app/projects', FolderKanban], ['Work calendar', '/app/calendar', CalendarDays]]
    : state.role === 'Mentor'
      ? [['Overview', '/app', LayoutDashboard], ['My Interns', '/app/mentor', Users], ['Submission Reviews', '/app/mentor#reviews', ListTodo], ['Task Management', '/app/tasks', BriefcaseBusiness]]
      : [['Overview', '/app', LayoutDashboard], ['Programs', '/app/programs', GraduationCap], ['Analytics & Reports', '/app/org', BarChart3], ['Customize Program', '/app/customize', SlidersHorizontal]]
  const date = new Date(new Date('2026-11-27T09:00:00.000Z').getTime() + (state.demoOffset || 0) * 86400000)
  const active = location.pathname
  React.useEffect(()=>{const requested=new URLSearchParams(location.search).get('role');if(['Student','Mentor','Organization','Admin'].includes(requested)&&requested!==state.role)setRole(requested)},[location.search])
  function goRole(role) { setRole(role); setMenuOpen(false); navigate(role === 'Mentor' ? '/app/mentor' : role === 'Student' ? '/app' : '/app/org') }
  function runSearch() {
    const query=search.trim()
    if(!query)return
    const q=query.toLowerCase()
    const found=state.tasks.find(task=>`${task.id} ${task.title}`.toLowerCase().includes(q))
    const destination=found?`/app/tasks/${found.id}`:/portfolio|hồ sơ|năng lực/.test(q)?'/app/portfolio':/mentor|người hướng dẫn/.test(q)?'/app/mentor':/team|nhóm/.test(q)?'/app/team-up':/interview|phỏng vấn/.test(q)?'/app/interview':/challenge|hackathon|thử thách/.test(q)?'/app/events':/project|dự án/.test(q)?'/app/projects':/calendar|lịch/.test(q)?'/app/calendar':/notification|thông báo/.test(q)?'/app/notifications':/help|support|trợ giúp/.test(q)?'/app/help':/enterprise|company|doanh nghiệp/.test(q)?'/app/enterprise':/task|nhiệm vụ/.test(q)?'/app/tasks':null
    if(destination)navigate(destination)
    else setToast(language==='vi'?`Không tìm thấy kết quả cho “${query}”. Thử tên nhiệm vụ hoặc mục trong menu.`:`No result for “${query}”. Try a task title or a workspace section.`)
    setSearch('')
  }
  React.useEffect(()=>{function handleShortcut(event){if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();searchInputRef.current?.focus()}}window.addEventListener('keydown',handleShortcut);return()=>window.removeEventListener('keydown',handleShortcut)},[])
  // Reset navigation chrome on every route change and bring the new page into view.
  React.useEffect(()=>{ setMenuOpen(false); setDemoOpen(false); window.scrollTo({ top: 0, left: 0, behavior: 'auto' }) },[location.pathname, location.hash])
  // Close the demo role popover on outside click or Escape.
  React.useEffect(()=>{ if(!demoOpen) return
    function onPointerDown(event){ if(!event.target.closest?.('.role-popover, .profile-switch')) setDemoOpen(false) }
    function onKeyDown(event){ if(event.key==='Escape') setDemoOpen(false) }
    document.addEventListener('pointerdown', onPointerDown); document.addEventListener('keydown', onKeyDown)
    return ()=>{ document.removeEventListener('pointerdown', onPointerDown); document.removeEventListener('keydown', onKeyDown) }
  },[demoOpen])
  // Keep the document language in sync for screen readers and translation tools.
  React.useEffect(()=>{ document.documentElement.lang = language === 'vi' ? 'vi' : 'en' },[language])
  const unread = state.notifications.filter(n => n.unread).length
  return <div className="app-shell">
    <a className="skip-link" href="#main-content">{t('Skip to main content','Chuyển đến nội dung chính')}</a>
    <aside id="app-sidebar" className={`sidebar ${menuOpen ? 'open' : ''}`}>
      <div className="sidebar-top"><Link to="/app" className="brand-link"><Logo onDarkSurface/></Link><button className="icon-button mobile-close" onClick={() => setMenuOpen(false)} aria-label={t('Close menu','Đóng menu')}><X size={18}/></button></div>
      {state.role !== 'Student' && <div className="org-switch"><div className="org-logo">G</div><span><b>GreenBite</b><small>Thailand expansion</small></span><ChevronDown size={14}/></div>}
      <div className="sidebar-scroll">{nav.map(group => {
        const links = group.items.map(([label, to, Icon]) => <NavLink key={label} to={to} end={to === '/app'} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-link ${isActive || (to === '/app/mentor' && active.startsWith('/app/mentor')) ? 'active' : ''}`}><Icon size={17}/><span>{t(label)}</span>{label === 'Mock interview' && !hasPremiumAccess('interview') && <LockKeyhole size={12} aria-label={t('Premium feature','Tính năng Premium')}/>}{label === 'Notifications' && unread > 0 && <span className="nav-count">{unread}</span>}</NavLink>)
        return group.collapsed
          ? <details className="nav-group nav-group-expandable" key={group.label}><summary className="nav-label">{t(group.label)} <ChevronDown size={13}/></summary>{links}</details>
          : <div className="nav-group" key={group.label}><div className="nav-label">{t(group.label)}</div>{links}</div>
      })}
        {state.role !== 'Student' && <div className="nav-group"><div className="nav-label">{t('QUICK ACCESS')}</div><NavLink className="nav-link" to="/app/profile" onClick={() => setMenuOpen(false)}><Settings size={17}/><span>{t('Profile & Settings')}</span></NavLink><NavLink className="nav-link premium-nav-link" to="/app/premium" onClick={() => setMenuOpen(false)}><Sparkles size={17}/><span>{t('Premium','Premium')}</span><Badge tone={isPremium?'approved':'ai-demo'}>{isPremium?'PLUS':'NEW'}</Badge></NavLink><button className="nav-link" onClick={() => { setMenuOpen(false); navigate('/app/programs') }}><Plus size={17}/><span>{t('Explore programs')}</span></button></div>}
        {state.role === 'Student' ? <Link className="sidebar-promo student-sidebar-promo" to="/app/portfolio"><Sparkles size={14}/><span>{t('Build real work evidence')}</span></Link> : <div className="sidebar-promo"><div className="promo-icon"><SparklesIcon/></div><b>{t('Build real work evidence')}</b><p>{t('Every approved deliverable can become part of your career portfolio.')}</p><Link to="/app/portfolio">{t('View portfolio')} <ArrowRight size={13}/></Link></div>}
      </div>
      <button className="profile-switch" onClick={() => setDemoOpen(!demoOpen)} aria-expanded={demoOpen} aria-haspopup="true"><Avatar initials={state.role === 'Student' ? 'MA' : state.role === 'Mentor' ? 'NH' : 'GB'} color={state.role === 'Mentor' ? 'violet' : state.role === 'Organization' ? 'green' : 'blue'}/><span><b>{state.role === 'Student' ? 'Minh Anh' : state.role === 'Mentor' ? 'Hoàng Nam' : 'GreenBite Admin'}</b><small>{t(state.role)} {t('demo view','bản mô phỏng')}</small></span><ChevronDown size={15}/></button>
      {demoOpen && <div className="role-popover" role="group" aria-label={t('Switch demo role','Đổi vai trò mô phỏng')}><div className="nav-label">{t('SWITCH DEMO ROLE')}</div>{['Student', 'Mentor', 'Organization', 'Admin'].map(role => <button key={role} onClick={() => goRole(role)}>{t(role)}<span>{state.role === role ? t('Active') : ''}</span></button>)}</div>}
    </aside>
    {menuOpen && <button className="sidebar-scrim" onClick={() => setMenuOpen(false)} aria-label="Close menu"/>}
    <main id="main-content" tabIndex={-1} className="main-shell">
      <header className={`topbar ${state.role === 'Student' ? 'student-topbar' : ''}`}><button className="icon-button menu-trigger" onClick={() => setMenuOpen(true)} aria-label={t('Open menu','Mở menu')}><Menu size={19}/></button>{state.role !== 'Student' && <div className="crumb"><span>GreenBite</span><span className="crumb-sep">/</span><b>{t(pageName(active))}</b></div>}
        <div className="topbar-tools"><label className="search-box"><Search size={15}/><input placeholder={state.role === 'Student' ? t('Search tasks, projects, or skills','Tìm nhiệm vụ, dự án hoặc kỹ năng...') : t('Search workspace')} value={search} onChange={e => setSearch(e.target.value)} ref={searchInputRef} onKeyDown={event=>{if(event.key==='Enter')runSearch();if(event.key==='Escape'){setSearch('');event.currentTarget.blur()}}}/><kbd>{isMac ? '⌘ K' : 'Ctrl K'}</kbd></label>{state.role === 'Student' && <Link className="xp-chip" to="/app/portfolio"><Sparkles size={13}/> 1,240 XP</Link>}{state.role === 'Student' ? <><button className="icon-button theme-toggle" aria-label={theme === 'dark' ? t('Switch to light mode','Chuyển sang giao diện sáng') : t('Switch to dark mode','Chuyển sang giao diện tối')} title={theme === 'dark' ? t('Switch to light mode','Chuyển sang giao diện sáng') : t('Switch to dark mode','Chuyển sang giao diện tối')} aria-pressed={theme === 'dark'} onClick={toggleTheme}>{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button><div className="language-switch app-language-switch" aria-label={t('Choose language','Chọn ngôn ngữ')}><button className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')} aria-pressed={language === 'en'}>EN</button><span/><button className={language === 'vi' ? 'active' : ''} onClick={() => setLanguage('vi')} aria-pressed={language === 'vi'}>VI</button></div></> : <><button className="icon-button theme-toggle" aria-label={theme === 'dark' ? t('Switch to light mode','Chuyển sang giao diện sáng') : t('Switch to dark mode','Chuyển sang giao diện tối')} title={theme === 'dark' ? t('Switch to light mode','Chuyển sang giao diện sáng') : t('Switch to dark mode','Chuyển sang giao diện tối')} aria-pressed={theme === 'dark'} onClick={toggleTheme}>{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button><div className="language-switch app-language-switch"><button className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')} aria-pressed={language === 'en'}>EN</button><span/><button className={language === 'vi' ? 'active' : ''} onClick={() => setLanguage('vi')} aria-pressed={language === 'vi'}>VI</button></div><div className="top-role"><span className="role-dot"/><select aria-label={t('Switch demo role','Đổi vai trò mô phỏng')} value={state.role} onChange={e => goRole(e.target.value)}>{['Student', 'Mentor', 'Organization', 'Admin'].map(r => <option key={r} value={r}>{t(r)}</option>)}</select><ChevronDown size={13}/></div></>}<Link className="top-notify" to="/app/notifications" aria-label={t('Notifications')}><Bell size={18}/>{unread > 0 && <i/>}</Link>{state.role === 'Student' && <Link className="student-help-button" to="/app/help" aria-label={t('Help & Support')}><CircleHelp size={17}/></Link>}<Link to="/app/profile" className="student-avatar-link" aria-label={t('Profile & Settings')}><Avatar initials={state.role === 'Student' ? 'MA' : state.role === 'Mentor' ? 'NH' : 'GB'} color={state.role === 'Mentor' ? 'violet' : state.role === 'Organization' ? 'green' : 'blue'} size="sm"/></Link></div>
      </header>
      {state.role !== 'Student' && <div className={`demo-toolbar ${demoToolsOpen ? 'expanded' : ''}`}><div className="demo-toolbar-summary"><div className="demo-toolbar-info"><span className="demo-pill"><span/> {t('LIVE DEMO')}</span><span className="demo-time"><CalendarClock size={14}/>{date.toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US', { month: 'short', day: 'numeric' })} · 9:00</span><span className="role-chip"><span/> {t(state.role)} {t('view','xem')}</span></div><button className="demo-tools-toggle" aria-expanded={demoToolsOpen} onClick={() => setDemoToolsOpen(open => !open)}><SlidersHorizontal size={14}/>{t('Demo controls','Điều khiển demo')}<ChevronDown size={13}/></button></div>{demoToolsOpen&&<div className="demo-actions"><button onClick={() => advanceDays(1)}>+1 {t('day','ngày')}</button><button onClick={() => advanceDays(3)}>+3 {t('days','ngày')}</button><button onClick={resetClock}><RotateCcw size={13}/> {t('Reset time','Đặt lại thời gian')}</button><span className="demo-divider"/><button onClick={() => { if (window.confirm(t('Reset all VESILA demo data to its starting state?','Đặt lại toàn bộ dữ liệu mô phỏng VESILA?'))) reset() }}><RotateCcw size={13}/> {t('Reset demo','Đặt lại dữ liệu')}</button></div>}</div>}
      <section className="page-content">{state.role==='Student'&&!state.assessment.passed&&!['/app/assessment','/app/programs','/app/premium'].includes(location.pathname)?<AccessGate type="assessment"/>:state.role==='Student'&&state.assessment.passed&&!state.student.onboardingComplete&&!['/app/onboarding','/app/assessment','/app/programs','/app/premium'].includes(location.pathname)?<AccessGate type="onboarding"/>:<ErrorBoundary key={location.pathname}><React.Suspense fallback={<div className="panel page-loading" role="status" aria-live="polite">{t('Loading your workspace…','Đang tải workspace…')}</div>}><Outlet context={{ search }}/></React.Suspense></ErrorBoundary>}</section>
      <footer className="app-footer">{state.role === 'Student' ? <span>VESILA · {t('STUDENT MODE','CHẾ ĐỘ SINH VIÊN')}</span> : <><span>VESILA · GreenBite {t('simulation','mô phỏng')}</span><span>{t('Demo data','Dữ liệu mô phỏng')} · AI Simulation</span></>}</footer>
    </main>
    <nav className="android-bottom-nav" aria-label={t('Main navigation','Điều hướng chính')}>{mobileNav.map(([label,to,Icon])=><NavLink key={label} to={to} end={to==='/app'} className={()=>{const path=to.split('#')[0],hash=to.includes('#')?to.slice(to.indexOf('#')):'';const pathActive=path==='/app'?active==='/app':active===path||active.startsWith(`${path}/`);const selected=pathActive&&(hash?location.hash===hash:!(state.role==='Mentor'&&label==='My Interns'&&location.hash==='#reviews'));return `android-bottom-tab ${selected?'active':''}`}}><Icon size={19}/><span>{t(label)}</span></NavLink>)}</nav>
  </div>
}
function SparklesIcon() { return <Sparkles size={16}/> }
function AccessGate({type}) { const { t } = useApp(); const assessment=type==='assessment'; return <div className="access-gate panel"><span className="access-lock">{assessment?<LockKeyhole size={20}/>:<CheckCircle2 size={20}/>}</span><div className="eyebrow">{assessment?t('APPLICATION STEP','BƯỚC ĐĂNG KÝ'):t('COMPANY ONBOARDING','HỘI NHẬP DOANH NGHIỆP')}</div><h1>{assessment?t('Complete your entry assessment','Hoàn thành đánh giá đầu vào'):t('Finish onboarding to join the workspace','Hoàn tất hội nhập để vào không gian làm việc')}</h1><p>{assessment?t('Your assessment result is below the program threshold. Review the readiness topics and try again before starting the internship.','Kết quả đánh giá hiện thấp hơn ngưỡng chương trình. Hãy xem lại các chủ đề gợi ý và thử lại trước khi bắt đầu thực tập.'):t('You passed the entry assessment. Complete the GreenBite onboarding checklist to unlock your work tasks and company resources.','Bạn đã đạt đánh giá đầu vào. Hoàn tất danh sách hội nhập GreenBite để mở khóa nhiệm vụ và tài nguyên doanh nghiệp.')}</p><Link className="button primary" to={assessment?'/app/assessment':'/app/onboarding'}>{assessment?t('Go to assessment','Đến trang đánh giá'):t('Continue onboarding','Tiếp tục hội nhập')} <ArrowRight size={15}/></Link><small>{t('Results are stored in this browser’s demo workspace.','Kết quả được lưu trong workspace mô phỏng trên trình duyệt này.')}</small></div> }
function PremiumRoute({ featureId, children }) { const { hasPremiumAccess } = useApp(); return hasPremiumAccess(featureId) ? children : <PremiumFeatureLock featureId={featureId}/> }
function pageName(path) { return ({ '/app': 'Overview', '/app/tasks': 'My Tasks', '/app/enterprise': 'Virtual Enterprise', '/app/assistant': 'AI Assistant', '/app/learning': 'Learning Path', '/app/portfolio': 'My Portfolio', '/app/notifications': 'Notifications', '/app/mentor': 'Mentor Space', '/app/org': 'Organization Analytics', '/app/customize': 'Program Customization', '/app/programs': 'Programs', '/app/profile': 'Profile & Settings', '/app/premium': 'Premium', '/app/assessment': 'Entry Assessment', '/app/onboarding': 'Company Onboarding', '/app/team-up': 'Team Up', '/app/interview': 'AI Interview', '/app/events': 'Challenges', '/app/projects': 'My projects', '/app/calendar': 'Work calendar', '/app/careers': 'Career Programs', '/app/help': 'Help & Support' })[path] || 'Task Details' }

export default function App() {
  return <React.Suspense fallback={<div className="boot-loading" role="status" aria-live="polite">VESILA</div>}><Routes><Route path="/" element={<LandingPage/>}/><Route path="/app" element={<AppShell/>}><Route index element={<Dashboard/>}/><Route path="tasks" element={<TasksPage/>}/><Route path="tasks/:taskId" element={<TaskDetail/>}/><Route path="enterprise" element={<CompanyWorkspacePage/>}/><Route path="assistant" element={<AssistantPage/>}/><Route path="learning" element={<InternshipRoadmapPage/>}/><Route path="portfolio" element={<PortfolioPage/>}/><Route path="notifications" element={<NotificationsPage/>}/><Route path="assessment" element={<AssessmentPage/>}/><Route path="onboarding" element={<OnboardingPage/>}/><Route path="programs" element={<ProgramsPage/>}/><Route path="careers" element={<CareersPage/>}/><Route path="help" element={<HelpPage/>}/><Route path="projects" element={<ProjectsPage/>}/><Route path="calendar" element={<CalendarPage/>}/><Route path="profile" element={<ProfilePage/>}/><Route path="premium" element={<PremiumPage/>}/><Route path="mentor" element={<MentorPage/>}/><Route path="org" element={<OrganizationPage/>}/><Route path="customize" element={<CustomizePage/>}/><Route path="team-up" element={<PremiumRoute featureId="team-up"><TeamUpPage/></PremiumRoute>}/><Route path="interview" element={<PremiumRoute featureId="interview"><InterviewPracticePage/></PremiumRoute>}/><Route path="events" element={<PremiumRoute featureId="challenges"><ChallengesPage/></PremiumRoute>}/></Route><Route path="*" element={<LandingPage/>}/></Routes></React.Suspense>
}
