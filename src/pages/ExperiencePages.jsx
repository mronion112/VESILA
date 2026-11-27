import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Award, Bot, BriefcaseBusiness, CalendarDays, Check, CheckCircle2, Clock3, Compass, FileText, Lightbulb, MessageSquareText, Mic2, Rocket, Send, ShieldCheck, Sparkles, Target, Users, WandSparkles } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { Badge, PageTitle, Progress, SectionHeading } from '../components/ui.jsx'

const roadmap = [
  { week: 1, en: 'Join the company', vi: 'Gia nhập doanh nghiệp', work: ['Onboarding & team agreements', 'Product and value proposition review'], outputs: ['Personal learning goals', 'Company and product brief'], task: 'BD-201' },
  { week: 2, en: 'Understand the market', vi: 'Tìm hiểu thị trường', work: ['Define the business question', 'Collect and cite market evidence'], outputs: ['Research plan', 'Source log'], task: 'BD-203' },
  { week: 3, en: 'Map customer needs', vi: 'Phân tích nhu cầu khách hàng', work: ['Build customer profiles', 'Compare route-to-market options'], outputs: ['Customer insight map', 'Market opportunity brief'], task: 'BD-203' },
  { week: 4, en: 'Find the right partners', vi: 'Tìm đối tác phù hợp', work: ['Set partner qualification criteria', 'Build a verified prospect list'], outputs: ['10 qualified B2B prospects', 'Partner scorecard'], task: 'BD-204' },
  { week: 5, en: 'Collaborate across teams', vi: 'Phối hợp liên phòng ban', work: ['Run a cross-functional check-in', 'Capture decisions and owners'], outputs: ['Meeting notes', 'Action tracker'], task: 'BD-204' },
  { week: 6, en: 'Practice professional outreach', vi: 'Thực hành tiếp cận chuyên nghiệp', work: ['Write a concise first-touch email', 'Plan a thoughtful follow-up'], outputs: ['Email sequence', 'Mentor-reviewed message'], task: 'BD-205' },
  { week: 7, en: 'Handle business conversations', vi: 'Thực hành trao đổi kinh doanh', work: ['Respond to partner questions', 'Document needs and objections'], outputs: ['Conversation brief', 'Next-step recommendation'], task: 'BD-205' },
  { week: 8, en: 'Shape the pilot', vi: 'Thiết kế chương trình thử nghiệm', work: ['Compare pilot scenarios', 'Estimate volumes and assumptions'], outputs: ['Pilot options', 'Assumption register'], task: 'BD-206' },
  { week: 9, en: 'Build the business case', vi: 'Xây dựng đề xuất kinh doanh', work: ['Connect evidence to a recommendation', 'Define success measures'], outputs: ['Business proposal', 'Pilot scorecard'], task: 'BD-206' },
  { week: 10, en: 'Test and improve', vi: 'Thử nghiệm và cải tiến', work: ['Review mentor feedback', 'Improve one part of the solution'], outputs: ['Revision log', 'Improved deliverable'], task: 'BD-206' },
  { week: 11, en: 'Prepare the handover', vi: 'Chuẩn bị bàn giao', work: ['Organize files and decisions', 'Write a clear status report'], outputs: ['Handover pack', 'Progress report'], task: 'BD-207' },
  { week: 12, en: 'Present your work', vi: 'Trình bày kết quả', work: ['Present recommendation and evidence', 'Reflect on growth and next steps'], outputs: ['Final presentation', 'Portfolio-ready evidence'], task: 'BD-207' }
]

const rubric = [
  { en: 'Product quality', vi: 'Chất lượng sản phẩm', weight: 35, evidenceEn: 'Accuracy, usefulness, completeness, and quality of milestone handovers.', evidenceVi: 'Tính đúng đắn, khả năng ứng dụng, độ hoàn thiện và chất lượng bàn giao theo mốc.' },
  { en: 'Consistency & ownership', vi: 'Chuyên cần & tinh thần chủ động', weight: 15, evidenceEn: 'On-time delivery, regular progress updates, and early questions when blocked.', evidenceVi: 'Nộp đúng hạn, cập nhật tiến độ đều đặn và chủ động hỏi khi gặp vướng mắc.' },
  { en: 'Creativity', vi: 'Sáng tạo', weight: 15, evidenceEn: 'Useful improvements, thoughtful experiments, and solutions beyond the basic brief.', evidenceVi: 'Cải tiến có ích, thử nghiệm có suy nghĩ và giải pháp vượt yêu cầu cơ bản.' },
  { en: 'Professional skills', vi: 'Kỹ năng chuyên môn', weight: 25, evidenceEn: 'Role-specific knowledge, clear communication, and sound problem solving.', evidenceVi: 'Kiến thức chuyên môn, giao tiếp rõ ràng và tư duy giải quyết vấn đề.' },
  { en: 'Growth potential', vi: 'Tiềm năng phát triển', weight: 10, evidenceEn: 'Progress between milestones, adaptability, and how feedback is applied.', evidenceVi: 'Mức tiến bộ qua từng mốc, khả năng thích nghi và cách vận dụng góp ý.' }
]

