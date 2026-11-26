import React from 'react'
import { ArrowUpRight, Check, Clock3, AlertTriangle, CircleDashed, Send, MessageSquare, Sparkles, ClipboardCheck, FileText } from 'lucide-react'

export function Logo({ compact = false }) { return <div className="brand"><span className="brand-mark">V</span>{!compact && <span>VESILA<span className="brand-sub">WORK SIMULATOR</span></span>}</div> }
export function Avatar({ initials = 'MA', color = 'blue', size = '' }) { return <span className={`avatar ${color} ${size}`}>{initials}</span> }
export function Badge({ children, tone }) { const key = tone || String(children).toLowerCase().replaceAll(' ', '-'); return <span className={`badge ${key}`}>{children}</span> }
export function PageTitle({ eyebrow, title, description, action }) { return <div className="page-title"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h1>{title}</h1>{description && <p>{description}</p>}</div>{action && <div className="page-title-action">{action}</div>}</div> }
export function SectionHeading({ title, sub, action }) { return <div className="section-heading"><div><h2>{title}</h2>{sub && <p>{sub}</p>}</div>{action}</div> }
export function MetricCard({ label, value, foot, icon: Icon, tone = 'blue', trend }) { return <div className="metric-card"><div className={`metric-icon ${tone}`}>{Icon && <Icon size={18}/>}</div><div className="metric-label">{label}</div><div className="metric-value">{value}</div>{(foot || trend) && <div className="metric-foot">{trend && <span className="trend">↗ {trend}</span>}{foot}</div>}</div> }
export function Progress({ value, color = 'blue', height = 6 }) { return <div className="progress-track" style={{ height }}><span className={color} style={{ width: `${Math.min(100, Math.max(0, value))}%` }}/></div> }
export function EmptyState({ title, detail }) { return <div className="empty-state"><div className="empty-icon"><FileText size={20}/></div><b>{title}</b><span>{detail}</span></div> }
export function TaskStatusIcon({ status }) {
  if (status === 'Approved') return <Check size={15} className="green-text" />
  if (status === 'Submitted' || status === 'Under Review') return <Clock3 size={15} className="blue-text" />
  if (status === 'Revision Required' || status === 'Overdue') return <AlertTriangle size={15} className="amber-text" />
  if (status === 'In Progress') return <CircleDashed size={15} className="violet-text" />
  return <CircleDashed size={15} className="muted-text" />
}
export function TaskRow({ task, onClick }) {
  const due = task.dueDays - (task.demoOffset || 0)
  return <button className="task-row" onClick={onClick}><span className="task-leading"><TaskStatusIcon status={due < 0 && !['Approved', 'Submitted', 'Revision Required'].includes(task.status) ? 'Overdue' : task.status}/></span><span className="task-main"><span className="task-name">{task.title}</span><span className="task-meta">{task.id} <i>·</i> Due {due < 0 ? `${Math.abs(due)}d ago` : due === 0 ? 'today' : `in ${due}d`}</span></span><Badge tone={due < 0 && !['Approved', 'Submitted', 'Revision Required'].includes(task.status) ? 'overdue' : task.status}>{due < 0 && !['Approved', 'Submitted', 'Revision Required'].includes(task.status) ? 'Overdue' : task.status}</Badge><ArrowUpRight size={15} className="row-arrow"/></button>
}
export function ActivityIcon({ type }) { const Icon = type === 'send' ? Send : type === 'message' ? MessageSquare : type === 'sparkles' ? Sparkles : ClipboardCheck; return <span className={`activity-icon ${type || ''}`}><Icon size={14}/></span> }
