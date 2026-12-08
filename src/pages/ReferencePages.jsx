import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BriefcaseBusiness, CalendarDays, Check, CheckCircle2, ChevronLeft, ChevronRight, CircleHelp, Clock3, Compass, FileText, Filter, FolderKanban, GraduationCap, Mail, MapPin, MessageCircle, Plus, Search, Send, Sparkles, Target, Users, X } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { Avatar, Badge, PageTitle, Progress, SectionHeading } from '../components/ui.jsx'
import { downloadTextFile } from '../services/fileExportService.js'

const roles = [
  { id: 'bd', company: 'GreenBite', companyVi: 'Công ty Cổ phần GreenBite', title: 'Business Development Intern', titleVi: 'Thực tập sinh Phát triển Kinh doanh', skills: ['Market research', 'Partner sourcing', 'Business email'], fit: 86, location: 'TP. Hồ Chí Minh · Hybrid', description: 'Support the Thailand market entry through customer research, partner qualification, and a short pilot recommendation.' },
  { id: 'mkt', company: 'Lumora Retail', companyVi: 'Công ty TNHH Lumora Retail', title: 'Marketing Intern', titleVi: 'Thực tập sinh Marketing', skills: ['Business writing', 'Presentation'], fit: 64, location: 'Hà Nội · Tại văn phòng', description: 'Support a retail launch with a content calendar, customer insight summary, and a small campaign test.' },
  { id: 'data', company: 'Datanest Analytics', companyVi: 'Công ty Cổ phần Datanest Analytics', title: 'Data Analyst Intern', titleVi: 'Thực tập sinh Phân tích dữ liệu', skills: ['Market research', 'Data literacy'], fit: 58, location: 'TP. Hồ Chí Minh · Remote', description: 'Turn a small business dataset into a clear analysis, chart, and decision-ready summary.' },
  { id: 'design', company: 'Pixelfold Studio', companyVi: 'Công ty TNHH Pixelfold Studio', title: 'UI/UX Design Intern', titleVi: 'Thực tập sinh UI/UX Design', skills: ['Presentation'], fit: 32, location: 'Đà Nẵng · Hybrid', description: 'Map a simple learner journey and propose a clean mobile-first interface with reusable components.' }
]

const calendarEvents = [
  { day: 6, title: 'Chốt tiêu chí lead', titleEn: 'Finalize lead criteria', type: 'team', task: 'BD-204' },
  { day: 8, title: 'Nộp danh sách đối tác B2B', titleEn: 'Submit B2B partner shortlist', type: 'deadline', task: 'BD-204' },
  { day: 8, title: 'Mentor review với chị Hà', titleEn: 'Mentor review with Ha', type: 'meeting', task: 'BD-204' },
  { day: 10, title: 'Nộp market report', titleEn: 'Submit market report', type: 'deadline', task: 'BD-203' },
  { day: 10, title: 'Nộp email tiếp cận', titleEn: 'Submit outreach email', type: 'deadline', task: 'BD-205' },
  { day: 12, title: 'Họp cập nhật tuần', titleEn: 'Weekly team check-in', type: 'team', task: 'BD-206' }
]

