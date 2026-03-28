import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const connectedAccounts = [
  { name: 'TikTok', handle: '@yourbrand', role: 'Source', color: '#ff0050', icon: '🎵' },
  { name: 'Instagram', handle: '@yourbrand', role: 'Target', color: '#E4405F', icon: '📸' },
  { name: 'YouTube', handle: '@YourBrand', role: 'Target', color: '#FF0000', icon: '▶️' },
  { name: 'X', handle: '@yourbrand', role: 'Target', color: '#FFFFFF', icon: '𝕏' },
  { name: 'Facebook', handle: 'Your Brand', role: 'Target', color: '#1877F2', icon: '👤' },
]

const recentPosts = [
  { title: 'How to scale your brand in 2026', time: '3h ago', platforms: 5, status: 'All Live', statusColor: 'text-emerald-400' },
  { title: '5 mistakes creators make with...', time: '6h ago', platforms: 5, status: 'All Live', statusColor: 'text-emerald-400' },
  { title: 'Behind the scenes of our latest...', time: '12h ago', platforms: 5, status: '4/5 Live', statusColor: 'text-amber-400' },
  { title: 'The future of content distribution', time: '1d ago', platforms: 5, status: 'All Live', statusColor: 'text-emerald-400' },
]

export default function DashboardShowcase() {
  const { ref, isInView } = useScrollReveal(0.1)

  return (
    <section ref={ref} className="relative py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border-medium bg-white/[0.02] mb-6">
            <span className="text-xs font-medium text-text-tertiary tracking-wide">Product</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-text-primary leading-tight">
            Full visibility.
            <br />
            <span className="text-text-tertiary">Total control.</span>
          </h2>
          <p className="mt-6 text-lg text-text-secondary max-w-xl mx-auto">
            The Rheos dashboard gives you a single pane of glass across every platform,
            every post, and every distribution.
          </p>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-6xl mx-auto"
        >
          <div className="rounded-2xl border border-border-subtle bg-surface-card/80 backdrop-blur-xl shadow-2xl shadow-black/40 overflow-hidden">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-5 py-3.5 border-b border-border-subtle bg-white/[0.01]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-white/10" />
                <div className="w-3 h-3 rounded-full bg-white/10" />
                <div className="w-3 h-3 rounded-full bg-white/10" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-md bg-white/[0.04] border border-border-subtle text-xs text-text-tertiary font-mono">
                  app.rheos.io/dashboard
                </div>
              </div>
            </div>

            <div className="flex">
              {/* Sidebar */}
              <div className="hidden md:block w-56 border-r border-border-subtle p-4 shrink-0">
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent to-accent-light flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8L8 3L13 8L8 13L3 8Z" fill="white" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-text-primary">Rheos</span>
                </div>
                {[
                  { label: 'Dashboard', active: true },
                  { label: 'Posts', active: false },
                  { label: 'Accounts', active: false },
                  { label: 'Campaigns', active: false },
                  { label: 'Analytics', active: false },
                  { label: 'Settings', active: false },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`px-3 py-2 rounded-lg text-sm mb-1 ${
                      item.active
                        ? 'bg-accent/10 text-accent font-medium'
                        : 'text-text-tertiary hover:text-text-secondary'
                    }`}
                  >
                    {item.label}
                  </div>
                ))}
              </div>

              {/* Main content */}
              <div className="flex-1 p-6">
                {/* Stats row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: 'Posts Today', value: '7', change: '+3' },
                    { label: 'Distributed', value: '35', change: '5x' },
                    { label: 'Success Rate', value: '97.1%', change: '' },
                    { label: 'Pending', value: '2', change: '' },
                  ].map((stat) => (
                    <div key={stat.label} className="p-4 rounded-xl border border-border-subtle bg-white/[0.01]">
                      <div className="text-xs text-text-tertiary mb-1">{stat.label}</div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-semibold text-text-primary">{stat.value}</span>
                        {stat.change && (
                          <span className="text-[10px] text-accent">{stat.change}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Two columns */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6">
                  {/* Recent posts */}
                  <div>
                    <div className="text-sm font-medium text-text-primary mb-3">Recent Distributions</div>
                    <div className="space-y-2">
                      {recentPosts.map((post, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.5 + i * 0.08 }}
                          className="flex items-center gap-4 p-3 rounded-xl border border-border-subtle bg-white/[0.01] hover:bg-white/[0.02] transition-colors"
                        >
                          <div className="w-10 h-10 rounded-lg bg-white/[0.04] flex items-center justify-center text-lg shrink-0">
                            📹
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm text-text-primary truncate">{post.title}</div>
                            <div className="text-[10px] text-text-tertiary">{post.time} · {post.platforms} platforms</div>
                          </div>
                          <span className={`text-xs font-medium ${post.statusColor} shrink-0`}>
                            {post.status}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Connected accounts */}
                  <div className="w-full lg:w-64">
                    <div className="text-sm font-medium text-text-primary mb-3">Connected Accounts</div>
                    <div className="space-y-2">
                      {connectedAccounts.map((acc, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0 }}
                          animate={isInView ? { opacity: 1 } : {}}
                          transition={{ delay: 0.6 + i * 0.06 }}
                          className="flex items-center gap-3 p-2.5 rounded-xl border border-border-subtle bg-white/[0.01]"
                        >
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                            style={{ backgroundColor: `${acc.color}15` }}>
                            {acc.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs text-text-primary">{acc.name}</div>
                            <div className="text-[10px] text-text-tertiary truncate">{acc.handle}</div>
                          </div>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-md ${
                            acc.role === 'Source'
                              ? 'bg-accent/10 text-accent'
                              : 'bg-white/[0.04] text-text-tertiary'
                          }`}>
                            {acc.role}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