const roadmapTextVi = {
  'Onboarding & team agreements': 'Hội nhập và thống nhất cách làm việc',
  'Product and value proposition review': 'Tìm hiểu sản phẩm và giá trị khác biệt',
  'Define the business question': 'Xác định câu hỏi kinh doanh',
  'Collect and cite market evidence': 'Thu thập và trích dẫn minh chứng thị trường',
  'Build customer profiles': 'Xây dựng chân dung khách hàng',
  'Compare route-to-market options': 'So sánh các kênh tiếp cận thị trường',
  'Set partner qualification criteria': 'Xác định tiêu chí chọn đối tác',
  'Build a verified prospect list': 'Lập danh sách đối tác đã xác minh',
  'Run a cross-functional check-in': 'Tổ chức buổi cập nhật liên phòng ban',
  'Capture decisions and owners': 'Ghi lại quyết định và người phụ trách',
  'Write a concise first-touch email': 'Viết email tiếp cận đầu tiên súc tích',
  'Plan a thoughtful follow-up': 'Lên kế hoạch theo dõi phù hợp',
  'Respond to partner questions': 'Phản hồi câu hỏi từ đối tác',
  'Document needs and objections': 'Ghi nhận nhu cầu và băn khoăn',
  'Compare pilot scenarios': 'So sánh các phương án thử nghiệm',
  'Estimate volumes and assumptions': 'Ước tính sản lượng và nêu giả định',
  'Connect evidence to a recommendation': 'Liên kết minh chứng với đề xuất',
  'Define success measures': 'Xác định chỉ số thành công',
  'Review mentor feedback': 'Xem lại góp ý từ mentor',
  'Improve one part of the solution': 'Cải tiến một phần giải pháp',
  'Organize files and decisions': 'Sắp xếp tài liệu và quyết định',
  'Write a clear status report': 'Viết báo cáo tiến độ rõ ràng',
  'Present recommendation and evidence': 'Trình bày đề xuất cùng minh chứng',
  'Reflect on growth and next steps': 'Nhìn lại tiến bộ và bước tiếp theo',
  'Personal learning goals': 'Mục tiêu học tập cá nhân',
  'Company and product brief': 'Tóm tắt doanh nghiệp và sản phẩm',
  'Research plan': 'Kế hoạch nghiên cứu', 'Source log': 'Danh sách nguồn tham khảo',
  'Customer insight map': 'Bản đồ insight khách hàng', 'Market opportunity brief': 'Tóm tắt cơ hội thị trường',
  '10 qualified B2B prospects': 'Danh sách 10 đối tác B2B phù hợp', 'Partner scorecard': 'Bảng đánh giá đối tác',
  'Meeting notes': 'Biên bản cuộc họp', 'Action tracker': 'Bảng theo dõi đầu việc',
  'Email sequence': 'Chuỗi email tiếp cận', 'Mentor-reviewed message': 'Email đã được mentor góp ý',
  'Conversation brief': 'Tóm tắt trao đổi', 'Next-step recommendation': 'Đề xuất bước tiếp theo',
  'Pilot options': 'Các phương án thử nghiệm', 'Assumption register': 'Danh sách giả định',
  'Business proposal': 'Đề xuất kinh doanh', 'Pilot scorecard': 'Bảng đo lường thử nghiệm',
  'Revision log': 'Nhật ký chỉnh sửa', 'Improved deliverable': 'Sản phẩm sau cải tiến',
  'Handover pack': 'Bộ tài liệu bàn giao', 'Progress report': 'Báo cáo tiến độ',
  'Final presentation': 'Bài trình bày cuối kỳ', 'Portfolio-ready evidence': 'Minh chứng cho hồ sơ năng lực'
}

