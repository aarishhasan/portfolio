const skillGroups = [
  {
    category: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Vue.js', level: 75 },
    ],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Python / FastAPI', level: 82 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'Redis', level: 70 },
    ],
  },
  {
    category: 'DevOps & Tools',
    icon: '🛠️',
    skills: [
      { name: 'Docker / K8s', level: 78 },
      { name: 'AWS / GCP', level: 75 },
      { name: 'CI/CD (GitHub Actions)', level: 85 },
      { name: 'Git', level: 95 },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">Skills</h2>
        <p className="text-indigo-400 text-center mb-16 text-sm tracking-widest uppercase">
          What I work with
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map(({ category, icon, skills }) => (
            <div
              key={category}
              className="bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-indigo-500/40 transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{icon}</span>
                <h3 className="text-xl font-semibold text-white">{category}</h3>
              </div>
              <div className="space-y-5">
                {skills.map(({ name, level }) => (
                  <div key={name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300 text-sm font-medium">{name}</span>
                      <span className="text-indigo-400 text-sm font-medium">{level}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"
                        style={{ width: `${level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
