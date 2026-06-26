const projects = [
  {
    title: 'Taskflow',
    description:
      'A real-time project management app with drag-and-drop kanban boards, team collaboration, and Slack integration.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'WebSockets'],
    emoji: '📋',
    gradient: 'from-indigo-600 to-blue-600',
  },
  {
    title: 'ShopSmart',
    description:
      'E-commerce platform with AI-powered product recommendations, stripe payments, and an admin dashboard.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    emoji: '🛒',
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    title: 'WeatherNow',
    description:
      'Minimalist weather app with interactive maps, hourly forecasts, and severe weather push notifications.',
    tags: ['Vue.js', 'FastAPI', 'Redis', 'PWA'],
    emoji: '🌤️',
    gradient: 'from-sky-600 to-teal-600',
  },
  {
    title: 'DevMetrics',
    description:
      'Developer productivity dashboard that aggregates GitHub, Jira, and linear data into a unified view.',
    tags: ['Next.js', 'GraphQL', 'Tailwind', 'OAuth'],
    emoji: '📊',
    gradient: 'from-amber-600 to-orange-600',
  },
  {
    title: 'OpenChat',
    description:
      'Open-source chat platform with end-to-end encryption, file sharing, and self-hosting support.',
    tags: ['React', 'Go', 'WebRTC', 'Docker'],
    emoji: '💬',
    gradient: 'from-emerald-600 to-green-600',
  },
  {
    title: 'PortfolioGen',
    description:
      'CLI tool that generates a beautiful, deployable personal portfolio site from a simple YAML config file.',
    tags: ['Node.js', 'Handlebars', 'Tailwind', 'CLI'],
    emoji: '🚀',
    gradient: 'from-rose-600 to-red-600',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">Projects</h2>
        <p className="text-indigo-400 text-center mb-16 text-sm tracking-widest uppercase">
          Things I&apos;ve built
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(({ title, description, tags, emoji, gradient }) => (
            <div
              key={title}
              className="group bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-slate-600 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Card header */}
              <div className={`h-32 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                <span className="text-5xl">{emoji}</span>
              </div>

              <div className="p-6">
                <h3 className="text-white font-semibold text-xl mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{description}</p>

                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 bg-slate-700/60 text-slate-300 rounded-full border border-slate-600/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