export function ProjectsPage() {
  const { state, updateExperiences, language, setToast } = useApp()
  const navigate = useNavigate()
  const vi = language === 'vi'
  const [filter, setFilter] = React.useState('all')
  const [creating, setCreating] = React.useState(false)
  const [draft, setDraft] = React.useState({ name: '', goal: '' })
  const projects = state.experiences?.personalProjects || []
  const deliverables = state.tasks.filter(task => task.deliverable || ['In Progress', 'Submitted', 'Approved'].includes(task.status)).slice(0, 4)
  const progress = state.student.progress || 50
  const currentWeek = Math.max(1, Math.min(state.customization.duration, Math.ceil(state.customization.duration * progress / 100)))
  const filtered = filter === 'all' ? [{ id: 'greenbite', status: 'active' }, ...projects] : filter === 'active' ? [{ id: 'greenbite', status: 'active' }, ...projects].filter(item => item.status === 'active') : projects.filter(item => item.status === 'complete')

  function createProject(event) {
    event.preventDefault()
    if (!draft.name.trim()) return
    updateExperiences({ personalProjects: [{ id: `PERSONAL-${Date.now()}`, name: draft.name.trim(), goal: draft.goal.trim(), status: 'active', createdAt: new Date().toISOString() }, ...projects] })
    setDraft({ name: '', goal: '' })
    setCreating(false)
    setToast(vi ? 'Đã tạo dự án cá nhân' : 'Personal project created')
  }

  return <>
    <PageTitle title={vi ? 'Dự án của tôi' : 'My projects'} description={vi ? 'Theo dõi dự án đang thực hành và biến đầu ra thành minh chứng năng lực.' : 'Track your practice projects and turn completed work into evidence of your skills.'} action={<button className="button primary small" onClick={() => setCreating(true)}><Plus size={14}/>{vi ? 'Tạo dự án cá nhân' : 'Create personal project'}</button>}/>
    <div className="reference-filter-bar" role="tablist" aria-label={vi ? 'Lọc dự án' : 'Project filters'}>{[['all', vi ? 'Tất cả' : 'All'], ['active', vi ? 'Đang thực hiện' : 'In progress'], ['complete', vi ? 'Đã hoàn thành' : 'Completed']].map(([id,label])=><button key={id} className={filter===id?'active':''} onClick={()=>setFilter(id)}>{label}<span>{id==='all'?projects.length+1:id==='active'?projects.filter(p=>p.status==='active').length+1:projects.filter(p=>p.status==='complete').length}</span></button>)}</div>
    <div className="reference-project-grid">
      {filtered.some(item=>item.id==='greenbite')&&<section className="reference-project-card panel"><div className="reference-project-main"><span className="reference-project-mark greenbite-mark">G</span><div><small>{vi?'DỰ ÁN MÔ PHỎNG':'SIMULATED PROJECT'}</small><h2>GreenBite — Thailand Market Entry</h2><p>{vi?'Thực tập sinh Phát triển Kinh doanh':'Business Development Intern'} · {state.customization.duration} {vi?'tuần':'weeks'} · {vi?`Tuần ${currentWeek}/${state.customization.duration}`:`Week ${currentWeek}/${state.customization.duration}`}</p><span>{vi?'Mục tiêu: nghiên cứu thị trường và đề xuất hướng tiếp cận đối tác B2B tại Thái Lan.':'Goal: research the market and recommend a B2B partner approach for Thailand.'}</span></div></div><div className="reference-project-progress"><div><small>{vi?'TIẾN ĐỘ DỰ ÁN':'PROJECT PROGRESS'}</small><b>{progress}%</b></div><Progress value={progress}/></div><button className="button primary small" onClick={()=>navigate('/app/enterprise')}>{vi?'Mở dự án':'Open project'} <ArrowRight size={14}/></button></section>}
      <section className="reference-personal-card panel"><span className="personal-project-mark">P</span><small>{vi?'CÁ NHÂN':'PERSONAL'}</small><h3>{vi?'Project cá nhân':'Personal project'}</h3><p>{vi?'Tạo một sản phẩm nhỏ để thể hiện kỹ năng bạn muốn phát triển.':'Build a small product that shows the skill you want to develop.'}</p><button className="button soft small" onClick={()=>setCreating(true)}>{vi?'Tiếp tục xây dựng':'Start building'} <ArrowRight size={13}/></button></section>
      {filtered.some(item=>item.id==='greenbite')&&<section className="reference-roadmap panel"><SectionHeading title={vi?`Lộ trình ${state.customization.duration} tuần`:`${state.customization.duration}-week roadmap`} sub={vi?'Mỗi giai đoạn có nhóm nhiệm vụ và sản phẩm đầu ra cụ thể.':'Each phase has a clear set of tasks and deliverables.'}/><div className="reference-roadmap-phases">{[[1,3,vi?'Làm quen vai trò':'Onboarding'],[4,6,vi?'Nghiên cứu & tìm lead':'Research & leads'],[7,9,vi?'Giao tiếp kinh doanh':'Business communication'],[10,12,vi?'Đề xuất & bàn giao':'Proposal & handover']].map(([from,to,title],index)=>{const done=currentWeek>to;const current=currentWeek>=from&&currentWeek<=to;return <button key={from} className={`reference-roadmap-phase ${done?'done':''} ${current?'current':''}`} onClick={()=>navigate('/app/learning')}><span>{done?<Check size={13}/>:String(index+1).padStart(2,'0')}</span><small>{vi?`TUẦN ${from}–${to}`:`WEEK ${from}–${to}`}</small><b>{title}</b><em>{done?(vi?'Hoàn thành':'Complete'):current?(vi?'Đang làm':'In progress'):(vi?'Sắp tới':'Upcoming')}</em></button>})}</div></section>}
      <section className="reference-deliverables panel"><SectionHeading title={vi?'Sản phẩm đã tạo':'Deliverables'} sub={vi?'Đầu ra đã được mentor xem hoặc đang hoàn thiện.':'Work reviewed by your mentor or currently in progress.'}/>{deliverables.map(item=><div className="reference-deliverable" key={item.id}><span className={`deliverable-dot ${item.status==='Approved'?'done':''}`}/><b>{item.title}</b><Badge tone={item.status==='Approved'?'approved':item.status==='Submitted'?'submitted':'in-progress'}>{vi?(item.status==='Approved'?'Đã review':item.status==='Submitted'?'Đang review':'Đang hoàn thiện'):(item.status==='Approved'?'Reviewed':item.status==='Submitted'?'In review':'In progress')}</Badge></div>)}{projects.map(project=><div className="reference-deliverable" key={project.id}><span className="deliverable-dot"/><b>{project.name}</b><Badge tone="in-progress">{vi?'Dự án cá nhân':'Personal project'}</Badge></div>)}{!deliverables.length&&!projects.length&&<p className="reference-empty-note">{vi?'Sản phẩm bạn nộp sẽ xuất hiện tại đây.':'Your submitted work will appear here.'}</p>}</section>
    </div>
    {creating&&<div className="modal-backdrop" onClick={()=>setCreating(false)}><form className="modal-card reference-form" onClick={event=>event.stopPropagation()} onSubmit={createProject}><button type="button" className="modal-close" onClick={()=>setCreating(false)}><X size={16}/></button><div className="eyebrow">{vi?'DỰ ÁN CÁ NHÂN':'PERSONAL PROJECT'}</div><h2>{vi?'Bắt đầu một dự án mới':'Start a new project'}</h2><label>{vi?'Tên dự án':'Project name'}<input required value={draft.name} onChange={event=>setDraft(current=>({...current,name:event.target.value}))} placeholder={vi?'VD: Landing page cho quán cà phê':'e.g. Cafe landing page'}/></label><label>{vi?'Kỹ năng hoặc mục tiêu':'Skill or goal'}<textarea rows={3} value={draft.goal} onChange={event=>setDraft(current=>({...current,goal:event.target.value}))} placeholder={vi?'Bạn muốn luyện kỹ năng gì?':'What do you want to practice?'}/></label><div className="modal-actions"><button type="button" className="button quiet" onClick={()=>setCreating(false)}>{vi?'Hủy':'Cancel'}</button><button className="button primary">{vi?'Tạo dự án':'Create project'} <Check size={14}/></button></div></form></div>}
  </>
}