export function InternshipRoadmapPage() {
  const { state, language, t } = useApp()
  const completeWeeks = Math.floor((state.student.progress / 100) * 12)
  const approved = state.tasks.filter(task => task.status === 'Approved').length
  const ratedTasks = state.tasks.filter(task => task.status === 'Approved' && task.rubricScores)
  const rubricAverages = Object.fromEntries(rubric.map(item => [item.en, ratedTasks.length ? Math.round(ratedTasks.reduce((sum, task) => sum + Number(task.rubricScores?.[({ 'Product quality':'productQuality','Consistency & ownership':'diligence','Creativity':'creativity','Professional skills':'professional','Growth potential':'growth' }[item.en])] || 0), 0) / ratedTasks.length) : 0]))
  const baseRubricAverage = Math.round(rubric.reduce((sum, item) => sum + rubricAverages[item.en] * item.weight, 0) / 100)
  const bonusAverage = ratedTasks.length ? Math.round(ratedTasks.reduce((sum, task) => sum + (task.creativityBonus ? 5 : 0), 0) / ratedTasks.length) : 0
  const totalRubricAverage = Math.min(100, baseRubricAverage + bonusAverage)
  return <div className="experience-page roadmap-page">
    <PageTitle eyebrow={t('3-MONTH INTERNSHIP', 'THỰC TẬP 3 THÁNG')} title={t('A 12-week path from onboarding to handover.', 'Lộ trình 12 tuần từ hội nhập đến bàn giao.')} description={t('Every phase ends with work you can explain, improve, and add to your career portfolio.', 'Mỗi giai đoạn tạo ra sản phẩm bạn có thể trình bày, cải tiến và đưa vào hồ sơ nghề nghiệp.')} action={<Badge tone="in-progress">{t('12 WEEKS', '12 TUẦN')}</Badge>} />
    <div className="roadmap-summary panel"><div className="roadmap-summary-main"><span className="experience-icon blue"><Compass size={19}/></span><div><small>{t('YOUR CURRENT MILESTONE', 'CỘT MỐC HIỆN TẠI')}</small><b>{completeWeeks >= 12 ? t('All 12 weeks completed','Đã hoàn thành 12 tuần') : t(`Week ${completeWeeks + 1} of 12`, `Tuần ${completeWeeks + 1} / 12`)}</b><span>{t('Three phases · weekly feedback · portfolio-ready handovers', 'Ba giai đoạn · phản hồi hằng tuần · sản phẩm sẵn sàng đưa vào hồ sơ')}</span></div></div><div className="roadmap-summary-stat"><b>{state.student.progress}%</b><small>{t('overall progress', 'tiến độ tổng thể')}</small><Progress value={state.student.progress}/></div><div className="roadmap-summary-stat"><b>{approved}<small> / {state.tasks.length}</small></b><small>{t('approved deliverables', 'sản phẩm đã duyệt')}</small></div></div>
    <div className="roadmap-phases">{[
      { range: '01–04', title: t('Discover & validate', 'Khám phá & xác thực'), text: t('Learn the company, customer, and market before recommending where to focus.', 'Tìm hiểu doanh nghiệp, khách hàng và thị trường trước khi đề xuất hướng ưu tiên.'), icon: Compass },
      { range: '05–08', title: t('Collaborate & build', 'Phối hợp & xây dựng'), text: t('Work across departments, communicate professionally, and shape a practical pilot.', 'Phối hợp liên phòng ban, giao tiếp chuyên nghiệp và thiết kế thử nghiệm khả thi.'), icon: Users },
      { range: '09–12', title: t('Improve & hand over', 'Cải tiến & bàn giao'), text: t('Use feedback, present your recommendation, and document evidence of your growth.', 'Vận dụng góp ý, trình bày đề xuất và lưu lại minh chứng tiến bộ.'), icon: Rocket }
    ].map(({ range, title, text, icon: Icon }) => <article className="roadmap-phase panel" key={range}><span className="phase-number">{range}</span><span className="phase-icon"><Icon size={18}/></span><h3>{title}</h3><p>{text}</p></article>)}</div>
    <section className="panel roadmap-weeks"><SectionHeading title={t('Your 12-week work plan', 'Kế hoạch công việc 12 tuần')} sub={t('Each week has a clear goal, working habits, and a tangible handover.', 'Mỗi tuần có mục tiêu, cách phối hợp và sản phẩm bàn giao rõ ràng.')} />
      <div className="roadmap-week-list">{roadmap.map((item, index) => {
        const isDone = index < completeWeeks
        const isCurrent = index === completeWeeks
        const title = language === 'vi' ? item.vi : item.en
        return <article className={`roadmap-week ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`} key={item.week}>
          <div className="roadmap-week-marker">{isDone ? <Check size={15}/> : String(item.week).padStart(2, '0')}</div>
          <div className="roadmap-week-content"><div className="roadmap-week-heading"><div><small>{t(`WEEK ${String(item.week).padStart(2, '0')}`, `TUẦN ${String(item.week).padStart(2, '0')}`)}</small><h3>{title}</h3></div><Badge tone={isDone ? 'approved' : isCurrent ? 'in-progress' : 'not-started'}>{isDone ? t('Completed', 'Hoàn thành') : isCurrent ? t('In progress', 'Đang thực hiện') : t('Upcoming', 'Sắp tới')}</Badge></div>
            <div className="roadmap-week-columns"><div><b>{t('Work habits', 'Cách làm việc')}</b>{item.work.map(text => <span key={text}><CheckCircle2 size={13}/>{language === 'vi' ? roadmapTextVi[text] || text : text}</span>)}</div><div><b>{t('Expected handover', 'Sản phẩm bàn giao')}</b>{item.outputs.map(text => <span key={text}><FileText size={13}/>{language === 'vi' ? roadmapTextVi[text] || text : text}</span>)}</div></div>
            <Link to={`/app/tasks/${item.task}`} className="roadmap-task-link">{t('Open related task', 'Mở nhiệm vụ liên quan')} <ArrowUpRight size={13}/></Link>
          </div>
        </article>
      })}</div>
    </section>
    <section className="panel rubric-panel"><SectionHeading title={t('How your internship is evaluated', 'Cách đánh giá kết quả thực tập')} sub={t('Clear criteria make progress fair and feedback useful. A mentor confirms the final assessment.', 'Tiêu chí rõ ràng giúp đánh giá công bằng và góp ý thiết thực. Mentor xác nhận kết quả cuối cùng.')} />
      <div className="rubric-weight-total"><span>{t('Assessment weighting', 'Tỷ trọng đánh giá')}</span><b>100%</b></div>
      <div className="rubric-current-summary"><div><small>{t('CURRENT MENTOR RUBRIC AVERAGE','ĐIỂM RUBRIC TRUNG BÌNH')}</small><b>{ratedTasks.length ? `${totalRubricAverage}/100` : '—'}</b><span>{ratedTasks.length ? t(`${ratedTasks.length} approved milestones included`, `Tính từ ${ratedTasks.length} cột mốc đã duyệt`) : t('Scores appear after a mentor review', 'Điểm sẽ hiện sau khi mentor đánh giá')}</span></div><div className="rubric-current-weight"><span>{t('Weighted total','Tổng theo tỷ trọng')}</span><b>Σ ({t('criterion score','điểm tiêu chí')} × {t('weight','tỷ trọng')}) ÷ 100 + {t('bonus','điểm cộng')}</b></div></div>
      <div className="rubric-list">{rubric.map((item, index) => <article className="rubric-row" key={item.en}><span className={`rubric-index rubric-${index}`}>0{index + 1}</span><div><h3>{language === 'vi' ? item.vi : item.en}</h3><p>{language === 'vi' ? item.evidenceVi : item.evidenceEn}</p></div><div className="rubric-weight"><b>{item.weight}%</b><Progress value={item.weight * 2.5} height={5}/><small>{ratedTasks.length ? `${rubricAverages[item.en]}/100` : t('Not rated', 'Chưa chấm')}</small></div></article>)}</div>
      <div className="rubric-note"><ShieldCheck size={17}/><span>{t('AI Mentor can suggest next steps and summarize progress. Final scores and approvals are confirmed by a human mentor.', 'AI Mentor có thể gợi ý bước tiếp theo và tổng hợp tiến độ. Điểm số và phê duyệt cuối cùng do mentor xác nhận.')}</span></div>
    </section>
  </div>
}

