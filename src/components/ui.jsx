import React from 'react'
import { ArrowUpRight, Check, Clock3, AlertTriangle, CircleDashed, Send, MessageSquare, Sparkles, ClipboardCheck, FileText } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'

export function Logo({ compact = false, onDarkSurface = false }) {
  const { theme } = useApp()
  const darkVariant = onDarkSurface || theme === 'dark'
  const base = compact ? 'logo-horizontal-compact' : 'logo-horizontal'
  const logoFile = `${base}${darkVariant ? '-dark' : ''}.webp`
  const responsiveCompactFile = `logo-horizontal-compact${darkVariant ? '-dark' : ''}.webp`
  return <div className={`brand brand-image-lockup${compact ? ' compact' : ''}`}>
    <picture className="brand-picture">
      {!compact && <source media="(max-width: 760px)" srcSet={`/brand/${responsiveCompactFile}`} width="572" height="154" />}
      <img className="brand-image" src={`/brand/${logoFile}`} alt="VESILA — Virtual Enterprise Simulation Lab" width={compact ? 572 : 735} height={compact ? 154 : 194} />
    </picture>
  </div>
}
export function Avatar({ initials = 'MA', color = 'blue', size = '' }) { return <span className={`avatar ${color} ${size}`}>{initials}</span> }
export function Badge({ children, tone }) { const { t } = useApp(); const key = tone || String(children).toLowerCase().replaceAll(' ', '-'); return <span className={`badge ${key}`}>{typeof children === 'string' ? t(children) : children}</span> }
export function PageTitle({ eyebrow, title, description, action }) { const { t } = useApp(); return <div className="page-title"><div>{eyebrow && <div className="eyebrow">{typeof eyebrow === 'string' ? t(eyebrow) : eyebrow}</div>}<h1>{typeof title === 'string' ? t(title) : title}</h1>{description && <p>{typeof description === 'string' ? t(description) : description}</p>}</div>{action && <div className="page-title-action">{action}</div>}</div> }
export function SectionHeading({ title, sub, action }) { const { t } = useApp(); return <div className="section-heading"><div><h2>{typeof title === 'string' ? t(title) : title}</h2>{sub && <p>{typeof sub === 'string' ? t(sub) : sub}</p>}</div>{action}</div> }
export function MetricCard({ label, value, foot, icon: Icon, tone = 'blue', trend }) { const { t } = useApp(); return <div className="metric-card"><div className={`metric-icon ${tone}`}>{Icon && <Icon size={18}/>}</div><div className="metric-label">{t(label)}</div><div className="metric-value">{value}</div>{(foot || trend) && <div className="metric-foot">{trend && <span className="trend">↗ {trend}</span>}{typeof foot === 'string' ? t(foot) : foot}</div>}</div> }
export function Progress({ value, color = 'blue', height = 6 }) { return <div className="progress-track" style={{ height }}><span className={color} style={{ width: `${Math.min(100, Math.max(0, value))}%` }}/></div> }
export function EmptyState({ title, detail }) { const { t } = useApp(); return <div className="empty-state"><div className="empty-icon"><FileText size={20}/></div><b>{t(title)}</b><span>{t(detail)}</span></div> }
export function TaskStatusIcon({ status }) {
  if (status === 'Approved') return <Check size={15} className="green-text" />
  if (status === 'Submitted' || status === 'Under Review') return <Clock3 size={15} className="blue-text" />
  if (status === 'Revision Required' || status === 'Overdue') return <AlertTriangle size={15} className="amber-text" />
  if (status === 'In Progress') return <CircleDashed size={15} className="violet-text" />
  return <CircleDashed size={15} className="muted-text" />
}
export function TaskRow({ task, onClick }) {
  const { language, t } = useApp()
  const due = task.dueDays - (task.demoOffset || 0)
  const overdue = due < 0 && !['Approved', 'Submitted', 'Revision Required'].includes(task.status)
  const taskTitlesVi = { 'Complete Company Onboarding':'Hoàn thành hội nhập doanh nghiệp', 'Analyze GreenBite Products':'Phân tích sản phẩm GreenBite', 'Research Thailand Market':'Nghiên cứu thị trường Thái Lan', 'Identify 10 Potential B2B Partners':'Tìm 10 đối tác B2B tiềm năng', 'Prepare Business Outreach Emails':'Soạn email tiếp cận đối tác', 'Create Business Proposal':'Xây dựng đề xuất kinh doanh', 'Prepare Final Presentation':'Chuẩn bị bài trình bày cuối kỳ', 'Export Process Reflection':'Tổng kết quy trình xuất khẩu' }
  const status = overdue ? 'Overdue' : task.status
  const dueText = language === 'vi' ? due < 0 ? `Quá hạn ${Math.abs(due)} ngày` : due === 0 ? 'Đến hạn hôm nay' : `Còn ${due} ngày` : due < 0 ? `${Math.abs(due)}d overdue` : due === 0 ? 'Due today' : `Due in ${due}d`
  return <button className="task-row" onClick={onClick}><span className="task-leading"><TaskStatusIcon status={status}/></span><span className="task-main"><span className="task-name">{language === 'vi' ? taskTitlesVi[task.title] || task.title : task.title}</span><span className="task-meta">{task.id} <i>·</i> {dueText}</span></span><Badge tone={status.toLowerCase().replaceAll(' ', '-')}>{t(status)}</Badge><ArrowUpRight size={15} className="row-arrow"/></button>
}
export function ActivityIcon({ type }) { const Icon = type === 'send' ? Send : type === 'message' ? MessageSquare : type === 'sparkles' ? Sparkles : ClipboardCheck; return <span className={`activity-icon ${type || ''}`}><Icon size={14}/></span> }