export function CalendarPage() {
  const { state, updateExperiences, setToast, language } = useApp()
  const vi = language === 'vi'
  const [month, setMonth] = React.useState(new Date(2026, 11, 1))
  const [selectedDay, setSelectedDay] = React.useState(6)
  const [view, setView] = React.useState('month')
  const moods = state.experiences?.dailyMoods || {}
  const days = new Date(month.getFullYear(), month.getMonth()+1, 0).getDate()
  const mondayOffset = (new Date(month.getFullYear(), month.getMonth(), 1).getDay()+6)%7
  const monthLabel = month.toLocaleDateString(vi?'vi-VN':'en-US',{month:'long',year:'numeric'})
  const events = calendarEvents.filter(item=>item.day===selectedDay)
  const moodLabels = vi?['Vui vẻ','Bình thường','Mệt mỏi']:['Happy','Okay','Tired']
  const moodIcons = ['☺','◉','☹']
  const moodKey = `${month.getFullYear()}-${String(month.getMonth()+1).padStart(2,'0')}-${String(selectedDay).padStart(2,'0')}`
  function shiftMonth(amount) { setMonth(current=>new Date(current.getFullYear(),current.getMonth()+amount,1));setSelectedDay(1) }
  function recordMood(value) { updateExperiences({dailyMoods:{...moods,[moodKey]:value}});setToast(vi?'Đã lưu cảm xúc hôm nay':'Mood saved for today') }
  function exportCalendar() {
    const escapeIcs = value => String(value).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1')
    const asUtc = value => value.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
    const stamp = asUtc(new Date())
    const entries = calendarEvents.map((event, index) => {
      const hour = event.type === 'deadline' ? 23 : event.type === 'meeting' ? 19 : 9
      const minute = event.type === 'deadline' ? 45 : event.type === 'meeting' ? 30 : 0
      const start = new Date(month.getFullYear(), month.getMonth(), event.day, hour, minute)
      const end = new Date(start.getTime() + (event.type === 'deadline' ? 15 : 30) * 60_000)
      const title = vi ? event.title : event.titleEn
      return ['BEGIN:VEVENT', `UID:${month.getFullYear()}-${month.getMonth()+1}-${event.day}-${event.task}-${index}@vesila.local`, `DTSTAMP:${stamp}`, `DTSTART:${asUtc(start)}`, `DTEND:${asUtc(end)}`, `SUMMARY:${escapeIcs(title)}`, `DESCRIPTION:${escapeIcs(`${event.type} · ${event.task}`)}`, `URL:${window.location.origin}/app/tasks/${event.task}`, 'END:VEVENT'].join('\r\n')
    })
    const content = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//VESILA//Work Calendar//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...entries, 'END:VCALENDAR'].join('\r\n')
    const filename = `vesila-calendar-${month.getFullYear()}-${String(month.getMonth()+1).padStart(2,'0')}.ics`
    downloadTextFile(filename, content, 'text/calendar;charset=utf-8')
    setToast(vi ? 'Đã tải lịch .ics để nhập vào ứng dụng lịch.' : 'Calendar .ics downloaded for import into your calendar app.')
  }
  const cells = [...Array(mondayOffset).fill(null), ...Array.from({length:days},(_,index)=>index+1)]
  while(cells.length%7) cells.push(null)
  const eventDays = new Set(calendarEvents.map(event=>event.day))
  return <>
    <PageTitle title={vi?'Lịch làm việc':'Work calendar'} description={vi?'Theo dõi deadline, lịch hẹn và ghi lại cảm xúc trong hành trình thực tập.':'Keep track of deadlines and meetings, and reflect on how each workday felt.'} action={<button className="button soft small" onClick={exportCalendar} title={vi?'Tải file để nhập vào Google Calendar, Outlook hoặc Apple Calendar':'Download an .ics file to import into Google Calendar, Outlook, or Apple Calendar'}><CalendarDays size={14}/>{vi?'Tải lịch .ics':'Download .ics'}</button>}/>
    <div className="reference-calendar-toolbar panel"><div className="reference-calendar-views">{[['month',vi?'Tháng':'Month'],['week',vi?'Tuần':'Week'],['list',vi?'Danh sách':'List']].map(([id,label])=><button className={view===id?'active':''} key={id} onClick={()=>setView(id)}>{label}</button>)}</div><div className="reference-calendar-month"><button aria-label={vi?'Tháng trước':'Previous month'} onClick={()=>shiftMonth(-1)}><ChevronLeft size={16}/></button><b>{monthLabel}</b><button aria-label={vi?'Tháng sau':'Next month'} onClick={()=>shiftMonth(1)}><ChevronRight size={16}/></button></div></div>
    <div className="reference-calendar-layout"><section className="reference-month panel"><div className="reference-weekdays">{(vi?['Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật']:['Mon','Tue','Wed','Thu','Fri','Sat','Sun']).map(day=><span key={day}>{day}</span>)}</div>{view==='list'?<div className="reference-event-list">{calendarEvents.map((event,index)=><button key={`${event.day}-${event.title}`} className="reference-event-row" onClick={()=>setSelectedDay(event.day)}><b>{String(event.day).padStart(2,'0')}</b><span><strong>{vi?event.title:event.titleEn}</strong><small>{event.type==='deadline'?'23:59 · Deadline':event.type==='meeting'?'19:30 · Online':'Team calendar'}</small></span><Badge tone={event.type==='deadline'?'overdue':event.type==='meeting'?'submitted':'approved'}>{vi?(event.type==='deadline'?'Hạn nộp':event.type==='meeting'?'Mentor':'Nhóm'):event.type}</Badge></button>)}</div>:<div className={`reference-calendar-grid ${view==='week'?'week-view':''}`}>{(view==='week'?cells.slice(Math.max(0,Math.floor((selectedDay-1+mondayOffset)/7)*7),Math.floor((selectedDay-1+mondayOffset)/7)*7+7):cells).map((day,index)=><button key={`${day||'blank'}-${index}`} className={`reference-calendar-day ${day===selectedDay?'selected':''} ${day===6?'today':''} ${!day?'blank':''}`} disabled={!day} onClick={()=>day&&setSelectedDay(day)}><b>{day}</b>{day&&eventDays.has(day)&&<span className="calendar-event-dots">{calendarEvents.filter(event=>event.day===day).slice(0,3).map((event,i)=><i className={event.type} key={i}/>)}</span>}{day&&moods[`${month.getFullYear()}-${String(month.getMonth()+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`]&&<small>{moodIcons[moods[`${month.getFullYear()}-${String(month.getMonth()+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`]]}</small>}</button>)}</div>}<div className="reference-calendar-legend"><span><i className="deadline"/>{vi?'Deadline':'Deadline'}</span><span><i className="meeting"/>{vi?'Lịch hẹn':'Meeting'}</span><span><i className="team"/>{vi?'Nhóm':'Team'}</span><span><i className="mood"/>{vi?'Cảm xúc':'Mood saved'}</span></div></section>
      <aside className="reference-calendar-aside"><section className="reference-day-card panel"><small>{vi?'CHỦ NHẬT':'SUNDAY'}</small><div className="reference-day-date">{String(selectedDay).padStart(2,'0')}/{String(month.getMonth()+1).padStart(2,'0')}/{month.getFullYear()}</div><Badge tone="in-progress">{selectedDay===6?(vi?'Hôm nay':'Today'):(vi?'Ngày đã chọn':'Selected day')}</Badge><div className="reference-day-events">{events.length?events.map(event=><Link to={`/app/tasks/${event.task}`} key={event.title}><span className={`calendar-event-mark ${event.type}`}/><span><b>{vi?event.title:event.titleEn}</b><small>{event.type==='deadline'?'23:59 · Deadline':event.type==='meeting'?'19:30 · Online':vi?'Hôm nay · Nhóm':'Today · Team'}</small></span><ArrowUpRight size={13}/></Link>):<p className="reference-empty-note">{vi?'Chưa có lịch hẹn trong ngày này.':'No scheduled events for this day.'}</p>}</div><div className="reference-mood-picker"><b>{vi?'Ghi cảm xúc hôm nay':'How are you feeling today?'}</b><div>{moodLabels.map((label,index)=><button key={label} className={moods[moodKey]===index?'selected':''} onClick={()=>recordMood(index)} aria-label={label}><span>{moodIcons[index]}</span><small>{label}</small></button>)}</div></div></section><section className="reference-upcoming panel"><SectionHeading title={vi?'Sắp tới':'Coming up'} sub={vi?'Các hoạt động tiếp theo.':'Your next activities.'}/>{calendarEvents.filter(event=>event.day>=selectedDay).slice(0,4).map(event=><Link to={`/app/tasks/${event.task}`} className="reference-upcoming-item" key={`${event.day}-${event.title}`}><b>{String(event.day).padStart(2,'0')}</b><span><strong>{vi?event.title:event.titleEn}</strong><small>{event.type==='deadline'?'23:59 · Deadline':event.type==='meeting'?'19:30 · Online':vi?'Hôm nay · Nhóm':'Today · Team'}</small></span></Link>)}</section><div className="reference-calendar-quote">“<p>{vi?'Cố lên, bạn đang tiến gần hơn đến mục tiêu của mình!':'Keep going. Every small step moves you closer to your goal.'}</p><small>— VESILA</small></div></aside>
    </div>
  </>
}