const teamRoles = [
  { key: 'Marketing', vi: 'Marketing', en: 'Marketing', icon: Lightbulb, tasks: ['Customer research', 'Positioning and campaign brief'] },
  { key: 'Sales', vi: 'Kinh doanh', en: 'Sales', icon: BriefcaseBusiness, tasks: ['Partner pipeline', 'Pitch and customer discovery'] },
  { key: 'Product & IT', vi: 'Sản phẩm & Công nghệ', en: 'Product & IT', icon: WandSparkles, tasks: ['Product concept', 'Prototype and feature plan'] },
  { key: 'People & Operations', vi: 'Nhân sự & Vận hành', en: 'People & Operations', icon: Users, tasks: ['Team ways of working', 'Launch and delivery plan'] }
]

export function TeamUpPage() {
  const { state, language, t, updateExperiences } = useApp()
  const experience = state.experiences || {}
  const [name, setName] = React.useState(experience.teamName || 'GreenBite Launch Crew')
  const [role, setRole] = React.useState(experience.teamRole || 'Marketing')
  const [started, setStarted] = React.useState(!!experience.missionStarted)
  const currentRole = teamRoles.find(item => item.key === role) || teamRoles[0]
  const roleRoster = {
    Marketing: { name: 'Trần Thu Hà', vi: 'Marketing · Insight khách hàng', en: 'Marketing · Customer insight', initials: 'TH' },
    Sales: { name: 'Phan Minh Đức', vi: 'Kinh doanh · Tìm kiếm đối tác', en: 'Sales · Partner discovery', initials: 'PD' },
    'Product & IT': { name: 'Lê Anh Tuấn', vi: 'Sản phẩm & Công nghệ · Prototype', en: 'Product & IT · Prototype', initials: 'LT' },
    'People & Operations': { name: 'Lê Thảo My', vi: 'Nhân sự & Vận hành · Điều phối', en: 'People & Operations · Team coordination', initials: 'MY' }
  }
  const members = [
    { name: 'Mai Thanh Tùng', role: t('AI CEO · Mission owner', 'CEO AI · Chủ nhiệm bài toán'), initials: 'AI' },
    { name: 'You', role: language === 'vi' ? currentRole.vi : currentRole.en, initials: 'MA', you: true },
    ...teamRoles.filter(item => item.key !== role).map(item => {
      const person = roleRoster[item.key]
      return { ...person, role: language === 'vi' ? person.vi : person.en }
    })
  ]
  function saveTeam() {
    updateExperiences({ teamJoined: true, teamName: name.trim() || 'GreenBite Launch Crew', teamRole: role })
  }
  function kickoff() {
    updateExperiences({ teamJoined: true, teamName: name.trim() || 'GreenBite Launch Crew', teamRole: role, missionStarted: true })
    setStarted(true)
  }
  return <div className="experience-page teamup-page">
    <PageTitle eyebrow={t('TEAM UP · CROSS-FUNCTIONAL SIMULATION', 'TEAM UP · MÔ PHỎNG LIÊN PHÒNG BAN')} title={t('Build something together.', 'Cùng nhau tạo nên một sản phẩm.')} description={t('Join a small company team, take a real department role, and work toward one shared launch.', 'Tham gia nhóm doanh nghiệp nhỏ, đảm nhận vai trò phòng ban và cùng hướng đến một lần ra mắt sản phẩm.')} action={<Badge tone="ai-demo"><Bot size={12}/>{t('AI CEO · SIMULATION', 'CEO AI · MÔ PHỎNG')}</Badge>} />
    <div className="teamup-hero"><div><span className="teamup-overline"><Sparkles size={14}/>{t('THE CEO HAS A CHALLENGE', 'CEO ĐANG CÓ MỘT BÀI TOÁN')}</span><h2>{t('Make healthy snacks easier to choose.', 'Giúp người trẻ chọn món ăn vặt lành mạnh dễ dàng hơn.')}</h2><p>{t('GreenBite wants to test a new snack bundle for university students in Ho Chi Minh City. Your team has four weeks to understand the customer, shape a product idea, and present a launch plan.', 'GreenBite muốn thử nghiệm hộp snack mới dành cho sinh viên tại TP. Hồ Chí Minh. Nhóm có bốn tuần để tìm hiểu khách hàng, xây dựng ý tưởng sản phẩm và trình bày kế hoạch ra mắt.')}</p><div className="teamup-brief-pills"><span><Clock3 size={14}/>{t('4-week sprint', 'Sprint 4 tuần')}</span><span><Users size={14}/>5 {t('team roles', 'vai trò trong nhóm')}</span><span><Target size={14}/>{t('Launch plan + prototype', 'Kế hoạch ra mắt + prototype')}</span></div></div><div className="teamup-brief-stamp"><span><Rocket size={22}/></span><small>{t('TEAM MISSION', 'SỨ MỆNH NHÓM')}</small><b>GB · 04</b></div></div>
    <div className="teamup-layout"><section className="panel team-setup"><SectionHeading title={t('Set up your team', 'Thiết lập nhóm của bạn')} sub={t('Choose a role and give your team a name.', 'Chọn vai trò và đặt tên cho nhóm.')} />
      <label className="experience-field">{t('Team name', 'Tên nhóm')}<input value={name} onChange={event => setName(event.target.value)} maxLength={36}/></label>
      <div className="role-choice-label">{t('Choose your department', 'Chọn phòng ban của bạn')}</div>
      <div className="team-role-grid">{teamRoles.map(({ key, vi, en, icon: Icon }) => <button className={`team-role-choice ${role === key ? 'selected' : ''}`} key={key} onClick={() => setRole(key)}><span><Icon size={17}/></span><b>{language === 'vi' ? vi : en}</b>{role === key && <CheckCircle2 size={15}/>}</button>)}</div>
      <button className="button primary team-create-button" onClick={saveTeam}>{experience.teamJoined ? t('Save team setup', 'Lưu thiết lập nhóm') : t('Create / join this team', 'Tạo / tham gia nhóm này')} <ArrowRight size={15}/></button>
      {experience.teamJoined && <p className="saved-note"><CheckCircle2 size={14}/>{t('You are on this team. Your role is saved in this workspace.', 'Bạn đã tham gia nhóm. Vai trò được lưu trong workspace này.')}</p>}
    </section>
    <section className="panel team-roster"><SectionHeading title={t('Meet the team', 'Làm quen với nhóm')} sub={t('A five-person, cross-functional launch crew.', 'Nhóm ra mắt gồm năm người, phối hợp liên phòng ban.')} />{members.map(person => <div className={`team-roster-row ${person.you ? 'you' : ''}`} key={person.initials}><span className={`roster-avatar ${person.you ? 'avatar-blue' : person.initials === 'AI' ? 'avatar-dark' : ''}`}>{person.initials}</span><div><b>{person.you ? t('You · Minh Anh', 'Bạn · Minh Anh') : person.name}</b><small>{person.role}</small></div>{person.you && <Badge tone="in-progress">{t('YOUR ROLE', 'VAI TRÒ CỦA BẠN')}</Badge>}</div>)}<div className="team-roster-foot"><Bot size={15}/>{t('The AI CEO frames the brief and asks for decisions. It does not approve or grade your work.', 'CEO AI đưa ra đề bài và yêu cầu nhóm ra quyết định. AI không duyệt hoặc chấm điểm bài làm.')}</div></section></div>
    <section className="team-mission-panel"><div className="team-mission-copy"><span className="experience-icon violet"><MessageSquareText size={18}/></span><div><small>{t('YOUR DEPARTMENT DELIVERABLES', 'ĐẦU RA CỦA PHÒNG BAN')}</small><h3>{language === 'vi' ? currentRole.vi : currentRole.en}</h3><ul>{currentRole.tasks.map(task => <li key={task}><Check size={14}/>{language === 'vi' ? ({'Customer research':'Nghiên cứu khách hàng','Positioning and campaign brief':'Định vị và brief chiến dịch','Partner pipeline':'Danh sách đối tác tiềm năng','Pitch and customer discovery':'Pitch và khám phá nhu cầu khách hàng','Product concept':'Ý tưởng sản phẩm','Prototype and feature plan':'Prototype và kế hoạch tính năng','Team ways of working':'Quy ước làm việc nhóm','Launch and delivery plan':'Kế hoạch ra mắt và bàn giao'}[task] || task) : task}</li>)}</ul></div></div><button className="button primary" onClick={kickoff} disabled={!experience.teamJoined && !name.trim()}>{started ? t('Mission started', 'Đã bắt đầu nhiệm vụ') : t('Start team mission', 'Bắt đầu nhiệm vụ nhóm')} <ArrowRight size={15}/></button></section>
    {started && <section className="panel team-ceo-message"><span className="team-ceo-avatar"><Bot size={19}/></span><div><small>{t('MESSAGE FROM MAI · CEO AI', 'TIN NHẮN TỪ MAI · CEO AI')}</small><h3>{t('What will make students choose your bundle over their usual snack?', 'Điều gì khiến sinh viên chọn hộp snack của nhóm thay cho món ăn quen thuộc?')}</h3><p>{t('Bring one customer insight, one product decision, and one risk to our first check-in. Show your evidence and make your next step clear.', 'Hãy mang đến một insight khách hàng, một quyết định sản phẩm và một rủi ro cho buổi check-in đầu tiên. Trình bày minh chứng và nêu rõ bước tiếp theo.')}</p><Link to="/app/enterprise">{t('Open company channels', 'Mở kênh trao đổi doanh nghiệp')} <ArrowUpRight size={13}/></Link></div></section>}
  </div>
}

