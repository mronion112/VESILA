const STORAGE_KEY = 'vesila-demo-v1'
const copy = value => JSON.parse(JSON.stringify(value))
const isObject = value => Boolean(value) && typeof value === 'object' && !Array.isArray(value)
const asObject = value => isObject(value) ? value : {}
const asArray = value => Array.isArray(value) ? value.filter(item => item !== null && item !== undefined) : []
const ROLES = ['Student', 'Mentor', 'Organization', 'Admin']

export function loadDemoState(initialState) {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return copy(initialState)
    const parsed = JSON.parse(saved)
    if (!isObject(parsed)) return copy(initialState)
    const previousSchema = Number(parsed.schemaVersion) || 0
    const customization = { ...initialState.customization, ...asObject(parsed.customization) }
    // Move older demo data onto the current four-week internship plan.
    if (((Number(parsed.schemaVersion) || 0) < 4 || Number(customization.duration) === 12) && customization.program === initialState.customization.program) {
      customization.duration = 4
      customization.roadmapTitles = initialState.customization.roadmapTitles
      customization.rubricWeights = initialState.customization.rubricWeights
    }
    const savedTasks = asArray(parsed.tasks).filter(task => isObject(task) && typeof task.id === 'string' && task.id.trim())
    const initialTaskIds = new Set(initialState.tasks.map(task => task.id))
    const tasks = [
      ...initialState.tasks.map(initialTask => {
        const savedTask = savedTasks.find(task => task.id === initialTask.id)
        if (!savedTask) return copy(initialTask)
        return {
          ...copy(initialTask),
          ...savedTask,
          rubricScores: savedTask.rubricScores || initialTask.rubricScores,
          ...(initialTask.rubricScores && !savedTask.rubricScores
            ? { score: initialTask.score, rubricTotal: initialTask.rubricTotal }
            : {})
        }
      }),
      ...savedTasks.filter(task => !initialTaskIds.has(task.id))
    ]
    const savedPremium = { ...initialState.premium, ...asObject(parsed.premium) }
    if (savedPremium.planId === 'monthly') savedPremium.planId = 'starter'
    if (savedPremium.planId === 'quarterly') savedPremium.planId = 'professional'
    const experiences = { ...initialState.experiences, ...asObject(parsed.experiences) }
    // Older builds persisted canned mentor messages and locally scored mock interviews.
    // Remove those records so the live Gemini experience cannot present them as real AI.
    const assistantMessages = previousSchema < 5
      ? []
      : (Array.isArray(parsed.assistantMessages) ? parsed.assistantMessages : []).filter(message => ['vesi-live', 'gemini'].includes(message?.mode) && !message?.mentorUnavailable)
    if (previousSchema < 5) experiences.interviewHistory = []
    // Overlay only known, validated fields so malformed or outdated browser data
    // can never replace a required object or array with the wrong shape.
    const base = copy(initialState)
    const result = {
      ...base,
      role: ROLES.includes(parsed.role) ? parsed.role : base.role,
      demoTime: typeof parsed.demoTime === 'string' ? parsed.demoTime : base.demoTime,
      demoOffset: Number.isFinite(Number(parsed.demoOffset)) ? Math.max(0, Math.round(Number(parsed.demoOffset))) : 0,
      student: { ...base.student, ...asObject(parsed.student) },
      assessment: { ...base.assessment, ...asObject(parsed.assessment) },
      users: Array.isArray(parsed.users) ? asArray(parsed.users).filter(isObject) : base.users,
      notifications: Array.isArray(parsed.notifications) ? asArray(parsed.notifications).filter(isObject) : base.notifications,
      activity: Array.isArray(parsed.activity) ? asArray(parsed.activity).filter(isObject) : base.activity,
      messages: Array.isArray(parsed.messages) ? asArray(parsed.messages).filter(isObject) : base.messages,
      scenarioResponses: asObject(parsed.scenarioResponses),
      tasks,
      schemaVersion: 5,
      customization,
      premium: savedPremium,
      assistantMessages,
      experiences
    }
    return result
  } catch {
    return copy(initialState)
  }
}

export function saveDemoState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) }
  catch { /* The prototype remains usable when browser storage is unavailable. */ }
}
