export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">About Me</h2>
        <p className="text-indigo-400 text-center mb-16 text-sm tracking-widest uppercase">Who I am</p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Avatar placeholder */}
          <div className="flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center shadow-2xl shadow-indigo-600/30">
                <span className="text-8xl">👨‍💻</span>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-indigo-500/30 rounded-2xl -z-10" />
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-6">
            <p className="text-slate-300 text-lg leading-relaxed">
              Hi! I&apos;m Alex, a full-stack developer with 5+ years of experience building scalable web
              applications. I&apos;m passionate about clean code, great UX, and the intersection of design
              and engineering.
            </p>
            <p className="text-slate-400 leading-relaxed">
              When I&apos;m not coding, you&apos;ll find me hiking, reading about distributed systems, or
              contributing to open-source projects. I love working on products that solve real problems
              for real people.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { label: 'Location', value: 'San Francisco, CA' },
                { label: 'Experience', value: '5+ Years' },
                { label: 'Availability', value: 'Open to work' },
                { label: 'Focus', value: 'Web & Mobile' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                  <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">{label}</p>
                  <p className="text-white font-medium">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
