function rid() {
  return crypto.randomUUID()
}

function splitLines(text) {
  return String(text || '')
    .split('\n')
    .map(s => s.trim())
    .filter(Boolean)
}

function joinLines(arr) {
  return Array.isArray(arr) ? arr.join('\n') : ''
}

function Field({ label, hint, children }) {
  return (
    <div className="field">
      <label>
        {label} {hint ? <span className="subtle">({hint})</span> : null}
      </label>
      {children}
    </div>
  )
}

export default function ResumeForm({ resume, onChange }) {
  const p = resume.personal || {}

  const setPersonal = (key, value) => {
    onChange({
      ...resume,
      personal: { ...p, [key]: value },
    })
  }

  const setSkillsText = value => {
    const skills = value
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
    onChange({ ...resume, skills })
  }

  const addEducation = () => {
    const education = Array.isArray(resume.education) ? resume.education : []
    onChange({
      ...resume,
      education: [
        ...education,
        { id: rid(), school: '', degree: '', location: '', start: '', end: '', details: [] },
      ],
    })
  }

  const addExperience = () => {
    const experience = Array.isArray(resume.experience) ? resume.experience : []
    onChange({
      ...resume,
      experience: [
        ...experience,
        { id: rid(), company: '', role: '', location: '', start: '', end: '', bullets: [] },
      ],
    })
  }

  const updateEdu = (id, patch) => {
    const education = (resume.education || []).map(e => (e.id === id ? { ...e, ...patch } : e))
    onChange({ ...resume, education })
  }

  const updateExp = (id, patch) => {
    const experience = (resume.experience || []).map(e => (e.id === id ? { ...e, ...patch } : e))
    onChange({ ...resume, experience })
  }

  const removeEdu = id => {
    onChange({ ...resume, education: (resume.education || []).filter(e => e.id !== id) })
  }

  const removeExp = id => {
    onChange({ ...resume, experience: (resume.experience || []).filter(e => e.id !== id) })
  }

  const skillsText = Array.isArray(resume.skills) ? resume.skills.join(', ') : ''

  return (
    <div className="panel-body">
      <div className="grid">
        <Field label="Full name">
          <input value={p.fullName || ''} onChange={e => setPersonal('fullName', e.target.value)} />
        </Field>
        <Field label="Headline" hint="short role line">
          <input value={p.headline || ''} onChange={e => setPersonal('headline', e.target.value)} />
        </Field>

        <Field label="Email">
          <input value={p.email || ''} onChange={e => setPersonal('email', e.target.value)} />
        </Field>
        <Field label="Phone">
          <input value={p.phone || ''} onChange={e => setPersonal('phone', e.target.value)} />
        </Field>

        <Field label="Location" hint="City, Country">
          <input value={p.location || ''} onChange={e => setPersonal('location', e.target.value)} />
        </Field>
        <Field label="Website" hint="https://...">
          <input value={p.website || ''} onChange={e => setPersonal('website', e.target.value)} />
        </Field>

        <Field label="LinkedIn" hint="profile URL">
          <input value={p.linkedin || ''} onChange={e => setPersonal('linkedin', e.target.value)} />
        </Field>
        <Field label="GitHub" hint="profile URL">
          <input value={p.github || ''} onChange={e => setPersonal('github', e.target.value)} />
        </Field>
      </div>

      <div className="section">
        <div className="row">
          <h3>Summary</h3>
          <span className="subtle">Keep it 2–4 lines</span>
        </div>
        <textarea
          value={resume.summary || ''}
          onChange={e => onChange({ ...resume, summary: e.target.value })}
        />
      </div>

      <div className="section">
        <div className="row">
          <h3>Skills</h3>
          <span className="subtle">Comma-separated</span>
        </div>
        <input value={skillsText} onChange={e => setSkillsText(e.target.value)} placeholder="React, Node.js, SQL..." />
      </div>

      <div className="section">
        <div className="row">
          <h3>Experience</h3>
          <button type="button" className="iconBtn" onClick={addExperience}>
            + Add
          </button>
        </div>
        {(resume.experience || []).map((e, idx) => (
          <div className="itemCard" key={e.id}>
            <div className="itemCardTop">
              <div className="itemTitle">Experience #{idx + 1}</div>
              <button type="button" className="iconBtn iconBtnDanger" onClick={() => removeExp(e.id)}>
                Remove
              </button>
            </div>
            <div className="grid">
              <Field label="Company">
                <input value={e.company || ''} onChange={ev => updateExp(e.id, { company: ev.target.value })} />
              </Field>
              <Field label="Role">
                <input value={e.role || ''} onChange={ev => updateExp(e.id, { role: ev.target.value })} />
              </Field>
              <Field label="Start">
                <input value={e.start || ''} onChange={ev => updateExp(e.id, { start: ev.target.value })} />
              </Field>
              <Field label="End">
                <input value={e.end || ''} onChange={ev => updateExp(e.id, { end: ev.target.value })} />
              </Field>
              <Field label="Location">
                <input value={e.location || ''} onChange={ev => updateExp(e.id, { location: ev.target.value })} />
              </Field>
              <div />
            </div>
            <Field label="Bullets" hint="one per line">
              <textarea
                value={joinLines(e.bullets)}
                onChange={ev => updateExp(e.id, { bullets: splitLines(ev.target.value) })}
                placeholder="Shipped feature X...\nImproved metric Y...\nCollaborated with..."
              />
            </Field>
          </div>
        ))}
      </div>

      <div className="section">
        <div className="row">
          <h3>Education</h3>
          <button type="button" className="iconBtn" onClick={addEducation}>
            + Add
          </button>
        </div>
        {(resume.education || []).map((e, idx) => (
          <div className="itemCard" key={e.id}>
            <div className="itemCardTop">
              <div className="itemTitle">Education #{idx + 1}</div>
              <button type="button" className="iconBtn iconBtnDanger" onClick={() => removeEdu(e.id)}>
                Remove
              </button>
            </div>
            <div className="grid">
              <Field label="School">
                <input value={e.school || ''} onChange={ev => updateEdu(e.id, { school: ev.target.value })} />
              </Field>
              <Field label="Degree">
                <input value={e.degree || ''} onChange={ev => updateEdu(e.id, { degree: ev.target.value })} />
              </Field>
              <Field label="Start">
                <input value={e.start || ''} onChange={ev => updateEdu(e.id, { start: ev.target.value })} />
              </Field>
              <Field label="End">
                <input value={e.end || ''} onChange={ev => updateEdu(e.id, { end: ev.target.value })} />
              </Field>
              <Field label="Location">
                <input value={e.location || ''} onChange={ev => updateEdu(e.id, { location: ev.target.value })} />
              </Field>
              <div />
            </div>
            <Field label="Details" hint="one per line (optional)">
              <textarea
                value={joinLines(e.details)}
                onChange={ev => updateEdu(e.id, { details: splitLines(ev.target.value) })}
                placeholder="Honors...\nRelevant coursework...\nActivities..."
              />
            </Field>
          </div>
        ))}
      </div>

      <p className="subtle" style={{ marginTop: 14 }}>
        Tip: keep the preview to one page by using short bullets and a tight summary.
      </p>
    </div>
  )
}