export function CareersPage() {
  const { state, updateExperiences, language, setToast } = useApp()
  const navigate = useNavigate()
  const [filter, setFilter] = React.useState('All')
  const [sort, setSort] = React.useState('fit')
  const [selected, setSelected] = React.useState(null)
  const vi=language==='vi'
  const categories=['All','Business','Marketing','Analytics']
  const visible=roles.filter(role=>filter==='All'||role.skills.some(skill=>skill.toLowerCase().includes(filter.toLowerCase()))||role.title.toLowerCase().includes(filter.toLowerCase())).sort((a,b)=>sort==='fit'?b.fit-a.fit:a.title.localeCompare(b.title))
  const applications=state.experiences?.careerApplications||[]
  function apply(role){updateExperiences({careerApplications:[...applications,role.id]});setSelected(null);setToast(vi?'Đã lưu vị trí vào danh sách quan tâm':'Role saved to your application list')}
  return <>
    <PageTitle title={vi?'Chương trình tuyển dụng':'Career programs'} description={vi?'Khám phá vị trí thực tập mô phỏng phù hợp với kỹ năng và portfolio của bạn.':'Explore simulated internship roles matched to your skills and portfolio.'} action={<button className="button soft small" onClick={()=>navigate('/app/assessment')}><Target size={14}/>{vi?'Làm bài đánh giá':'Take skills assessment'}</button>}/>
    <section className="reference-career-banner"><small>{vi?'BẠN MUỐN THỬ SỨC VỚI CÔNG VIỆC NÀO?':'READY FOR YOUR NEXT STEP?'}</small><h2>{vi?'Chọn vai trò trước — xây dựng kinh nghiệm theo từng bước.':'Choose a role and build experience one step at a time.'}</h2><GraduationCap size={34}/></section>
    <div className="reference-career-toolbar"><div className="reference-filter-bar">{categories.map(category=><button key={category} className={filter===category?'active':''} onClick={()=>setFilter(category)}>{vi?({All:'Tất cả',Business:'Kinh doanh',Marketing:'Marketing',Analytics:'Phân tích'}[category]):category}</button>)}</div><label>{vi?'Sắp xếp':'Sort'}<select value={sort} onChange={event=>setSort(event.target.value)}><option value="fit">{vi?'Phù hợp với mục tiêu của bạn':'Best match'}</option><option value="name">{vi?'Tên vị trí':'Role name'}</option></select></label></div>
    <div className="reference-career-grid">{visible.map(role=><article className="reference-career-card panel" key={role.id}><span className={`reference-company-mark company-${role.id}`}>{role.company.slice(0,1)}</span><div className="reference-career-main"><small>{vi?role.companyVi:role.company}</small><h3>{vi?role.titleVi:role.title}</h3><div className="reference-skill-chips">{role.skills.map(skill=><span key={skill}>{skill}</span>)}</div></div><div className="reference-fit-score"><b>{role.fit}%</b><small>{vi?'phù hợp':'match'}</small></div><footer><span><MapPin size={12}/>{role.location}</span><button className="text-link" onClick={()=>setSelected(role)}>{vi?'Xem chi tiết':'View details'} <ArrowRight size={13}/></button></footer></article>)}</div>
    <p className="reference-demo-disclaimer">{vi?'Doanh nghiệp và tin tuyển dụng trong bản demo là dữ liệu mẫu.':'Companies and role listings in this demo are sample data.'} {applications.length>0&&<span>{applications.length} {vi?'vị trí đã lưu':'roles saved'}</span>}</p>
    {selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><article className="modal-card reference-role-modal" onClick={event=>event.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}><X size={16}/></button><div className="eyebrow">{selected.company}</div><h2>{vi?selected.titleVi:selected.title}</h2><p>{selected.description}</p><div className="reference-role-meta"><span><MapPin size={14}/>{selected.location}</span><span><Target size={14}/>{selected.fit}% {vi?'phù hợp':'match'}</span></div><div className="reference-skill-chips">{selected.skills.map(skill=><span key={skill}>{skill}</span>)}</div><div className="modal-actions"><button className="button quiet" onClick={()=>setSelected(null)}>{vi?'Đóng':'Close'}</button><button className="button primary" onClick={()=>apply(selected)}>{vi?'Lưu vị trí':'Save role'} <ArrowRight size={14}/></button></div></article></div>}
  </>
}

