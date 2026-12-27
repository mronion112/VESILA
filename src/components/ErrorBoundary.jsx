import React from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'

/**
 * Catches unexpected render errors inside a route so one broken screen never
 * leaves the learner with a blank page. Demo data stays in LocalStorage.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('[VESILA] Screen failed to render:', error, info?.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children
    const vi = typeof document !== 'undefined' && document.documentElement.lang === 'vi'
    return (
      <div className="panel error-boundary" role="alert">
        <span className="error-boundary-icon"><AlertTriangle size={20} /></span>
        <h2>{vi ? 'Màn hình này gặp sự cố hiển thị' : 'This screen ran into a display problem'}</h2>
        <p>{vi ? 'Dữ liệu học tập của bạn vẫn được giữ nguyên. Hãy tải lại màn hình hoặc quay về trang tổng quan.' : 'Your learning data is safe. Reload this screen or return to the overview.'}</p>
        <div className="error-boundary-actions">
          <button type="button" className="button primary small" onClick={() => { this.setState({ error: null }); window.location.reload() }}>
            <RotateCcw size={14} /> {vi ? 'Tải lại' : 'Reload'}
          </button>
          <a className="button outline small" href="/app">{vi ? 'Về tổng quan' : 'Go to overview'}</a>
        </div>
      </div>
    )
  }
}
