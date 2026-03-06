const KEY = 'resumeforge:v1'

export function loadResume() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function saveResume(resume) {
  try {
    localStorage.setItem(KEY, JSON.stringify(resume))
  } catch {
    // ignore
  }
}

export function clearResume() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // ignore
  }
}

