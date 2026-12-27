/**
 * Shared formatting helpers.
 *
 * These used to be duplicated in `ui.jsx`, `StudentPages.jsx` and other pages,
 * which is how the wording and overdue rules drifted apart. One source of truth
 * keeps every task list, task card and detail view consistent.
 */

const CLOSED_STATUSES = ['Approved', 'Submitted', 'Revision Required']

/** A task is overdue only while it is still open and its due date has passed. */
export function isTaskOverdue(task, demoOffset = 0) {
  if (!task) return false
  if (CLOSED_STATUSES.includes(task.status)) return false
  return Number(task.dueDays || 0) - Number(demoOffset || 0) < 0
}

/** Status shown to the user, folding the computed "Overdue" state in. */
export function displayTaskStatus(task, demoOffset = 0) {
  if (!task) return 'Not Started'
  return isTaskOverdue(task, demoOffset) ? 'Overdue' : task.status
}

/** Localised due-date text shared by the dashboard, task list and detail page. */
export function formatDue(task, demoOffset = 0, language = 'en') {
  const days = Number(task?.dueDays || 0) - Number(demoOffset || 0)
  if (language === 'vi') {
    if (days < 0) return `Quá hạn ${Math.abs(days)} ngày`
    if (days === 0) return 'Đến hạn hôm nay'
    if (days === 1) return 'Đến hạn ngày mai'
    return `Còn ${days} ngày`
  }
  if (days < 0) return `${Math.abs(days)} day${days < -1 ? 's' : ''} overdue`
  if (days === 0) return 'Due today'
  if (days === 1) return 'Due tomorrow'
  return `Due in ${days} days`
}

/** Safe average used by mentor/organisation dashboards (never returns NaN). */
export function averageScore(users = [], key = 'score') {
  const values = users.map(user => Number(user?.[key])).filter(Number.isFinite)
  if (!values.length) return 0
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
}
