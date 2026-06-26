'use client'

import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    await new Promise((r) => setTimeout(r, 1000))
    setStatus('sent')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">Contact</h2>
        <p className="text-indigo-400 text-center mb-16 text-sm tracking-widest uppercase">
          Get in touch
        </p>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">Let&apos;s work together</h3>
              <p className="text-slate-400 leading-relaxed">
                Have a project in mind or just want to say hi? My inbox is always open.
                I&apos;ll get back to you within 24 hours.
              </p>
            </div>

            {[
              { icon: '📧', label: 'Email', value: 'alex@example.com' },
              { icon: '🐙', label: 'GitHub', value: 'github.com/alexmorgan' },
              { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/alexmorgan' },
            ].map(({ icon, label, value }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-xl border border-slate-700/50 shrink-0">
                  {icon}
                </div>
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-wider">{label}</p>
                  <p className="text-slate-300 font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {status === 'sent' ? (
              <div className="bg-emerald-900/30 border border-emerald-700/50 rounded-2xl p-8 text-center">
                <div className="text-4xl mb-3">✅</div>
                <h3 className="text-white font-semibold text-xl mb-2">Message sent!</h3>
                <p className="text-slate-400">Thanks for reaching out. I&apos;ll reply soon.</p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-4 text-indigo-400 hover:text-indigo-300 text-sm underline"
                >
                  Send another
                </button>
              </div>
            ) : (
              <>
                <div>
                  <label className="block text-slate-400 text-sm mb-1.5" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-1.5" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-1.5" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-indigo-600/20"
                >
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </button>
              </>
            )}
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-24 pt-8 border-t border-slate-800">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Alex Morgan — Built with Next.js & Tailwind CSS
        </p>
      </div>
    </section>
  )
}
