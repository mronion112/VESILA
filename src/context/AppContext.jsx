import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { evaluationRubric, initialState } from '../data/seed.js'
import { premiumPlans } from '../data/premiumCatalog.js'
import { loadDemoState, saveDemoState } from '../services/storageService.js'
import { checkMentorService, requestMentorReply } from '../services/mentorApiService.js'
import { advanceDemoClock } from '../services/demoClockService.js'
import { evaluateAssessment } from '../services/assessmentService.js'
import { translate } from '../i18n.js'

const PLAN_RANK = { discovery: 0, starter: 1, professional: 2, advanced: 3 }
// Features that require the Professional tier or higher.
const PREMIUM_RANK_TWO_FEATURES = ['enterprise', 'inbox', 'events', 'team-up', 'interview', 'comms', 'scenarios', 'career-pdf', 'pdf-export', 'portfolio-share']
const AppContext = createContext(null)
const copy = (value) => JSON.parse(JSON.stringify(value))
const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
function nextTaskId(tasks) {
  const numbers = tasks.map(task => Number(String(task.id).replace(/^BD-/, ''))).filter(Number.isFinite)
  let next = Math.max(208, ...numbers) + 1
  const ids = new Set(tasks.map(task => task.id))
  while (ids.has(`BD-${next}`)) next += 1
  return `BD-${next}`
}

