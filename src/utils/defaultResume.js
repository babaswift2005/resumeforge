function rid() {
  return crypto.randomUUID()
}

export function defaultResume() {
  return {
    personal: {
      fullName: 'Your Name',
      headline: 'Role / Headline (e.g., Full-Stack Developer)',
      email: '',
      phone: '',
      location: '',
      website: '',
      linkedin: '',
      github: '',
    },
    summary:
      'Write 2–4 lines that summarize your strengths, impact, and what roles you want. Keep it clear and measurable.',
    skills: ['JavaScript', 'React', 'Node.js', 'HTML', 'CSS'],
    education: [
      {
        id: rid(),
        school: 'Your University',
        degree: 'B.Sc. in Computer Science',
        location: 'City, Country',
        start: '2022',
        end: '2026',
        details: ['Relevant coursework: Data Structures, Web Development'],
      },
    ],
    experience: [
      {
        id: rid(),
        company: 'Company Name',
        role: 'Software Engineer Intern',
        location: 'Remote',
        start: 'Jun 2025',
        end: 'Aug 2025',
        bullets: [
          'Built a feature that improved a key metric by 20% by optimizing API calls and caching.',
          'Collaborated with designers and engineers to ship improvements weekly.',
        ],
      },
    ],
  }
}

