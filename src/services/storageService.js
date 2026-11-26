const STORAGE_KEY = 'vesila-demo-v1'
const copy = value => JSON.parse(JSON.stringify(value))

export function loadDemoState(initialState) {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? { ...copy(initialState), ...JSON.parse(saved) } : copy(initialState)
  } catch {
    return copy(initialState)
  }
}

export function saveDemoState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) }
  catch { /* The prototype remains usable when browser storage is unavailable. */ }
}
