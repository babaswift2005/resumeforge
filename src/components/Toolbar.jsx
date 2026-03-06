export default function Toolbar({ onPrint, onCopyHtml, onReset, status }) {
  return (
    <div className="actions">
      {status ? <span className="pill">{status}</span> : <span className="pill">Autosaved</span>}
      <button type="button" className="btn" onClick={onCopyHtml} title="Copy HTML for your resume">
        Copy HTML
      </button>
      <button type="button" className="btn btn-primary" onClick={onPrint} title="Print or Save as PDF">
        Print / PDF
      </button>
      <button type="button" className="btn btn-danger" onClick={onReset} title="Reset resume to defaults">
        Reset
      </button>
    </div>
  )
}

