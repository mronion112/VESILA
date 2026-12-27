import React from 'react'
import { ArrowUpRight, Check, Clock3, AlertTriangle, CircleDashed, Send, MessageSquare, Sparkles, ClipboardCheck, FileText } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { brandAsset } from '../theme/designConfig.js'
import { displayTaskStatus, formatDue } from '../utils/format.js'

export function Logo({ compact = false, onDarkSurface = false }) {
  return <div className={`brand brand-image-lockup${compact ? ' compact' : ''}${onDarkSurface ? ' on-dark-surface' : ''}`} role="img" aria-label="VESILA — Virtual Enterprise Simulation Lab">
    <img className="brand-image" src={brandAsset('symbol')} alt="" aria-hidden="true" width="160" height="160" />
    <span className="brand-lockup">
      <span className="brand-wordmark">VESILA</span>
      <span className="brand-sub">VIRTUAL ENTERPRISE SIMULATION LAB</span>
    </span>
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
  const offset = task.demoOffset || 0
  const status = displayTaskStatus(task, offset)
  return <button className="task-row" onClick={onClick}><span className="task-leading"><TaskStatusIcon status={status}/></span><span className="task-main"><span className="task-name">{t(task.title)}</span><span className="task-meta">{task.id} <i>·</i> {formatDue(task, offset, language)}</span></span><Badge tone={status.toLowerCase().replaceAll(' ', '-')}>{t(status)}</Badge><ArrowUpRight size={15} className="row-arrow"/></button>
}
export function ActivityIcon({ type }) { const Icon = type === 'send' ? Send : type === 'message' ? MessageSquare : type === 'sparkles' ? Sparkles : ClipboardCheck; return <span className={`activity-icon ${type || ''}`}><Icon size={14}/></span> }
