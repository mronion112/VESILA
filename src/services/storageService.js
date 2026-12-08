const STORAGE_KEY = 'vesila-demo-v1'
const copy = value => JSON.parse(JSON.stringify(value))

export function loadDemoState(initialState) {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return copy(initialState)
    const parsed = JSON.parse(saved)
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
    return {
      ...copy(initialState),
      ...parsed,
      tasks,
      schemaVersion: 4,
      customization,
      premium: savedPremium,
      experiences: { ...initialState.experiences, ...(parsed.experiences || {}) }
    }
  } catch {
    return copy(initialState)
  }
}

export function saveDemoState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) }
  catch { /* The prototype remains usable when browser storage is unavailable. */ }
}
