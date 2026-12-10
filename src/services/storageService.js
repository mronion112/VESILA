const STORAGE_KEY = 'vesila-demo-v1'
const copy = value => JSON.parse(JSON.stringify(value))

export function loadDemoState(initialState) {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return copy(initialState)
    const parsed = JSON.parse(saved)
    const previousSchema = Number(parsed.schemaVersion) || 0
    const customization = { ...initialState.customization, ...(parsed.customization || {}) }
    // Move older demo data onto the current four-week internship plan.
    if (((Number(parsed.schemaVersion) || 0) < 4 || Number(customization.duration) === 12) && customization.program === initialState.customization.program) {
      customization.duration = 4
      customization.roadmapTitles = initialState.customization.roadmapTitles
      customization.rubricWeights = initialState.customization.rubricWeights
    }
    const savedTasks = Array.isArray(parsed.tasks) ? parsed.tasks : []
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
    const savedPremium = { ...initialState.premium, ...(parsed.premium || {}) }
    if (savedPremium.planId === 'monthly') savedPremium.planId = 'starter'
    if (savedPremium.planId === 'quarterly') savedPremium.planId = 'professional'
    const experiences = { ...initialState.experiences, ...(parsed.experiences || {}) }
    // Older builds persisted canned mentor messages and locally scored mock interviews.
    // Remove those records so the live Gemini experience cannot present them as real AI.
    const assistantMessages = previousSchema < 5
      ? []
      : (Array.isArray(parsed.assistantMessages) ? parsed.assistantMessages : []).filter(message => ['vesi-live', 'gemini'].includes(message?.mode) && !message?.mentorUnavailable)
    if (previousSchema < 5) experiences.interviewHistory = []
    return {
      ...copy(initialState),
      ...parsed,
      tasks,
      schemaVersion: 5,
      customization,
      premium: savedPremium,
      assistantMessages,
      experiences
    }
  } catch {
    return copy(initialState)
  }
}

export function saveDemoState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) }
  catch { /* The prototype remains usable when browser storage is unavailable. */ }
}
