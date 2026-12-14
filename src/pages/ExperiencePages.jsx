import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Award, Bot, BriefcaseBusiness, CalendarDays, Check, CheckCircle2, Clock3, Compass, FileText, Lightbulb, MessageSquareText, Mic2, Rocket, Send, ShieldCheck, Sparkles, Target, Users, WandSparkles } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { getTeamCEOReply } from '../services/aiMockService.js'
import { requestMentorReply } from '../services/mentorApiService.js'
import { getMentorTrack } from '../data/mentorProfiles.js'
import { Badge, PageTitle, Progress, SectionHeading } from '../components/ui.jsx'

const roadmap = [
  { week: 1, en: 'Join the company', vi: 'Gia nhập doanh nghiệp', work: ['Onboarding & team agreements', 'Product and value proposition review'], outputs: ['Personal learning goals', 'Company and product brief'], task: 'BD-201' },
  { week: 2, en: 'Research customers and the market', vi: 'Nghiên cứu khách hàng và thị trường', work: ['Define the business question', 'Collect and cite market evidence'], outputs: ['Customer insight map', 'Market opportunity brief'], task: 'BD-203' },
  { week: 3, en: 'Qualify partners and collaborate', vi: 'Đánh giá đối tác và phối hợp nhóm', work: ['Set partner qualification criteria', 'Write a professional outreach and share progress'], outputs: ['10 qualified B2B prospects', 'Email draft and action tracker'], task: 'BD-204' },
  { week: 4, en: 'Present the proposal and hand over', vi: 'Trình bày đề xuất và bàn giao', work: ['Connect evidence to a recommendation', 'Apply feedback and prepare a clear handover'], outputs: ['Business proposal', 'Final presentation and portfolio evidence'], task: 'BD-207' }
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
  const programDuration = Number(state.customization?.duration) || 4
  const completeWeeks = Math.floor((state.student.progress / 100) * programDuration)
  const approved = state.tasks.filter(task => task.status === 'Approved').length
  const ratedTasks = state.tasks.filter(task => task.status === 'Approved' && task.rubricScores)
  const rubricAverages = Object.fromEntries(rubric.map(item => [item.en, ratedTasks.length ? Math.round(ratedTasks.reduce((sum, task) => sum + Number(task.rubricScores?.[({ 'Product quality':'productQuality','Consistency & ownership':'diligence','Creativity':'creativity','Professional skills':'professional','Growth potential':'growth' }[item.en])] || 0), 0) / ratedTasks.length) : 0]))
  const baseRubricAverage = Math.round(rubric.reduce((sum, item) => sum + rubricAverages[item.en] * item.weight, 0) / 100)
  const bonusAverage = ratedTasks.length ? Math.round(ratedTasks.reduce((sum, task) => sum + (task.creativityBonus ? 5 : 0), 0) / ratedTasks.length) : 0
  const totalRubricAverage = Math.min(100, baseRubricAverage + bonusAverage)
  return <div className="experience-page roadmap-page">
    <PageTitle eyebrow={t('4-WEEK INTERNSHIP', 'THỰC TẬP 4 TUẦN')} title={t('A four-week path from onboarding to handover.', 'Lộ trình 4 tuần từ hội nhập đến bàn giao.')} description={t('Every phase ends with work you can explain, improve, and add to your career portfolio.', 'Mỗi giai đoạn tạo ra sản phẩm bạn có thể trình bày, cải tiến và đưa vào hồ sơ nghề nghiệp.')} action={<Badge tone="in-progress">{t('4 WEEKS', '4 TUẦN')}</Badge>} />
    <div className="roadmap-summary panel"><div className="roadmap-summary-main"><span className="experience-icon blue"><Compass size={19}/></span><div><small>{t('YOUR CURRENT MILESTONE', 'CỘT MỐC HIỆN TẠI')}</small><b>{completeWeeks >= programDuration ? t('All 4 weeks completed','Đã hoàn thành 4 tuần') : t(`Week ${completeWeeks + 1} of 4`, `Tuần ${completeWeeks + 1} / 4`)}</b><span>{t('Four focused weeks · regular feedback · portfolio-ready handovers', 'Bốn tuần tập trung · góp ý thường xuyên · sản phẩm sẵn sàng đưa vào hồ sơ')}</span></div></div><div className="roadmap-summary-stat"><b>{state.student.progress}%</b><small>{t('overall progress', 'tiến độ tổng thể')}</small><Progress value={state.student.progress}/></div><div className="roadmap-summary-stat"><b>{approved}<small> / {state.tasks.length}</small></b><small>{t('approved deliverables', 'sản phẩm đã duyệt')}</small></div></div>
    <div className="roadmap-phases">{[
      { range: '01', title: t('Join & understand', 'Gia nhập & tìm hiểu'), text: t('Learn the company, product, team, and your role.', 'Tìm hiểu doanh nghiệp, sản phẩm, nhóm và vị trí của bạn.'), icon: Compass },
      { range: '02', title: t('Research & validate', 'Nghiên cứu & xác thực'), text: t('Gather evidence about customers, needs, and the market.', 'Thu thập minh chứng về khách hàng, nhu cầu và thị trường.'), icon: Target },
      { range: '03', title: t('Collaborate & qualify', 'Phối hợp & đánh giá'), text: t('Work with teammates and qualify practical opportunities.', 'Phối hợp với nhóm và đánh giá cơ hội khả thi.'), icon: Users },
      { range: '04', title: t('Present & hand over', 'Trình bày & bàn giao'), text: t('Present your recommendation and organize evidence of your work.', 'Trình bày đề xuất và sắp xếp minh chứng công việc.'), icon: Rocket }
    ].map(({ range, title, text, icon: Icon }) => <article className="roadmap-phase panel" key={range}><span className="phase-number">{range}</span><span className="phase-icon"><Icon size={18}/></span><h3>{title}</h3><p>{text}</p></article>)}</div>
    <section className="panel roadmap-weeks"><SectionHeading title={t('Your 4-week work plan', 'Kế hoạch công việc 4 tuần')} sub={t('Each week has a clear goal, working habits, and a tangible handover.', 'Mỗi tuần có mục tiêu, cách phối hợp và sản phẩm bàn giao rõ ràng.')} />
      <div className="roadmap-week-list">{roadmap.slice(0,programDuration).map((item, index) => {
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

const teamMissionStages = [
  { en: 'Discover student needs', vi: 'Tìm hiểu nhu cầu sinh viên', askEn: 'What evidence shows that students want a healthier snack bundle?', askVi: 'Minh chứng nào cho thấy sinh viên muốn một hộp snack lành mạnh hơn?', outputEn: 'Customer insight and source notes', outputVi: 'Insight khách hàng và ghi chú nguồn' },
  { en: 'Validate the product idea', vi: 'Kiểm chứng ý tưởng sản phẩm', askEn: 'What is the smallest product test that could prove your idea is useful?', askVi: 'Thử nghiệm sản phẩm nhỏ nhất nào có thể kiểm chứng ý tưởng này hữu ích?', outputEn: 'Test plan, assumption, and success measure', outputVi: 'Kế hoạch thử nghiệm, giả định và chỉ số thành công' },
  { en: 'Shape the launch plan', vi: 'Xây dựng kế hoạch ra mắt', askEn: 'Which audience, channel, and message will you test first, and why?', askVi: 'Nhóm khách hàng, kênh và thông điệp nào sẽ được thử trước, vì sao?', outputEn: 'Positioning, channel, and launch experiment', outputVi: 'Định vị, kênh tiếp cận và thử nghiệm ra mắt' },
  { en: 'Present and hand over', vi: 'Trình bày và bàn giao', askEn: 'What decision do you recommend, what could go wrong, and who owns the next step?', askVi: 'Nhóm đề xuất quyết định gì, rủi ro nào cần lưu ý và ai phụ trách bước tiếp theo?', outputEn: 'Launch recommendation and handover', outputVi: 'Đề xuất ra mắt và nội dung bàn giao' }
]

export function TeamUpPage() {
  const { state, language, t, updateExperiences, setToast } = useApp()
  const experience = state.experiences || {}
  const [name, setName] = React.useState(experience.teamName || 'GreenBite Launch Crew')
  const [role, setRole] = React.useState(experience.teamRole || 'Marketing')
  const [started, setStarted] = React.useState(!!experience.missionStarted)
  const [missionUpdate, setMissionUpdate] = React.useState('')
  const missionStage = Math.min(experience.missionStage || 0, teamMissionStages.length)
  const activeMissionStage = teamMissionStages[missionStage]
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
    updateExperiences({ teamJoined: true, teamName: name.trim() || 'GreenBite Launch Crew', teamRole: role, missionStarted: true, missionStage: experience.missionStage || 0 })
    setStarted(true)
  }
  function submitMissionUpdate(event) {
    event.preventDefault()
    if (!missionUpdate.trim() || !activeMissionStage) return
    const reply = getTeamCEOReply(missionUpdate, language, { stage: language === 'vi' ? activeMissionStage.vi : activeMissionStage.en })
    const updates = [...(experience.missionUpdates || []), { stage: missionStage, title: language === 'vi' ? activeMissionStage.vi : activeMissionStage.en, update: missionUpdate.trim(), reply, time: new Date().toISOString() }]
    updateExperiences({ missionUpdates: updates, missionStage: Math.min(missionStage + 1, teamMissionStages.length) })
    setMissionUpdate('')
    setToast(t('Team update sent to the AI CEO', 'Đã gửi cập nhật cho CEO AI'))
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
    {started && <section className="team-mission-workspace panel"><div className="team-mission-workspace-head"><div><small>{t('AI CEO · PRODUCT LAUNCH SPRINT','CEO AI · SPRINT RA MẮT SẢN PHẨM')}</small><h3>{t('Team mission progress','Tiến độ nhiệm vụ nhóm')}</h3></div><Badge tone={missionStage===teamMissionStages.length?'approved':'in-progress'}>{missionStage}/{teamMissionStages.length} {t('stages','chặng')}</Badge></div><Progress value={missionStage/teamMissionStages.length*100}/><div className="team-mission-stage-list">{teamMissionStages.map((stage,index)=><div className={`team-mission-stage ${index<missionStage?'done':''} ${index===missionStage?'current':''}`} key={stage.en}><span>{index<missionStage?<Check size={14}/>:String(index+1).padStart(2,'0')}</span><div><b>{language==='vi'?stage.vi:stage.en}</b><small>{language==='vi'?stage.outputVi:stage.outputEn}</small></div></div>)}</div>{activeMissionStage?<form className="team-ceo-prompt" onSubmit={submitMissionUpdate}><div className="team-ceo-prompt-head"><span className="team-ceo-avatar"><Bot size={18}/></span><div><small>{t('MESSAGE FROM MAI · CEO AI','TIN NHẮN TỪ MAI · CEO AI')}</small><b>{language==='vi'?activeMissionStage.askVi:activeMissionStage.askEn}</b></div></div><label className="experience-field">{t('Team update','Cập nhật của nhóm')}<textarea value={missionUpdate} onChange={event=>setMissionUpdate(event.target.value)} placeholder={t('Share your evidence, decision, and next owner…','Chia sẻ minh chứng, quyết định và người phụ trách tiếp theo…')} rows={4} required/></label><div className="team-ceo-prompt-footer"><small>{t('The CEO simulation will ask for evidence and a clear owner.','CEO mô phỏng sẽ yêu cầu minh chứng và người phụ trách cụ thể.')}</small><button className="button primary" disabled={missionUpdate.trim().length<20}>{t('Send update & continue','Gửi cập nhật và tiếp tục')} <ArrowRight size={14}/></button></div></form>:<div className="team-mission-complete"><CheckCircle2 size={20}/><div><b>{t('Mission handover complete','Đã hoàn tất bàn giao nhiệm vụ')}</b><p>{t('Your team has documented the customer insight, product test, launch plan, and final recommendation.','Nhóm đã ghi lại insight khách hàng, thử nghiệm sản phẩm, kế hoạch ra mắt và đề xuất cuối cùng.')}</p></div></div>}{(experience.missionUpdates||[]).length>0&&<details className="team-update-history"><summary>{t('Review team check-ins','Xem lại các lần cập nhật')} <span>{experience.missionUpdates.length}</span></summary>{experience.missionUpdates.slice().reverse().map((item,index)=><article key={`${item.time}-${index}`}><small>{item.title}</small><p>{item.update}</p><div><Bot size={13}/>{item.reply}</div></article>)}</details>}<Link to="/app/enterprise">{t('Open company channels','Mở kênh trao đổi doanh nghiệp')} <ArrowUpRight size={13}/></Link></section>}
  </div>
}

const interviewQuestions = {
  en: {
    'Business Development Intern': ['How would you qualify a potential distributor before recommending them?', 'Tell me about a time you moved work forward with incomplete information.', 'How would you respond if a partner asked for terms outside your authority?'],
    'Marketing Intern': ['How would you find a message that resonates with university students?', 'Tell me about a campaign or piece of content you improved using feedback.', 'How would you measure whether a small launch campaign worked?'],
    'Frontend Developer Intern': ['How would you turn a product requirement into a responsive interface?', 'Tell me about a bug you investigated and how you verified the fix.', 'How do you balance accessibility, performance, and delivery time?'],
    'Backend Developer Intern': ['How would you design an API endpoint for a new product feature?', 'Tell me about a technical problem you broke into smaller steps.', 'How would you investigate a slow or unreliable service?'],
    'QA Engineer Intern': ['How would you decide what to test for a new feature?', 'Tell me about a defect you found and how you communicated it.', 'How would you prioritize tests when time is limited?'],
    'Product Manager Intern': ['How would you prioritize feature requests when time is limited?', 'Tell me about a time you turned a user problem into a practical solution.', 'How would you test a product idea before investing in a full build?'],
    'Data Analyst Intern': ['How would you check whether a surprising result is reliable?', 'Tell me about a time you used information to support a decision.', 'How would you explain an uncertain finding to a non-technical teammate?'],
    'Sales Intern': ['How would you prepare for a first conversation with a potential customer?', 'Tell me about a time you handled a concern or objection.', 'How would you decide what follow-up is appropriate after a sales meeting?']
  },
  vi: {
    'Business Development Intern': ['Bạn sẽ đánh giá nhà phân phối tiềm năng như thế nào trước khi đề xuất hợp tác?', 'Hãy kể về một lần bạn thúc đẩy công việc khi chưa có đủ thông tin.', 'Bạn sẽ phản hồi ra sao nếu đối tác đề nghị điều khoản vượt thẩm quyền của bạn?'],
    'Marketing Intern': ['Bạn sẽ tìm hiểu thông điệp nào phù hợp với sinh viên đại học như thế nào?', 'Hãy kể về lần bạn cải thiện chiến dịch hoặc nội dung dựa trên góp ý.', 'Bạn sẽ đo lường hiệu quả của một chiến dịch ra mắt nhỏ ra sao?'],
    'Frontend Developer Intern': ['Bạn sẽ chuyển yêu cầu sản phẩm thành giao diện tương thích nhiều kích thước màn hình như thế nào?', 'Hãy kể về một lỗi bạn đã tìm hiểu và cách bạn xác nhận đã sửa đúng.', 'Bạn cân bằng khả năng tiếp cận, hiệu năng và thời hạn bàn giao ra sao?'],
    'Backend Developer Intern': ['Bạn sẽ thiết kế một API cho tính năng sản phẩm mới như thế nào?', 'Hãy kể về một vấn đề kỹ thuật bạn đã chia thành các bước nhỏ để xử lý.', 'Bạn sẽ tìm nguyên nhân của một dịch vụ chậm hoặc thiếu ổn định ra sao?'],
    'QA Engineer Intern': ['Bạn sẽ xác định những gì cần kiểm thử cho một tính năng mới như thế nào?', 'Hãy kể về một lỗi bạn phát hiện và cách bạn trao đổi với nhóm.', 'Bạn ưu tiên kiểm thử ra sao khi thời gian có hạn?'],
    'Product Manager Intern': ['Bạn sẽ ưu tiên các yêu cầu tính năng như thế nào khi thời gian có hạn?', 'Hãy kể về lần bạn chuyển nhu cầu người dùng thành giải pháp khả thi.', 'Bạn sẽ thử nghiệm ý tưởng sản phẩm trước khi đầu tư phát triển đầy đủ ra sao?'],
    'Data Analyst Intern': ['Bạn sẽ kiểm tra độ tin cậy của một kết quả bất ngờ như thế nào?', 'Hãy kể về lần bạn dùng thông tin để hỗ trợ một quyết định.', 'Bạn sẽ giải thích một kết quả chưa chắc chắn cho đồng đội không chuyên kỹ thuật ra sao?'],
    'Sales Intern': ['Bạn sẽ chuẩn bị gì cho buổi trao đổi đầu tiên với khách hàng tiềm năng?', 'Hãy kể về lần bạn xử lý một băn khoăn hoặc lời từ chối.', 'Sau buổi gặp khách hàng, bạn sẽ chọn bước theo dõi tiếp theo như thế nào?']
  }
}

const interviewSectionHeaders = {
  assessment: ['ASSESSMENT', 'ĐÁNH GIÁ'],
  rationale: ['RATIONALE', 'LÝ DO'],
  missing: ['MISSING', 'CẦN BỔ SUNG'],
  reference: ['REFERENCE ANSWER', 'ĐÁP ÁN THAM KHẢO'],
  followUp: ['FOLLOW-UP', 'CÂU HỎI TIẾP THEO'],
  overallScore: ['OVERALL SCORE', 'ĐIỂM TỔNG'],
  overallReview: ['OVERALL REVIEW', 'NHẬN XÉT CHUNG']
}

function parseInterviewSections(reply) {
  const text = String(reply || '').trim()
  const lower = text.toLocaleLowerCase()
  const markers = []
  Object.entries(interviewSectionHeaders).forEach(([key, labels]) => {
    labels.forEach(label => {
      const marker = `${label.toLocaleLowerCase()}:`
      const index = lower.indexOf(marker)
      if (index >= 0) markers.push({ key, index, contentStart: index + marker.length })
    })
  })
  markers.sort((a, b) => a.index - b.index)
  const sections = {}
  markers.forEach((marker, index) => {
    const next = markers[index + 1]?.index ?? text.length
    sections[marker.key] = text.slice(marker.contentStart, next).replace(/^\*\*|\*\*$/g, '').trim()
  })
  const scoreFrom = value => {
    const match = String(value || '').match(/(?:^|[^\d])(10|[0-9])\s*\/\s*10\b/)
    return match ? Number(match[1]) : null
  }
  const rawAssessment = sections.assessment || ''
  const score = scoreFrom(rawAssessment)
  const rating = rawAssessment.replace(/(?:^|[^\d])(?:10|[0-9])\s*\/\s*10\b.*$/i, '').replace(/[·—–-]\s*$/, '').trim()
  return {
    ...sections,
    rating,
    score,
    overallScore: scoreFrom(sections.overallScore),
    hasAssessment: Boolean(sections.assessment || sections.rationale || sections.reference)
  }
}

function parseInterviewFeedback(reply) {
  const text = String(reply || '').trim()
  const candidate = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
  let parsed
  try { parsed = JSON.parse(candidate) }
  catch {
    const match = candidate.match(/\{[\s\S]*\}/)
    if (match) try { parsed = JSON.parse(match[0]) } catch { /* Keep the plain-text reply below. */ }
  }
  if (!parsed || typeof parsed !== 'object') {
    const sections = parseInterviewSections(text)
    return {
      summary: sections.overallReview || sections.rationale || text,
      score: sections.overallScore ?? sections.score,
      rubric: [],
      strengths: sections.overallReview ? [sections.overallReview] : [],
      improvements: sections.missing && sections.missing.toLowerCase() !== 'none' && sections.missing !== 'Không có' ? [sections.missing] : [],
      sampleAnswer: sections.reference || ''
    }
  }
  const numericScore = Number(parsed.score)
  const rubric = Array.isArray(parsed.rubric) ? parsed.rubric.slice(0, 4).flatMap(item => {
    const score = Number(item?.score)
    return typeof item?.label === 'string' && Number.isFinite(score)
      ? [{ label: item.label.slice(0, 80), score: Math.max(0, Math.min(100, Math.round(score))) }]
      : []
  }) : []
  const cleanList = value => Array.isArray(value) ? value.filter(item => typeof item === 'string').slice(0, 4).map(item => item.slice(0, 400)) : []
  return {
    summary: typeof parsed.summary === 'string' ? parsed.summary.slice(0, 900) : text,
    score: Number.isFinite(numericScore) ? Math.max(0, Math.min(100, Math.round(numericScore))) : null,
    rubric,
    strengths: cleanList(parsed.strengths),
    improvements: cleanList(parsed.improvements),
    sampleAnswer: typeof parsed.sample_answer === 'string' ? parsed.sample_answer.slice(0, 1200) : ''
  }
}

export function InterviewPracticePage() {
  const { state, language, t, updateExperiences, mentorService } = useApp()
  const [role, setRole] = React.useState('Business Development Intern')
  const [questionIndex, setQuestionIndex] = React.useState(0)
  const [turnCount, setTurnCount] = React.useState(0)
  const [conversation, setConversation] = React.useState([])
  const [answer, setAnswer] = React.useState('')
  const [pendingAnswer, setPendingAnswer] = React.useState('')
  const [streamingReply, setStreamingReply] = React.useState('')
  const [pending, setPending] = React.useState(false)
  const [finished, setFinished] = React.useState(false)
  const [error, setError] = React.useState('')
  const chatLogRef = React.useRef(null)
  const questions = interviewQuestions[language]?.[role] || interviewQuestions.en['Business Development Intern']
  const openingQuestion = questions[questionIndex]

  async function reviewAnswer(event) {
    event?.preventDefault()
    const submittedAnswer = answer.trim()
    if (submittedAnswer.length < 3 || pending || finished) return

    const trackId = /marketing/i.test(role) ? 'marketing' : /developer|software|qa|frontend|backend/i.test(role) ? 'it' : state.student.mentorTrack || 'marketing'
    const track = getMentorTrack(trackId)
    const roleId = trackId === 'it'
      ? (/qa/i.test(role) ? 'qa' : /backend/i.test(role) ? 'backend' : 'frontend')
      : /performance/i.test(role) ? 'performance' : /research/i.test(role) || /business development|data analyst|sales/i.test(role) ? 'research' : 'content'
    const completedTurns = turnCount + 1
    const isFinalTurn = completedTurns >= 3
    // Keep API history as user/model pairs. The opening question is UI context;
    // sending it as the first model turn can make Gemini reject the conversation.
    const priorConversation = conversation

    setPending(true)
    setPendingAnswer(submittedAnswer)
    setStreamingReply('')
    setError('')
    try {
      const response = await requestMentorReply({
        message: submittedAnswer,
        mode: 'interview',
        interview: { role, question: completedTurns === 1 ? openingQuestion : '', turn: completedTurns, total: 3 },
        language,
        trackId,
        roleId,
        task: {
          id: 'MOCK-INTERVIEW',
          title: `${role} · mock interview`,
          description: `Role-play interview and coaching practice for ${role}.`,
          status: 'Interview practice'
        },
        history: priorConversation.slice(-6)
      }, { onDelta: delta => setStreamingReply(current => current + delta) })

      let currentAssessment = parseInterviewSections(response.reply)
      const priorScores = conversation.map(item => item.assessment?.score).filter(Number.isFinite)
      const turnScores = [...priorScores, currentAssessment.score].filter(Number.isFinite)
      if (isFinalTurn && turnScores.length) {
        currentAssessment = { ...currentAssessment, overallScore: Math.round(turnScores.reduce((sum, score) => sum + score, 0) / turnScores.length) }
      }
      const nextConversation = [
        ...priorConversation,
        { role: 'user', text: submittedAnswer },
        { role: 'assistant', text: response.reply, assessment: currentAssessment }
      ]
      setConversation(nextConversation)
      setTurnCount(completedTurns)
      setAnswer('')
      if (isFinalTurn) {
        const parsed = parseInterviewFeedback(response.reply)
        if (turnScores.length) parsed.score = Math.round(turnScores.reduce((sum, score) => sum + score, 0) / turnScores.length)
        const result = { ...parsed, question: openingQuestion, role, date: new Date().toISOString(), provider: 'VESI AI Mentor' }
        updateExperiences({ interviewHistory: [result, ...(state.experiences?.interviewHistory || [])].slice(0, 10) })
        setFinished(true)
      }
    } catch (requestError) {
      const detail = requestError.message || t('VESI AI Mentor could not review this answer. Please try again.', 'VESI AI Mentor chưa thể góp ý câu trả lời này. Hãy thử lại.')
      setError(requestError.code ? `${detail} · ${t('Error code', 'Mã lỗi')}: ${requestError.code}` : detail)
    } finally {
      setPending(false)
      setPendingAnswer('')
      setStreamingReply('')
    }
  }

  function startAnotherInterview() {
    setQuestionIndex(index => (index + 1) % questions.length)
    setTurnCount(0)
    setConversation([])
    setAnswer('')
    setPendingAnswer('')
    setStreamingReply('')
    setFinished(false)
    setError('')
  }

  function changeRole(nextRole) {
    setRole(nextRole)
    setQuestionIndex(0)
    setTurnCount(0)
    setConversation([])
    setAnswer('')
    setFinished(false)
    setError('')
  }

  const transcript = conversation.length ? conversation : [{ role: 'assistant', text: openingQuestion }]
  React.useEffect(() => {
    if (chatLogRef.current) chatLogRef.current.scrollTop = chatLogRef.current.scrollHeight
  }, [conversation, pendingAnswer, streamingReply])
  return <div className="experience-page interview-page">
    <PageTitle
      eyebrow={t('VESI AI INTERVIEW PRACTICE · PRIVATE REHEARSAL', 'LUYỆN PHỎNG VẤN VỚI VESI · RIÊNG TƯ')}
      title={t('Practice your story before the real interview.', 'Luyện cách kể câu chuyện của bạn trước buổi phỏng vấn thật.')}
      description={t('Answer role-based questions, receive a strict score and reference answer after each turn, then review your overall performance.', 'Trả lời câu hỏi theo vị trí, nhận điểm nghiêm khắc và đáp án tham khảo sau mỗi lượt, rồi xem đánh giá tổng kết.')}
      action={<Badge tone={mentorService.configured ? 'ai-demo' : 'warning'}><Mic2 size={12}/>{mentorService.checking ? t('CONNECTING TO VESI', 'ĐANG KẾT NỐI VESI') : mentorService.status === 'configured' ? t('KEYS LOADED · TEST ON SEND', 'ĐÃ NẠP KEY · KIỂM TRA KHI GỬI') : t('VESI STATUS CHECK', 'KIỂM TRA VESI')}</Badge>}
    />
    <div className="interview-layout">
      <section className="panel interview-card">
        <div className="interview-card-head">
          <div>
            <small>{finished ? t('PRACTICE COMPLETE', 'ĐÃ HOÀN THÀNH BUỔI LUYỆN') : t(`QUESTION ${Math.min(turnCount + 1, 3)} OF 3`, `CÂU HỎI ${Math.min(turnCount + 1, 3)} / 3`)}</small>
            <div className="interview-progress-dots">{[0, 1, 2].map(index => <span key={index} className={index < Math.max(1, turnCount) ? 'active' : ''}/>)}</div>
          </div>
          <span className="interview-avatar"><Bot size={18}/></span>
        </div>
        <label className="experience-field">{t('Position you are practicing for', 'Vị trí bạn muốn luyện tập')}
          <select value={role} disabled={pending} onChange={event => changeRole(event.target.value)}>
            <option>Business Development Intern</option><option>Marketing Intern</option><option>Frontend Developer Intern</option><option>Backend Developer Intern</option><option>QA Engineer Intern</option><option>Product Manager Intern</option><option>Data Analyst Intern</option><option>Sales Intern</option>
          </select>
        </label>
        <div className="interview-chat-log" ref={chatLogRef} role="log" aria-live="polite">
          {transcript.map((item, index) => {
            const assessment = item.assessment
            const ratingTone = /incorrect|does not yet meet|insufficient information|chưa đúng|chưa đạt|chưa đủ thông tin|\bsai\b/i.test(assessment?.rating || '')
              ? 'low'
              : /partly|partial|một phần/i.test(assessment?.rating || '') ? 'partial' : 'positive'
            return <div key={`${index}-${item.role}`} className={`interview-chat-message ${item.role === 'user' ? 'candidate' : 'interviewer'}`}>
              {item.role === 'assistant' && <span className="interview-chat-avatar"><Bot size={14}/></span>}
              {assessment?.hasAssessment ? <div className="interview-assessment-card">
                <div className="interview-assessment-top"><span className={`interview-rating ${ratingTone}`}>{assessment.rating || t('Reviewed', 'Đã đánh giá')}</span><strong>{assessment.score === null ? '—' : `${assessment.score}/10`}</strong></div>
                {assessment.rationale && <section><b>{t('Why this score', 'Vì sao được điểm này')}</b><p>{assessment.rationale}</p></section>}
                {assessment.missing && <section><b>{t('What is missing', 'Điểm còn thiếu')}</b><p>{assessment.missing}</p></section>}
                {assessment.reference && <section className="interview-reference-answer"><b>{t('Reference answer', 'Đáp án tham khảo')}</b><p>{assessment.reference}</p></section>}
                {assessment.overallScore !== null && assessment.overallScore !== undefined && <section><b>{t('Overall score', 'Điểm tổng')}</b><p className="interview-overall-score">{assessment.overallScore}/10</p></section>}
                {assessment.overallReview && <section><b>{t('Overall review', 'Nhận xét chung')}</b><p>{assessment.overallReview}</p></section>}
                {assessment.followUp && <section className="interview-follow-up"><b>{t('Next question', 'Câu hỏi tiếp theo')}</b><p>{assessment.followUp}</p></section>}
              </div> : <p>{item.text}</p>}
            </div>
          })}
          {pendingAnswer && <div className="interview-chat-message candidate"><p>{pendingAnswer}</p></div>}
          {pending && (streamingReply
            ? <div className="interview-chat-message interviewer"><span className="interview-chat-avatar"><Bot size={14}/></span><p>{streamingReply}<span className="assistant-stream-cursor" aria-hidden="true">▍</span></p></div>
            : <div className="interview-chat-wait"><span className="button-spinner"/>{t('VESI is preparing the next response…', 'VESI đang chuẩn bị phản hồi tiếp theo…')}</div>)}
        </div>
        {!finished && <form className="interview-answer-form" onSubmit={reviewAnswer}>
          <label htmlFor="interview-answer">{t('Your response', 'Câu trả lời của bạn')}</label>
          <textarea id="interview-answer" value={answer} onChange={event => setAnswer(event.target.value)} placeholder={t('Type your answer here…', 'Nhập câu trả lời của bạn…')} rows={4} maxLength={2800} disabled={pending}/>
          <div className="interview-form-footer"><small>{answer.trim().split(/\s+/).filter(Boolean).length} {t('words · Your answer is sent to VESI AI Mentor.', 'từ · Câu trả lời được gửi tới VESI AI Mentor.')}</small><button className="button primary" disabled={answer.trim().length < 3 || pending}>{pending ? <><span className="button-spinner"/>{t('VESI is listening…', 'VESI đang lắng nghe…')}</> : <>{t('Send answer', 'Gửi câu trả lời')} <Send size={14}/></>}</button></div>
        </form>}
        {error && <div className="interview-error" role="alert"><span>{error}</span><button className="button outline small" type="button" onClick={reviewAnswer} disabled={pending || answer.trim().length < 3}>{t('Retry', 'Thử lại')}</button></div>}
        {finished && <button className="button outline small interview-restart" onClick={startAnotherInterview}>{t('Start another interview', 'Bắt đầu lượt phỏng vấn mới')} <ArrowRight size={13}/></button>}
      </section>
      <aside className="interview-aside">
        <article className="interview-method panel"><span className="experience-icon blue"><Sparkles size={18}/></span><h3>{t('A simple answer structure', 'Cấu trúc trả lời gợi ý')}</h3><div className="answer-framework"><span><b>S</b><strong>{t('Situation', 'Tình huống')}</strong><small>{t('Set the context', 'Nêu bối cảnh')}</small></span><span><b>A</b><strong>{t('Action', 'Hành động')}</strong><small>{t('Explain your role', 'Giải thích vai trò')}</small></span><span><b>R</b><strong>{t('Result', 'Kết quả')}</strong><small>{t('Share what changed', 'Nêu kết quả đạt được')}</small></span></div><details className="interview-rubric-guide"><summary>{t('How scoring works', 'Cách tính điểm')}</summary><ul><li>{t('Role accuracy · 4 points', 'Độ chính xác chuyên môn · 4 điểm')}</li><li>{t('Reasoning and evidence · 3 points', 'Lập luận và minh chứng · 3 điểm')}</li><li>{t('Clarity and structure · 2 points', 'Diễn đạt và cấu trúc · 2 điểm')}</li><li>{t('Professional judgment · 1 point', 'Tác phong chuyên nghiệp · 1 điểm')}</li></ul><p>{t('Situational questions may not have one correct answer; they are scored against this rubric.', 'Câu hỏi tình huống có thể không có đáp án duy nhất; câu trả lời được chấm theo rubric này.')}</p></details></article>
        <article className="interview-trust"><ShieldCheck size={18}/><div><b>{t('Your answer is reviewed by VESI AI Mentor', 'VESI AI Mentor sẽ góp ý câu trả lời')}</b><p>{t('Your answer and recent interview turns are sent to VESI AI Mentor. Only completed practice feedback is saved in this browser. Audio and video are not recorded.', 'Câu trả lời và các lượt trao đổi gần nhất được gửi tới VESI AI Mentor. Chỉ góp ý sau buổi luyện tập được lưu trong trình duyệt; không ghi âm hoặc ghi hình.')}</p></div></article>
        <article className="panel interview-history"><SectionHeading title={t('Recent practice', 'Lượt luyện tập gần đây')} sub={t('VESI AI feedback saved in this browser', 'Góp ý từ VESI AI được lưu trong trình duyệt')}/>{(state.experiences?.interviewHistory || []).slice(0, 3).map((item, i) => <div className="interview-history-row" key={`${item.date}-${i}`}><span><Award size={14}/></span><div><b>{item.role}</b><small>{item.question}</small></div>{item.score !== null && item.score !== undefined && <strong>{item.score}{item.score <= 10 ? '/10' : '/100'}</strong>}</div>)}{!state.experiences?.interviewHistory?.length && <p className="empty-history">{t('Your VESI feedback will appear here after your first review.', 'Góp ý từ VESI sẽ xuất hiện ở đây sau lượt luyện tập đầu tiên.')}</p>}</article>
      </aside>
    </div>
  </div>
}

const challenges = [
  { id: 'campus-green', category: 'SUSTAINABLE BUSINESS', titleEn: 'Make campus snacking more sustainable', titleVi: 'Giải bài toán snack bền vững trong khuôn viên trường', org: 'GreenBite · Startup Challenge', type: 'Solo or team', duration: '2 weeks', deadlineEn: 'Submissions close in 12 days', deadlineVi: 'Đóng nhận bài sau 12 ngày', prizeEn: 'Top ideas receive a mentor review', prizeVi: 'Ý tưởng nổi bật được mentor góp ý' },
  { id: 'ai-for-good', category: 'AI FOR GOOD', titleEn: 'Design a helpful AI study companion', titleVi: 'Thiết kế trợ lý AI học tập hữu ích', org: 'VESILA · Product Sprint', type: 'Team of 3–5', duration: '1 week', deadlineEn: 'Submissions close in 8 days', deadlineVi: 'Đóng nhận bài sau 8 ngày', prizeEn: 'Present your prototype to a review panel', prizeVi: 'Trình bày prototype với hội đồng phản biện' },
  { id: 'local-commerce', category: 'REAL-WORLD BUSINESS', titleEn: 'Help a local shop reach new customers', titleVi: 'Giúp cửa hàng địa phương tiếp cận khách hàng mới', org: 'Community Brief · Open Challenge', type: 'Solo or team', duration: '3 weeks', deadlineEn: 'Submissions close in 21 days', deadlineVi: 'Đóng nhận bài sau 21 ngày', prizeEn: 'Best work becomes a public case study', prizeVi: 'Bài làm tốt có thể trở thành case study' }
]

export function ChallengesPage() {
  const { state, language, t, updateExperiences } = useApp()
  const [mode, setMode] = React.useState(state.experiences?.challengeMode || 'team')
  const joined = state.experiences?.challengeJoined
  const activeChallenge = challenges.find(item => item.id === joined)
  return <div className="experience-page challenges-page">
    <PageTitle eyebrow={t('CHALLENGES · HACKATHON · STARTUP', 'THỬ THÁCH · HACKATHON · STARTUP')} title={t('Put your skills to work on open challenges.', 'Vận dụng kỹ năng vào những thử thách mở.')} description={t('Short, team-friendly experiences based on business and community problems.', 'Trải nghiệm ngắn hạn, phù hợp làm nhóm và gắn với bài toán doanh nghiệp, cộng đồng.')} action={<Badge tone="approved"><Rocket size={12}/>{t('OPEN FOR PARTICIPATION', 'ĐANG NHẬN ĐĂNG KÝ')}</Badge>} />
    <div className="challenge-intro"><div><span className="challenge-intro-icon"><Sparkles size={19}/></span><div><b>{t('Choose your way to take part', 'Chọn cách bạn muốn tham gia')}</b><small>{t('Join solo to explore an idea, or bring your Team Up crew to build together.', 'Tham gia cá nhân để thử ý tưởng hoặc rủ nhóm Team Up cùng phát triển sản phẩm.')}</small></div></div><div className="challenge-mode"><button className={mode === 'solo' ? 'selected' : ''} onClick={() => { setMode('solo'); updateExperiences({ challengeMode: 'solo' }) }}>{t('Solo', 'Cá nhân')}</button><button className={mode === 'team' ? 'selected' : ''} onClick={() => { setMode('team'); updateExperiences({ challengeMode: 'team' }) }}>{t('With my team', 'Cùng nhóm')}</button></div></div>
    {joined && <div className="challenge-joined"><CheckCircle2 size={17}/><span><b>{t('You are registered.', 'Bạn đã đăng ký tham gia.')}</b> {t('Open Team Up to continue your work.', 'Mở Team Up để tiếp tục làm việc.')}</span><Link to="/app/team-up">{t('Go to Team Up', 'Mở Team Up')} <ArrowRight size={13}/></Link></div>}
    <div className="challenge-grid">{challenges.map((item, index) => { const registered = joined === item.id; return <article className={`challenge-card panel challenge-${index}`} key={item.id}><div className="challenge-card-top"><span className="challenge-category">{t(item.category, ({'SUSTAINABLE BUSINESS':'Kinh doanh bền vững','AI FOR GOOD':'AI vì cộng đồng','REAL-WORLD BUSINESS':'Bài toán doanh nghiệp thực tế'}[item.category]))}</span><span className="challenge-open-dot">{t('OPEN', 'ĐANG MỞ')}</span></div><div className="challenge-art"><span>{index === 0 ? '✳' : index === 1 ? '✦' : '↗'}</span><div><i/><i/><i/></div></div><div className="challenge-card-body"><small>{item.org}</small><h2>{language === 'vi' ? item.titleVi : item.titleEn}</h2><div className="challenge-meta"><span><Users size={13}/>{language === 'vi' ? (item.type === 'Solo or team' ? mode === 'solo' ? 'Cá nhân' : 'Cá nhân hoặc nhóm' : 'Nhóm 3–5 người') : (item.type === 'Solo or team' ? mode === 'solo' ? 'Solo' : 'Solo or team' : 'Team of 3–5')}</span><span><Clock3 size={13}/>{item.duration}</span></div><div className="challenge-reward"><Award size={15}/>{language === 'vi' ? item.prizeVi : item.prizeEn}</div><div className="challenge-card-footer"><span><CalendarDays size={14}/>{language === 'vi' ? item.deadlineVi : item.deadlineEn}</span><button className={registered ? 'registered' : ''} onClick={() => updateExperiences({ challengeJoined: registered ? '' : item.id, challengeMode: mode })}>{registered ? <><Check size={14}/>{t('Registered', 'Đã đăng ký')}</> : <>{t('Join challenge', 'Tham gia thử thách')}<ArrowRight size={14}/></>}</button></div></div></article> })}</div>
    {activeChallenge && <ChallengeWorkspace key={activeChallenge.id} challenge={activeChallenge} mode={state.experiences?.challengeMode || mode}/>}
    <div className="challenge-guidance"><ShieldCheck size={16}/><span>{t('Challenge briefs are simulations for learning. Any external submission or public release should be reviewed by a mentor first.', 'Đề bài thử thách được mô phỏng nhằm phục vụ học tập. Hãy nhờ mentor duyệt trước khi gửi ra ngoài hoặc công bố công khai.')}</span></div>
  </div>
}

function ChallengeWorkspace({ challenge, mode }) {
  const { state, language, t, updateExperiences, notify, addActivity } = useApp()
  const stored = state.experiences?.challengeWork?.[challenge.id] || {}
  const [draft, setDraft] = React.useState({ userNeed: '', solution: '', prototype: '', successMetric: '', ...stored })
  function update(field, value) { setDraft(current => ({ ...current, [field]: value })) }
  function save(submit = false) {
    const submission = { ...draft, status: submit ? 'Submitted' : 'Draft', updatedAt: new Date().toISOString(), participantMode: mode }
    updateExperiences({ challengeWork: { ...(state.experiences?.challengeWork || {}), [challenge.id]: submission } })
    if (submit) {
      const title = language === 'vi' ? challenge.titleVi : challenge.titleEn
      notify(language === 'vi' ? 'Đã nộp bài thử thách' : 'Challenge entry submitted', language === 'vi' ? `${title} đã được lưu trong workspace mô phỏng.` : `${title} is saved in your demo workspace.`)
      addActivity(language === 'vi' ? `Đã nộp bài: ${title}` : `Challenge submitted: ${title}`, language === 'vi' ? 'Đã lưu bài làm trong workspace.' : 'Entry saved in the challenge workspace.', 'send')
    }
  }
  const submitted = stored.status === 'Submitted'
  return <section className="challenge-workspace panel"><div className="challenge-workspace-heading"><div><small>{t('YOUR CHALLENGE WORKSPACE','WORKSPACE THỬ THÁCH CỦA BẠN')}</small><h2>{language === 'vi' ? challenge.titleVi : challenge.titleEn}</h2><p>{t('Develop a concise, evidence-backed entry. Save a draft as you work, then submit it when your team is ready.','Phát triển bài làm ngắn gọn, có minh chứng. Lưu bản nháp trong lúc làm và nộp khi nhóm đã sẵn sàng.')}</p></div><Badge tone={submitted?'submitted':'in-progress'}>{submitted?t('SUBMITTED','ĐÃ NỘP'):t('DRAFT','BẢN NHÁP')}</Badge></div>
    {mode==='team'&&!state.experiences?.teamJoined&&<div className="challenge-team-nudge"><Users size={15}/><span>{t('Working as a team? Set up your roles in Team Up first.','Bạn đang tham gia theo nhóm? Hãy thiết lập vai trò trong Team Up trước.')}</span><Link to="/app/team-up">{t('Open Team Up','Mở Team Up')} <ArrowRight size={13}/></Link></div>}
    <div className="challenge-work-meta"><span><Users size={14}/>{mode==='solo'?t('Individual entry','Bài dự thi cá nhân'):state.experiences?.teamJoined?state.experiences.teamName:t('Team entry','Bài dự thi nhóm')}</span><span><Clock3 size={14}/>{challenge.duration}</span></div>
    <div className="challenge-entry-grid"><label>{t('Problem and user','Vấn đề và người dùng')}<textarea value={draft.userNeed} onChange={event=>update('userNeed',event.target.value)} placeholder={t('Who has the problem, and what evidence shows it matters?','Ai đang gặp vấn đề và minh chứng nào cho thấy vấn đề này quan trọng?')} rows={3}/></label><label>{t('Proposed solution','Giải pháp đề xuất')}<textarea value={draft.solution} onChange={event=>update('solution',event.target.value)} placeholder={t('Describe your idea and why it could help.','Mô tả ý tưởng và lý do giải pháp có thể hữu ích.')} rows={3}/></label><label>{t('Prototype or experiment','Prototype hoặc thử nghiệm')}<textarea value={draft.prototype} onChange={event=>update('prototype',event.target.value)} placeholder={t('What can you build or test in the time available?','Nhóm có thể xây dựng hoặc thử nghiệm điều gì trong thời gian hiện có?')} rows={3}/></label><label>{t('Success measure','Chỉ số thành công')}<textarea value={draft.successMetric} onChange={event=>update('successMetric',event.target.value)} placeholder={t('Choose one signal that would show your solution is working.','Chọn một dấu hiệu cho thấy giải pháp đang có hiệu quả.')} rows={3}/></label></div>
    <div className="challenge-workspace-footer"><small>{t('Saved locally in this browser · Demo challenge, no external submission','Lưu trong trình duyệt này · Thử thách mô phỏng, chưa gửi ra bên ngoài')}</small><div><button className="button outline small" onClick={()=>save(false)}>{t('Save draft','Lưu bản nháp')}</button><button className="button primary small" disabled={!draft.userNeed.trim()||!draft.solution.trim()||!draft.successMetric.trim()} onClick={()=>save(true)}>{submitted?t('Update submission','Cập nhật bài nộp'):t('Submit entry','Nộp bài')} <ArrowRight size={14}/></button></div></div>
  </section>
}