const helpSteps=[
  {title:'Bắt đầu với VESILA',titleEn:'Getting started',detail:'Đăng ký, chọn vai trò và thiết lập lộ trình.',detailEn:'Create a profile, choose a role, and set up your learning path.'},
  {title:'Làm nhiệm vụ mô phỏng',titleEn:'Simulation assignments',detail:'Đọc brief, nộp sản phẩm và theo dõi deadline.',detailEn:'Read the brief, submit work, and track deadlines.'},
  {title:'AI Mentor & feedback',titleEn:'AI Mentor & feedback',detail:'Cách hỏi mentor và cải thiện bản nháp.',detailEn:'Ask for guidance and improve your draft.'},
  {title:'Portfolio & chia sẻ',titleEn:'Portfolio & sharing',detail:'Lưu minh chứng và quản lý quyền hiển thị.',detailEn:'Save evidence and manage what you share.'}
]
const helpFaqs=[
  ['VESILA có phải nơi tuyển dụng hoặc cam kết thực tập không?','Không. VESILA cung cấp môi trường thực hành mô phỏng; không cam kết việc làm hay suất thực tập.','Is VESILA a recruiter or a guaranteed internship?','No. VESILA is a simulated practice environment and does not guarantee a job or internship placement.'],
  ['Sản phẩm mô phỏng có thể đưa vào CV không?','Bạn có thể trình bày như project thực hành, ghi rõ bối cảnh mô phỏng và vai trò của mình.','Can I include simulated work in my CV?','Yes. Present it as a practice project and clearly describe the simulated context and your role.'],
  ['AI Mentor có làm bài thay mình không?','AI Mentor hỗ trợ giải thích, gợi ý và review. Bạn vẫn tự nghiên cứu và chịu trách nhiệm với sản phẩm.','Does AI Mentor do the work for me?','AI Mentor explains, suggests, and reviews. You remain responsible for researching and producing your work.'],
  ['Ai phê duyệt sản phẩm và đánh giá cuối kỳ?','Mentor phụ trách xác nhận phản hồi và điểm số cuối cùng.','Who approves work and final scores?','Your assigned human mentor confirms feedback and final scores.']
]

