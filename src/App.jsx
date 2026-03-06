import { useEffect, useMemo, useState } from 'react'
import Toolbar from './components/Toolbar.jsx'
import ResumeForm from './components/ResumeForm.jsx'
import ResumePreview from './components/ResumePreview.jsx'
import { defaultResume } from './utils/defaultResume.js'
import { clearResume, loadResume, saveResume } from './utils/storage.js'
import { buildResumeHtml } from './utils/exportHtml.js'

function safeResume(value) {
  if (!value || typeof value !== 'object') return defaultResume()
  return {
    ...defaultResume(),
    ...value,
    personal: { ...defaultResume().personal, ...(value.personal || {}) },
    skills: Array.isArray(value.skills) ? value.skills : defaultResume().skills,
    education: Array.isArray(value.education) ? value.education : defaultResume().education,
    experience: Array.isArray(value.experience) ? value.experience : defaultResume().experience,
  }
}

export default function App() {
  const [resume, setResume] = useState(() => safeResume(loadResume()))
  const [toast, setToast] = useState('')

  useEffect(() => {
    saveResume(resume)
  }, [resume])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(t)
  }, [toast])

  const onPrint = () => {
    window.print()
  }

  const html = useMemo(() => buildResumeHtml(resume), [resume])

  const onCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(html)
      setToast('Copied HTML to clipboard.')
    } catch {
      setToast('Copy failed. Your browser may block clipboard access.')
    }
  }

  const onReset = () => {
    const ok = window.confirm('Reset resume to the default template? This will clear your saved data.')
    if (!ok) return
    clearResume()
    setResume(defaultResume())
    setToast('Reset complete.')
  }

  return (
    <div className="app">
      <div className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <h1>ResumeForge</h1>
            <small>by Baba Swift</small>
          </div>
          <Toolbar onPrint={onPrint} onCopyHtml={onCopyHtml} onReset={onReset} />
        </div>
      </div>

      <div className="layout">
        <div className="panel formPanel">
          <div className="panel-header">
            <div>
              <h2>Resume details</h2>
              <p>Fill the form — the preview updates instantly.</p>
            </div>
          </div>
          <ResumeForm resume={resume} onChange={setResume} />
        </div>

        <div className="panel previewPanel">
          <div className="panel-header">
            <div>
              <h2>Live preview</h2>
              <p>Print to save as PDF (one page).</p>
            </div>
          </div>
          <ResumePreview resume={resume} />
        </div>
      </div>

      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  )
}