const interviewQuestions = {
  en: [
    'Tell me about a time you had to make progress without having all the information.',
    'How would you decide whether a new distributor is a good fit for GreenBite?',
    'Describe a piece of feedback that changed the way you approached your work.'
  ],
  vi: [
    'Hãy kể về một lần bạn cần tiếp tục công việc dù chưa có đủ thông tin.',
    'Bạn sẽ đánh giá một nhà phân phối mới có phù hợp với GreenBite hay không như thế nào?',
    'Hãy kể về một góp ý đã làm thay đổi cách bạn tiếp cận công việc.'
  ]
}

export function InterviewPracticePage() {
  const { state, language, t, updateExperiences } = useApp()
  const [role, setRole] = React.useState('Business Development Intern')
  const [questionIndex, setQuestionIndex] = React.useState(0)
  const [answer, setAnswer] = React.useState('')
  const [feedback, setFeedback] = React.useState(null)
  const questions = interviewQuestions[language]
  const roleQuestion = language === 'vi'
    ? ({ 'Marketing Intern':'Bạn sẽ tìm hiểu thông điệp nào phù hợp với sinh viên trước khi triển khai chiến dịch ra sao?', 'Product Manager Intern':'Bạn sẽ ưu tiên yêu cầu tính năng như thế nào khi thời gian phát triển có hạn?', 'Data Analyst Intern':'Bạn sẽ giải thích một kết quả còn chưa chắc chắn cho đồng đội đang cần ra quyết định như thế nào?', 'Sales Intern':'Bạn sẽ chuẩn bị cho buổi trao đổi đầu tiên với khách hàng tiềm năng ra sao?' }[role] || questions[1])
    : ({ 'Marketing Intern':'How would you learn which message resonates with students before launching a campaign?', 'Product Manager Intern':'How would you prioritize feature requests when development time is limited?', 'Data Analyst Intern':'How would you explain an uncertain finding to a teammate making a decision?', 'Sales Intern':'How would you prepare for a first conversation with a potential customer?' }[role] || questions[1])
  const question = questionIndex === 1 ? roleQuestion : questions[questionIndex]
  function reviewAnswer(event) {
    event.preventDefault()
    if (answer.trim().length < 20) return
    const words = answer.trim().split(/\s+/).length
    const evidence = language === 'vi' ? /ví dụ|dữ liệu|khách hàng|kết quả|nhóm|tôi đã/i.test(answer) : /example|data|customer|result|team|I did/i.test(answer)
    const score = Math.min(96, Math.max(52, 48 + Math.min(30, Math.round(words / 4)) + (evidence ? 18 : 0)))
    const tips = language === 'vi'
      ? [words < 45 ? 'Thêm bối cảnh và nêu rõ phần việc do bạn trực tiếp đảm nhận.' : 'Câu trả lời có cấu trúc tốt; hãy nêu rõ kết quả đo được.', evidence ? 'Bạn đã đưa ra minh chứng cụ thể. Giải thích thêm vì sao bạn chọn cách làm này.' : 'Bổ sung một ví dụ, dữ liệu hoặc kết quả để tăng sức thuyết phục.', 'Kết thúc bằng điều bạn học được và cách áp dụng vào vị trí đang ứng tuyển.']
      : [words < 45 ? 'Add context and clarify what you personally owned.' : 'Your answer has a useful structure; make the result measurable.', evidence ? 'You included evidence. Explain why you chose that approach.' : 'Add an example, data point, or outcome to make your answer more convincing.', 'Close with what you learned and how it applies to this role.']
    const result = { question, role, score, feedback: tips, date: new Date().toISOString() }
    updateExperiences({ interviewHistory: [result, ...(state.experiences?.interviewHistory || [])].slice(0, 10) })
    setFeedback(result)
    setAnswer('')
  }
  function nextQuestion() {
    setQuestionIndex(index => (index + 1) % questions.length)
    setFeedback(null)
  }
  return <div className="experience-page interview-page">
    <PageTitle eyebrow={t('AI INTERVIEW PRACTICE · PRIVATE REHEARSAL', 'PHỎNG VẤN AI · LUYỆN TẬP CÁ NHÂN')} title={t('Practice your story before the real interview.', 'Luyện cách kể câu chuyện của bạn trước buổi phỏng vấn thật.')} description={t('Choose a role, answer at your own pace, and get a practical structure to improve.', 'Chọn vị trí, trả lời theo nhịp độ của bạn và nhận gợi ý cấu trúc để cải thiện.')} action={<Badge tone="ai-demo"><Mic2 size={12}/>{t('PRACTICE MODE', 'CHẾ ĐỘ LUYỆN TẬP')}</Badge>} />
    <div className="interview-layout"><section className="panel interview-card"><div className="interview-card-head"><div><small>{t(`QUESTION ${questionIndex + 1} OF ${questions.length}`, `CÂU HỎI ${questionIndex + 1} / ${questions.length}`)}</small><div className="interview-progress-dots">{questions.map((_, i) => <span key={i} className={i <= questionIndex ? 'active' : ''}/>)}</div></div><span className="interview-avatar"><Bot size={18}/></span></div><label className="experience-field">{t('Position you are practicing for', 'Vị trí bạn muốn luyện tập')}<select value={role} onChange={event => setRole(event.target.value)}><option>Business Development Intern</option><option>Marketing Intern</option><option>Product Manager Intern</option><option>Data Analyst Intern</option></select></label><div className="interview-question"><small>{t('INTERVIEWER ASKS', 'NHÀ TUYỂN DỤNG HỎI')}</small><h2>{question}</h2><p>{t('Take a moment to think. A strong answer gives context, explains your action, and shares the result.', 'Bạn có thể dành chút thời gian suy nghĩ. Câu trả lời tốt có bối cảnh, hành động và kết quả.')}</p></div>
      <form className="interview-answer-form" onSubmit={reviewAnswer}><label htmlFor="interview-answer">{t('Your answer', 'Câu trả lời của bạn')}</label><textarea id="interview-answer" value={answer} onChange={event => setAnswer(event.target.value)} placeholder={t('Write as if you were speaking to an interviewer…', 'Hãy viết như đang trả lời trực tiếp với nhà tuyển dụng…')} rows={6}/><div className="interview-form-footer"><small>{answer.trim().split(/\s+/).filter(Boolean).length} {t('words · Your answer stays in this browser.', 'từ · Câu trả lời chỉ lưu trong trình duyệt này.')}</small><button className="button primary" disabled={answer.trim().length < 20}>{t('Get practice feedback', 'Nhận góp ý luyện tập')} <Send size={14}/></button></div></form>
      {feedback && <div className="interview-feedback"><div className="interview-score"><span>{feedback.score}</span><small>/100<br/>{t('practice score', 'điểm luyện tập')}</small></div><div><small>{t('SIMULATED AI FEEDBACK', 'PHẢN HỒI AI MÔ PHỎNG')}</small><h3>{t('A few ways to make this answer stronger', 'Một vài cách giúp câu trả lời thuyết phục hơn')}</h3><ul>{feedback.feedback.map(tip => <li key={tip}><CheckCircle2 size={14}/>{tip}</li>)}</ul><button className="button outline small" onClick={nextQuestion}>{t('Try another question', 'Thử câu hỏi khác')} <ArrowRight size={13}/></button></div></div>}
    </section><aside className="interview-aside"><article className="interview-method panel"><span className="experience-icon blue"><Sparkles size={18}/></span><h3>{t('A simple answer structure', 'Cấu trúc trả lời gợi ý')}</h3><div className="answer-framework"><span><b>S</b><strong>{t('Situation', 'Tình huống')}</strong><small>{t('Set the context', 'Nêu bối cảnh')}</small></span><span><b>A</b><strong>{t('Action', 'Hành động')}</strong><small>{t('Explain your role', 'Giải thích vai trò')}</small></span><span><b>R</b><strong>{t('Result', 'Kết quả')}</strong><small>{t('Share what changed', 'Nêu kết quả đạt được')}</small></span></div></article><article className="interview-trust"><ShieldCheck size={18}/><div><b>{t('Practice safely', 'Luyện tập riêng tư')}</b><p>{t('This prototype gives local, simulated feedback. It does not record audio/video or connect to a live AI service.', 'Bản prototype tạo góp ý mô phỏng ngay trên trình duyệt. Không ghi âm, ghi hình hoặc kết nối dịch vụ AI trực tiếp.')}</p></div></article><article className="panel interview-history"><SectionHeading title={t('Recent practice', 'Lượt luyện tập gần đây')} sub={t('Saved in this browser', 'Được lưu trong trình duyệt này')} />{(state.experiences?.interviewHistory || []).slice(0, 3).map((item, i) => <div className="interview-history-row" key={`${item.date}-${i}`}><span><Award size={14}/></span><div><b>{item.role}</b><small>{item.question}</small></div><strong>{item.score}</strong></div>)}{!state.experiences?.interviewHistory?.length && <p className="empty-history">{t('Your practice feedback will appear here.', 'Góp ý sau mỗi lượt luyện tập sẽ hiển thị ở đây.')}</p>}</article></aside></div>
  </div>
}

