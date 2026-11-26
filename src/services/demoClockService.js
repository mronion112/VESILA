export function advanceDemoClock(state, days) {
  const before = state.demoOffset || 0
  const after = before + days
  const activeTasks = state.tasks.filter(t => !['Approved', 'Submitted', 'Revision Required'].includes(t.status))
  const dueSoon = activeTasks.filter(t => t.dueDays - before > 0 && t.dueDays - after <= 1 && t.dueDays - after >= 0)
  const overdue = activeTasks.filter(t => t.dueDays - before >= 0 && t.dueDays - after < 0)
  const alerts = [
    ...overdue.map((t, i) => ({ id: Date.now() + i, title: 'Task is now overdue', body: `${t.title} passed its deadline. Update your mentor on the next step.`, time: 'Just now', unread: true })),
    ...dueSoon.map((t, i) => ({ id: Date.now() + overdue.length + i, title: 'Task due within 24 hours', body: `${t.title} is coming up.`, time: 'Just now', unread: true }))
  ]
  const activity = alerts.map(a => ({ icon: 'message', title: a.title, detail: a.body, time: a.time }))
  return { ...state, demoOffset: after, notifications: [...alerts, ...state.notifications], activity: [...activity, ...state.activity].slice(0, 8) }
}