export function AppProvider({ children }) {
  const [state, setState] = useState(() => loadDemoState(initialState))
  const [toast, setToast] = useState('')
  const [mentorService, setMentorService] = useState({ checking: true, configured: false, provider: 'unavailable', status: 'checking', connection: 'not_checked', model: '', fallbackConfigured: false, rateLimit: '' })
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem('vesila-language')
      if (saved === 'vi' || saved === 'en') return saved
      return navigator.language?.toLowerCase().startsWith('vi') ? 'vi' : 'en'
    } catch { return 'vi' }
  })
  const [theme, setThemeState] = useState(() => {
    try { return localStorage.getItem('vesila-theme') === 'dark' ? 'dark' : 'light' }
    catch { return 'light' }
  })
  useEffect(() => { saveDemoState(state) }, [state])
  useEffect(() => {
    let active = true
    checkMentorService()
      .then(result => {
        if (!active) return
        const configured = Boolean(result.configured && result.provider === 'vesi-ai-mentor')
        setMentorService({ checking: false, configured, provider: result.provider || 'unavailable', status: configured ? 'configured' : 'missing', connection: result.connection || 'not_checked', model: result.model || '', fallbackConfigured: false, rateLimit: result.rateLimit || 'instance' })
      })
      .catch(() => { if (active) setMentorService({ checking: false, configured: false, provider: 'unavailable', status: 'unreachable', connection: 'not_checked', model: '', fallbackConfigured: false, rateLimit: '' }) })
    return () => { active = false }
  }, [])
  useEffect(() => { try { localStorage.setItem('vesila-language', language) } catch { /* Language choice is optional. */ } }, [language])
  useEffect(() => {
    document.documentElement.classList.toggle('vesila-dark-mode', theme === 'dark')
    document.documentElement.style.colorScheme = theme
    try { localStorage.setItem('vesila-theme', theme) } catch { /* Theme choice is optional. */ }
  }, [theme])
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(''), 3000); return () => clearTimeout(id) }, [toast])

  const notify = (title, body = 'Your demo workspace has been updated.') => setState(s => ({ ...s, notifications: [{ id: uid(), title, body, time: 'Just now', unread: true }, ...s.notifications] }))
  const setRole = role => setState(s => ({ ...s, role }))
  const setLanguage = value => setLanguageState(value === 'vi' ? 'vi' : 'en')
  const toggleTheme = () => setThemeState(current => current === 'dark' ? 'light' : 'dark')
  // Stable helpers so consumers do not get a new function identity on every render.
  const t = React.useCallback((english, vietnamese) => translate(english, vietnamese, language), [language])
  const planRank = PLAN_RANK
  const premiumValid = Boolean(state.premium?.active && (!state.premium.expiresAt || new Date(state.premium.expiresAt).getTime() > Date.now()))
  const activePlanId = state.premium?.planId || 'discovery'
  const isPremium = premiumValid && (planRank[activePlanId] || 0) >= 1
  const hasPremiumAccess = React.useCallback(featureId => {
    if (!premiumValid) return false
    const requiredRank = featureId === 'challenges' ? 3 : PREMIUM_RANK_TWO_FEATURES.includes(featureId) ? 2 : 1
    return (planRank[activePlanId] || 0) >= requiredRank
  }, [premiumValid, activePlanId])
  const updateExperiences = changes => setState(s => ({ ...s, experiences: { ...(s.experiences || {}), ...changes } }))
  const updateTask = (id, changes) => setState(s => ({ ...s, tasks: s.tasks.map(t => t.id === id ? { ...t, ...changes } : t) }))
  const updateStudent = changes => setState(s => ({ ...s, student: { ...s.student, ...changes } }))
  const addTask = task => { const title = String(task?.title || '').trim(); if (!title) return; setState(s => ({ ...s, tasks: [{ ...task, title, id: nextTaskId(s.tasks), status: 'Not Started', priority: task.priority || 'Medium', dueDays: Number(task.dueDays || 7), progress: 0, competency: task.competency || 'Business Process', deliverable: '', feedback: '' }, ...s.tasks] })); notify('New task assigned', `${title} is ready in your workspace.`); setToast('Task created and assigned') }
  const addActivity = (title, detail, icon = 'check') => setState(s => ({ ...s, activity: [{ icon, title, detail, time: 'Just now' }, ...s.activity].slice(0, 8) }))
  const submitTask = (id, content) => {
    const task = state.tasks.find(t => t.id === id)
    if (!task) return
    const body = String(content ?? '').trim()
    if (!body) { setToast(language === 'vi' ? 'Hãy viết nội dung trước khi nộp.' : 'Write your submission before sending it.'); return }
    if (task.status === 'Approved') { setToast(language === 'vi' ? 'Nhiệm vụ này đã được duyệt và không thể nộp lại.' : 'This task is already approved and cannot be resubmitted.'); return }
    updateTask(id, { status: 'Submitted', progress: 100, deliverable: body, feedback: '', submittedAt: new Date().toISOString() })
    notify('Assignment submitted', `${task?.title || 'Your task'} is now in the mentor review queue.`)
    addActivity(`${task?.title || 'Assignment'} submitted`, 'Added to mentor review queue', 'send')
    setToast('Assignment submitted to your mentor')
  }
  const mentorReview = (id, decision, feedback, score, rubricScores, creativityBonus = false) => {
    const task = state.tasks.find(t => t.id === id)
    const approved = decision === 'Approved'
    const ratings = rubricScores || task?.rubricScores || Object.fromEntries(evaluationRubric.map(item => [item.key, Number(score || 82)]))
    const baseScore = rubricScores
      ? Math.round(evaluationRubric.reduce((sum, item) => sum + Number(ratings[item.key] || 0) * item.weight, 0) / 100)
      : Number(score || task?.score || 82)
    const reviewedScore = Math.min(100, baseScore + (creativityBonus ? 5 : 0))
    updateTask(id, { status: approved ? 'Approved' : 'Revision Required', feedback, score: approved ? reviewedScore : task?.score, rubricTotal: baseScore, rubricScores: ratings, creativityBonus, progress: 100 })
    setState(s => ({ ...s, student: { ...s.student, competency: approved ? Math.round((s.student.competency + reviewedScore) / 2) : s.student.competency, progress: approved ? Math.min(100, s.student.progress + 8) : s.student.progress }, users: s.users.map(u => u.name === s.student.name && approved ? { ...u, score: Math.round((u.score + reviewedScore) / 2), progress: Math.min(100, u.progress + 8) } : u) }))
    notify(approved ? 'Assignment approved' : 'Revision requested', `${task?.title || 'Your assignment'}: ${feedback || (approved ? 'Nice work.' : 'Please revise and resubmit.')}`)
    addActivity(approved ? `${task?.title} approved` : `Revision requested: ${task?.title}`, feedback || 'Mentor review complete', approved ? 'check' : 'message')
    setToast(approved ? 'Submission approved' : 'Revision request sent')
  }
  const advanceDays = days => {
    setState(s => advanceDemoClock(s, days))
    setToast(`Demo time advanced ${days} day${days > 1 ? 's' : ''}`)
  }
  const setAssessment = (score, passed = evaluateAssessment(score, state.student.requiredScore).passed) => {
    setState(s => ({ ...s, assessment: { score, passed, taken: true }, student: { ...s.student, entryScore: score }, notifications: [{ id: uid(), title: passed ? 'Entry assessment passed' : 'Assessment needs another attempt', body: `Score ${score}/100 · required ${s.student.requiredScore}/100`, time: 'Just now', unread: true }, ...s.notifications] }))
    setToast(passed ? 'Assessment passed' : 'Assessment result saved')
  }
  const startApplication = () => { setState(s => ({ ...s, assessment: { score: 0, passed: false, taken: false }, student: { ...s.student, onboardingComplete: false, entryScore: 0 } })); setToast('Application started · complete the entry assessment') }
  const completeOnboarding = () => { setState(s => ({ ...s, student: { ...s.student, onboardingComplete: true } })); setToast('Welcome to the GreenBite workspace') }
  const addMessage = (channel, text, author = 'Nguyễn Minh Anh') => setState(s => ({ ...s, messages: [...s.messages, { channel, author, initials: author.split(' ').slice(-2).map(x => x[0]).join(''), text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }] }))
  const sendAssistant = async (prompt, language = 'en', taskId, mentor = {}, onDelta) => {
    const cleanPrompt = String(prompt || '').trim()
    if (!cleanPrompt) throw new Error(language === 'vi' ? 'Hãy nhập câu hỏi trước khi gửi.' : 'Write a question before sending it.')
    const nextTask = state.tasks.find(task => task.id === taskId) || state.tasks.find(task => task.status === 'In Progress') || state.tasks.find(task => !['Approved', 'Submitted'].includes(task.status))
    const taskContext = {
      title: nextTask?.title || '',
      id: nextTask?.id || '',
      description: nextTask?.desc || '',
      status: nextTask?.status || '',
      dueDays: nextTask ? nextTask.dueDays - (state.demoOffset || 0) : null,
      progress: state.student.progress,
      competency: state.student.competency
    }
    const recentHistory = state.assistantMessages.slice(-8).map(({ role, text }) => ({ role, text }))
    const result = await requestMentorReply({
      message: cleanPrompt,
      language,
      trackId: mentor.trackId,
      roleId: mentor.roleId,
      task: taskContext,
      history: recentHistory
    }, { onDelta })
    const exchange = [
      { role: 'user', text: cleanPrompt },
      { role: 'assistant', text: result.reply, mode: 'vesi-live', model: result.model || mentorService.model }
    ]
    setState(s => ({ ...s, assistantMessages: [...s.assistantMessages, ...exchange].slice(-24) }))
    return result
  }
  const clearAssistant = () => setState(s => ({ ...s, assistantMessages: [] }))
  const activatePremium = planId => {
    const plan = premiumPlans.find(item => item.id === planId)
    if (!plan) return
    const purchasedAt = new Date()
    const expiresAt = new Date(purchasedAt)
    expiresAt.setDate(expiresAt.getDate() + plan.durationDays)
    const transaction = { id: `DEMO-${Date.now().toString(36).toUpperCase()}`, planId, amountVnd: plan.priceVnd, status: 'simulated', purchasedAt: purchasedAt.toISOString(), expiresAt: expiresAt.toISOString() }
    setState(s => ({ ...s, premium: { ...s.premium, active: true, planId, purchasedAt: transaction.purchasedAt, expiresAt: transaction.expiresAt, history: [transaction, ...(s.premium?.history || [])] } }))
    setToast(language === 'vi' ? 'Đã kích hoạt Premium mô phỏng' : 'Demo Premium activated')
  }
  const cancelPremium = () => {
    setState(s => ({ ...s, premium: { ...s.premium, active: false, planId: 'free', expiresAt: null } }))
    setToast(language === 'vi' ? 'Đã tắt quyền Premium mô phỏng' : 'Demo Premium access turned off')
  }
  const saveCustomization = values => { setState(s => ({ ...s, customization: { ...s.customization, ...values }, student: { ...s.student, requiredScore: values.threshold ?? s.student.requiredScore } })); setToast('Program settings saved') }
  const saveScenario = (id, response) => { setState(s => ({ ...s, scenarioResponses: { ...(s.scenarioResponses || {}), [id]: response } })); setToast('Scenario response saved to your workspace') }
  const markNotificationsRead = () => setState(s => ({ ...s, notifications: s.notifications.map(n => ({ ...n, unread: false })) }))
  const reset = () => { setState(copy(initialState)); setToast('Demo reset to the starting state') }
  const resetClock = () => { setState(s => ({ ...s, demoOffset: 0 })); setToast('Demo clock reset') }
  const activateScenario = scenario => {
    if (scenario === 'submit') submitTask('BD-203', 'Thailand health snack category is growing through modern trade and specialty retailers. Recommend a distributor-led pilot in Bangkok, validate import requirements, and focus first on dried mango and jackfruit.');
    else if (scenario === 'miss') { advanceDays(4); setToast('Deadline scenario activated: time moved forward 4 days') }
    else if (scenario === 'revision') mentorReview('BD-205', 'Revision Required', 'Please add a specific next step and a more relevant partner insight.', 70)
    else if (scenario === 'approve') mentorReview('BD-205', 'Approved', 'Clear, professional, and well targeted. Approved for your portfolio.', 88)
    else if (scenario === 'fail') setAssessment(32, false)
    else if (scenario === 'complete') { setState(s => ({ ...s, tasks: s.tasks.map(t => ['BD-203', 'BD-204', 'BD-205', 'BD-206', 'BD-207'].includes(t.id) ? { ...t, status: 'Approved', progress: 100, score: 90, deliverable: t.deliverable || 'Completed as part of the internship completion scenario.' } : t), student: { ...s.student, progress: 100, competency: 88 } })); setToast('Internship completion scenario activated') }
  }
  const value = useMemo(() => ({ state, toast, language, setLanguage, theme, toggleTheme, t, mentorService, isPremium, hasPremiumAccess, activatePremium, cancelPremium, setRole, updateTask, updateStudent, updateExperiences, addTask, submitTask, mentorReview, advanceDays, setAssessment, startApplication, completeOnboarding, addMessage, sendAssistant, clearAssistant, saveCustomization, saveScenario, markNotificationsRead, reset, resetClock, activateScenario, notify, setToast }), [state, toast, language, theme, mentorService, isPremium, t, hasPremiumAccess])
  return <AppContext.Provider value={value}>{children}{toast && <div className="toast" role="status">{toast}</div>}</AppContext.Provider>
}

export function useApp() { const value = useContext(AppContext); if (!value) throw new Error('useApp must be inside AppProvider'); return value }
