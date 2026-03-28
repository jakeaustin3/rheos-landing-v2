import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const traditional = [
  { text: 'Download from source platform', icon: '↓' },
  { text: 'Re-edit for each destination', icon: '✂️' },
  { text: 'Upload one platform at a time', icon: '⬆️' },
  { text: 'Write captions per platform', icon: '✏️' },
  { text: 'Track posts across tabs', icon: '📋' },
  { text: 'Fix failures manually', icon: '🔧' },
]

const rheos = [
  { text: 'Post to your source account', icon: '✓' },
  { text: 'Rheos detects automatically', icon: '✓' },
  { text: 'Native distribution everywhere', icon: '✓' },
  { text: 'Captions adapted per platform', icon: '✓' },
  { text: 'Unified dashboard tracking', icon: '✓' },
  { text: 'Auto-retry with smart recovery', icon: '✓' },
]

export default function ComparisonSection() {
  const { ref, isInView } = useScrollReveal(0.1)

  return (
    <section ref={ref} className="relative py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-text-primary leading-tight">
            The old way vs.
            <span className="bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent"> Rheos</span>
          </h2>
          <p className="mt-6 text-lg text-text-secondary max-w-xl mx-auto">
            One is a workflow. The other is a system.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Traditional */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative p-8 rounded-2xl border border-border-subtle bg-white/[0.01] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/[0.02] to-transparent pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center text-lg">
                  ✕
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">Traditional Workflow</h3>
                  <p className="text-xs text-text-tertiary">Manual, repetitive, fragile</p>
                </div>
              </div>
              <div className="space-y-3">
                {traditional.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.06, duration: 0.4 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-border-subtle"
                  >
                    <span className="text-sm shrink-0 w-6 text-center">{item.icon}</span>
                    <span className="text-sm text-text-secondary">{item.text}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-border-subtle flex items-center gap-3">
                <div className="text-3xl font-semibold text-red-400/80">~45 min</div>
                <div className="text-xs text-text-tertiary">per post, per batch<br />of 5 platforms</div>
              </div>
            </div>
          </motion.div>

          {/* Rheos */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative p-8 rounded-2xl border border-accent/20 bg-accent/[0.02] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.04] to-transparent pointer-events-none" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/[0.06] rounded-full blur-[60px] pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8L8 3L13 8L8 13L3 8Z" fill="rgb(99,102,241)" />
                    <path d="M6 8L8 6L10 8L8 10L6 8Z" fill="rgba(99,102,241,0.4)" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">With Rheos</h3>
                  <p className="text-xs text-accent/60">Automated, native, reliable</p>
                </div>
              </div>
              <div className="space-y-3">
                {rheos.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.06, duration: 0.4 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-accent/[0.03] border border-accent/10"
                  >
                    <div className="w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-sm text-text-primary">{item.text}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-accent/10 flex items-center gap-3">
                <div className="text-3xl font-semibold text-accent">&lt; 5 sec</div>
                <div className="text-xs text-text-tertiary">post to live<br />across all platforms</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