const challenges = [
  { id: 'campus-green', category: 'SUSTAINABLE BUSINESS', titleEn: 'Make campus snacking more sustainable', titleVi: 'Giải bài toán snack bền vững trong khuôn viên trường', org: 'GreenBite · Startup Challenge', type: 'Solo or team', duration: '2 weeks', deadlineEn: 'Submissions close in 12 days', deadlineVi: 'Đóng nhận bài sau 12 ngày', prizeEn: 'Top ideas receive a mentor review', prizeVi: 'Ý tưởng nổi bật được mentor góp ý' },
  { id: 'ai-for-good', category: 'AI FOR GOOD', titleEn: 'Design a helpful AI study companion', titleVi: 'Thiết kế trợ lý AI học tập hữu ích', org: 'VESILA · Product Sprint', type: 'Team of 3–5', duration: '1 week', deadlineEn: 'Submissions close in 8 days', deadlineVi: 'Đóng nhận bài sau 8 ngày', prizeEn: 'Present your prototype to a review panel', prizeVi: 'Trình bày prototype với hội đồng phản biện' },
  { id: 'local-commerce', category: 'REAL-WORLD BUSINESS', titleEn: 'Help a local shop reach new customers', titleVi: 'Giúp cửa hàng địa phương tiếp cận khách hàng mới', org: 'Community Brief · Open Challenge', type: 'Solo or team', duration: '3 weeks', deadlineEn: 'Submissions close in 21 days', deadlineVi: 'Đóng nhận bài sau 21 ngày', prizeEn: 'Best work becomes a public case study', prizeVi: 'Bài làm tốt có thể trở thành case study' }
]

