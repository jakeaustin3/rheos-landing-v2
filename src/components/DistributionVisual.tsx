import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const platforms = [
  { name: 'Instagram', color: '#E4405F', icon: '📸', status: 'Live' },
  { name: 'YouTube', color: '#FF0000', icon: '▶️', status: 'Live' },
  { name: 'Facebook', color: '#1877F2', icon: '👤', status: 'Queued' },
  { name: 'X', color: '#FFFFFF', icon: '𝕏', status: 'Live' },
  { name: 'Snapchat', color: '#FFFC00', icon: '👻', status: 'Detected' },
]

const statusColors: Record<string, string> = {
  Live: 'bg-emerald-500/20 text-emerald-400',
  Queued: 'bg-amber-500/20 text-amber-400',
  Detected: 'bg-blue-500/20 text-blue-400',
  Retry: 'bg-orange-500/20 text-orange-400',
}

export default function DistributionVisual() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % platforms.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full rounded-2xl border border-border-subtle bg-surface-card/80 backdrop-blur-xl p-1 shadow-2xl shadow-black/40">
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border-subtle">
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
        <div className="w-[54px]" />
      </div>

      {/* Dashboard content */}
      <div className="p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.2fr] gap-6 items-center">
          {/* Source */}
          <div className="flex flex-col items-center gap-4">
            <div className="text-xs font-medium text-text-tertiary uppercase tracking-wider">Source Account</div>
            <motion.div
              animate={{ boxShadow: ['0 0 0 0 rgba(255,0,80,0)', '0 0 30px 4px rgba(255,0,80,0.15)', '0 0 0 0 rgba(255,0,80,0)'] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#ff0050] to-[#ff3370] flex items-center justify-center text-3xl shadow-lg"
            >
              <span className="text-2xl">🎵</span>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-surface-card flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="white"><path d="M2 5L4.5 7.5L8 3" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>
              </div>
            </motion.div>
            <div>
              <div className="text-sm font-medium text-text-primary">TikTok</div>
              <div className="text-xs text-text-tertiary">@yourbrand</div>
            </div>
            <div className="mt-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-border-subtle">
              <div className="text-[10px] text-text-tertiary uppercase tracking-wider mb-1">New Post Detected</div>
              <div className="text-xs text-text-secondary">How to scale your brand in 2026</div>
              <div className="text-[10px] text-text-tertiary mt-1">3 min ago</div>
            </div>
          </div>

          {/* Flow center */}
          <div className="hidden lg:flex flex-col items-center gap-3 px-4">
            <div className="text-[10px] font-medium text-accent uppercase tracking-widest">Rheos Engine</div>
            <div className="relative w-16 h-16 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-1 rounded-lg border border-dashed border-accent/30"
              />
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2L10 18M2 10L18 10M4 4L16 16M16 4L4 16" stroke="rgb(99,102,241)" strokeWidth="1" strokeLinecap="round" opacity="0.6"/>
                <circle cx="10" cy="10" r="3" fill="rgb(99,102,241)" opacity="0.8"/>
              </svg>
            </div>
            {['Detect', 'Normalize', 'Queue', 'Distribute'].map((step, i) => (
              <motion.div
                key={step}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
                className="flex items-center gap-2"
              >
                <div className="w-1 h-1 rounded-full bg-accent" />
                <span className="text-[10px] text-accent/70 font-mono">{step}</span>
              </motion.div>
            ))}
          </div>

          {/* Destinations */}
          <div className="flex flex-col gap-2.5">
            <div className="text-xs font-medium text-text-tertiary uppercase tracking-wider text-center mb-1">Distribution Targets</div>
            {platforms.map((platform, index) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-500 ${
                  index === activeIndex
                    ? 'border-accent/30 bg-accent/[0.04] shadow-[0_0_20px_rgba(99,102,241,0.06)]'
                    : 'border-border-subtle bg-white/[0.02]'
                }`}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-sm shrink-0"
                  style={{ backgroundColor: `${platform.color}15` }}
                >
                  {platform.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-text-primary">{platform.name}</div>
                  <div className="text-[10px] text-text-tertiary font-mono truncate">
                    /{platform.name.toLowerCase()}/post/38vk2...
                  </div>
                </div>
                <div className={`px-2 py-0.5 rounded-md text-[10px] font-medium ${statusColors[platform.status]}`}>
                  {platform.status}
                </div>
                {index === activeIndex && (
                  <motion.div
                    layoutId="activePulse"
                    className="w-2 h-2 rounded-full bg-accent"
                    animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom stats */}
        <div className="mt-6 pt-5 border-t border-border-subtle grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Posts Detected', value: '1,247', trend: '+23 today' },
            { label: 'Distributed', value: '6,108', trend: '4.9x multiply' },
            { label: 'Success Rate', value: '99.2%', trend: 'Last 30d' },
            { label: 'Avg. Latency', value: '< 4s', trend: 'Post to live' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-lg sm:text-xl font-semibold text-text-primary">{stat.value}</div>
              <div className="text-[10px] text-text-tertiary mt-0.5">{stat.label}</div>
              <div className="text-[9px] text-accent/60 mt-0.5">{stat.trend}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