export function HelpPage() {
  const { language, setToast, state, updateExperiences } = useApp()
  const [query,setQuery]=React.useState('')
  const [open,setOpen]=React.useState(0)
  const [supportOpen,setSupportOpen]=React.useState(false)
  const [supportDraft,setSupportDraft]=React.useState({topic:'Task support',message:''})
  const vi=language==='vi'
  const faqs=helpFaqs.filter(item=>!query||`${item[0]} ${item[1]} ${item[2]} ${item[3]}`.toLowerCase().includes(query.toLowerCase()))
  const supportRequests=state.experiences?.supportRequests||[]
  function submitSupport(event){
    event.preventDefault()
    const request={id:`SUP-${Date.now()}`,topic:supportDraft.topic,message:supportDraft.message.trim(),createdAt:new Date().toISOString(),status:'Saved in demo workspace'}
    updateExperiences({supportRequests:[request,...supportRequests]})
    setSupportDraft({topic:'Task support',message:''})
    setSupportOpen(false)
    setToast(vi?'Đã lưu yêu cầu hỗ trợ trong workspace mô phỏng.':'Support request saved in your demo workspace.')
  }
  return <>
    <PageTitle title={vi?'Trợ giúp & Hỗ trợ':'Help & Support'} description={vi?'Tìm câu trả lời, xem hướng dẫn sử dụng và gửi yêu cầu hỗ trợ khi bạn gặp vướng mắc.':'Find answers, explore the guides, or contact support when you get stuck.'}/>
    <section className="reference-help-hero"><div><small>{vi?'BẠN ĐANG CẦN GIÚP ĐỠ?':'NEED A HAND?'}</small><h2>{vi?'Tìm hướng dẫn phù hợp với vấn đề bạn đang gặp.':'Find the right guide for what you are working through.'}</h2></div><label><Search size={15}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder={vi?'Tìm kiếm câu hỏi...':'Search help topics...'}/></label></section>
    <div className="reference-help-steps">{helpSteps.map((step,index)=><article className="panel" key={step.title}><span>{String(index+1).padStart(2,'0')}</span><b>{vi?step.title:step.titleEn}</b><small>{vi?step.detail:step.detailEn}</small></article>)}</div>
    <div className="reference-help-grid"><section className="panel reference-faq-panel"><SectionHeading title={vi?'Câu hỏi thường gặp':'Frequently asked questions'} sub={vi?'Một số câu hỏi sinh viên thường quan tâm.':'Answers to common student questions.'}/>{faqs.length?faqs.map((item,index)=><article className={`reference-faq ${open===index?'open':''}`} key={item[0]}><button onClick={()=>setOpen(open===index?-1:index)}><b>{vi?item[0]:item[2]}</b><span>{open===index?'−':'+'}</span></button>{open===index&&<p>{vi?item[1]:item[3]}</p>}</article>):<p className="reference-empty-note">{vi?'Không tìm thấy câu hỏi phù hợp. Hãy thử từ khóa khác.':'No matching questions. Try another search.'}</p>}</section><aside className="panel reference-contact-panel"><SectionHeading title={vi?'Liên hệ hỗ trợ':'Contact support'} sub={vi?'Chọn kênh phù hợp với vấn đề của bạn.':'Choose the right channel for your question.'}/><Link className="button primary full" to="/app/assistant"><Sparkles size={14}/>{vi?'Chat với AI Mentor':'Chat with AI Mentor'}</Link><button type="button" className="button soft full" onClick={()=>setSupportOpen(true)}><Mail size={14}/>{vi?'Gửi yêu cầu hỗ trợ':'Send a support request'}</button><small>{supportRequests.length?`${supportRequests.length} ${vi?'yêu cầu đã lưu trong workspace':'request(s) saved in your workspace'}`:(vi?'Yêu cầu được lưu trong bản demo trên trình duyệt này.':'Requests are saved in this browser’s demo workspace.')}</small></aside></div>
    {supportOpen&&<div className="modal-backdrop" onClick={()=>setSupportOpen(false)}><form className="modal-card reference-form" onClick={event=>event.stopPropagation()} onSubmit={submitSupport}><button type="button" className="modal-close" onClick={()=>setSupportOpen(false)} aria-label={vi?'Đóng biểu mẫu':'Close form'}><X size={16}/></button><div className="eyebrow">{vi?'YÊU CẦU HỖ TRỢ':'SUPPORT REQUEST'}</div><h2>{vi?'Bạn cần hỗ trợ việc gì?':'What do you need help with?'}</h2><p className="panel-desc">{vi?'Yêu cầu sẽ được lưu trong workspace mô phỏng trên trình duyệt này.':'This request will be saved in this browser’s demo workspace.'}</p><label>{vi?'Chủ đề':'Topic'}<select value={supportDraft.topic} onChange={event=>setSupportDraft(current=>({...current,topic:event.target.value}))}><option value="Task support">{vi?'Nhiệm vụ':'Task support'}</option><option value="Account">{vi?'Tài khoản':'Account'}</option><option value="Technical issue">{vi?'Lỗi kỹ thuật':'Technical issue'}</option><option value="Other">{vi?'Khác':'Other'}</option></select></label><label>{vi?'Mô tả vấn đề':'Describe the issue'}<textarea required minLength={10} rows={5} value={supportDraft.message} onChange={event=>setSupportDraft(current=>({...current,message:event.target.value}))} placeholder={vi?'Cho biết bạn đang làm gì và vấn đề xuất hiện ra sao...':'What were you doing, and what happened?'}/></label><div className="modal-actions"><button type="button" className="button quiet" onClick={()=>setSupportOpen(false)}>{vi?'Hủy':'Cancel'}</button><button className="button primary">{vi?'Lưu yêu cầu':'Save request'} <Send size={14}/></button></div></form></div>}
  </>
}
