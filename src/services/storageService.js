const STORAGE_KEY = 'vesila-demo-v1'
const copy = value => JSON.parse(JSON.stringify(value))

export function loadDemoState(initialState) {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return copy(initialState)
    const parsed = JSON.parse(saved)
    const customization = { ...initialState.customization, ...(parsed.customization || {}) }
    // Existing demo saves used a four-week sample. Upgrade that sample to the requested 12-week program.
    if (!parsed.schemaVersion && customization.program === initialState.customization.program && Number(customization.duration) === 4) {
      customization.duration = 12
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
    return {
      ...copy(initialState),
      ...parsed,
      tasks,
      schemaVersion: 3,
      customization,
      premium: { ...initialState.premium, ...(parsed.premium || {}) },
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