export function ChallengesPage() {
  const { state, language, t, updateExperiences } = useApp()
  const [mode, setMode] = React.useState('team')
  const joined = state.experiences?.challengeJoined
  return <div className="experience-page challenges-page">
    <PageTitle eyebrow={t('CHALLENGES · HACKATHON · STARTUP', 'THỬ THÁCH · HACKATHON · STARTUP')} title={t('Put your skills to work on open challenges.', 'Vận dụng kỹ năng vào những thử thách mở.')} description={t('Short, team-friendly experiences based on business and community problems.', 'Trải nghiệm ngắn hạn, phù hợp làm nhóm và gắn với bài toán doanh nghiệp, cộng đồng.')} action={<Badge tone="approved"><Rocket size={12}/>{t('OPEN FOR PARTICIPATION', 'ĐANG NHẬN ĐĂNG KÝ')}</Badge>} />
    <div className="challenge-intro"><div><span className="challenge-intro-icon"><Sparkles size={19}/></span><div><b>{t('Choose your way to take part', 'Chọn cách bạn muốn tham gia')}</b><small>{t('Join solo to explore an idea, or bring your Team Up crew to build together.', 'Tham gia cá nhân để thử ý tưởng hoặc rủ nhóm Team Up cùng phát triển sản phẩm.')}</small></div></div><div className="challenge-mode"><button className={mode === 'solo' ? 'selected' : ''} onClick={() => setMode('solo')}>{t('Solo', 'Cá nhân')}</button><button className={mode === 'team' ? 'selected' : ''} onClick={() => setMode('team')}>{t('With my team', 'Cùng nhóm')}</button></div></div>
    {joined && <div className="challenge-joined"><CheckCircle2 size={17}/><span><b>{t('You are registered.', 'Bạn đã đăng ký tham gia.')}</b> {t('Open Team Up to continue your work.', 'Mở Team Up để tiếp tục làm việc.')}</span><Link to="/app/team-up">{t('Go to Team Up', 'Mở Team Up')} <ArrowRight size={13}/></Link></div>}
    <div className="challenge-grid">{challenges.map((item, index) => { const registered = joined === item.id; return <article className={`challenge-card panel challenge-${index}`} key={item.id}><div className="challenge-card-top"><span className="challenge-category">{t(item.category, ({'SUSTAINABLE BUSINESS':'Kinh doanh bền vững','AI FOR GOOD':'AI vì cộng đồng','REAL-WORLD BUSINESS':'Bài toán doanh nghiệp thực tế'}[item.category]))}</span><span className="challenge-open-dot">{t('OPEN', 'ĐANG MỞ')}</span></div><div className="challenge-art"><span>{index === 0 ? '✳' : index === 1 ? '✦' : '↗'}</span><div><i/><i/><i/></div></div><div className="challenge-card-body"><small>{item.org}</small><h2>{language === 'vi' ? item.titleVi : item.titleEn}</h2><div className="challenge-meta"><span><Users size={13}/>{language === 'vi' ? (item.type === 'Solo or team' ? mode === 'solo' ? 'Cá nhân' : 'Cá nhân hoặc nhóm' : 'Nhóm 3–5 người') : (item.type === 'Solo or team' ? mode === 'solo' ? 'Solo' : 'Solo or team' : 'Team of 3–5')}</span><span><Clock3 size={13}/>{item.duration}</span></div><div className="challenge-reward"><Award size={15}/>{language === 'vi' ? item.prizeVi : item.prizeEn}</div><div className="challenge-card-footer"><span><CalendarDays size={14}/>{language === 'vi' ? item.deadlineVi : item.deadlineEn}</span><button className={registered ? 'registered' : ''} onClick={() => updateExperiences({ challengeJoined: registered ? '' : item.id, challengeMode: mode })}>{registered ? <><Check size={14}/>{t('Registered', 'Đã đăng ký')}</> : <>{t('Join challenge', 'Tham gia thử thách')}<ArrowRight size={14}/></>}</button></div></div></article> })}</div>
    <div className="challenge-guidance"><ShieldCheck size={16}/><span>{t('Challenge briefs are simulations for learning. Any external submission or public release should be reviewed by a mentor first.', 'Đề bài thử thách được mô phỏng nhằm phục vụ học tập. Hãy nhờ mentor duyệt trước khi gửi ra ngoài hoặc công bố công khai.')}</span></div>
  </div>
}
