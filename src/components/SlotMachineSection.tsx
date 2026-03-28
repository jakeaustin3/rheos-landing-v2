import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const platformPerformance = [
  { platform: 'TikTok', views: '12K', icon: '🎵', bar: 25, color: '#ff0050' },
  { platform: 'Instagram', views: '340K', icon: '📸', bar: 85, color: '#E4405F' },
  { platform: 'YouTube', views: '89K', icon: '▶️', bar: 55, color: '#FF0000' },
  { platform: 'X', views: '1.2M', icon: '𝕏', bar: 100, color: '#FFFFFF' },
  { platform: 'Facebook', views: '67K', icon: '👤', bar: 42, color: '#1877F2' },
]

export default function SlotMachineSection() {
  const { ref, isInView } = useScrollReveal(0.1)

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-rheos-950 via-[#06060f] to-rheos-950" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/[0.06] rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/[0.05] mb-6">
              <span className="text-xs font-medium text-accent tracking-wide">The Big Idea</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-text-primary leading-tight">
              The algorithm is a
              <br />
              <span className="bg-gradient-to-r from-accent-light via-purple-300 to-accent bg-clip-text text-transparent">
                slot machine.
              </span>
            </h2>
            <p className="mt-2 text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-text-tertiary">
              Pull every lever.
            </p>
            <p className="mt-8 text-lg text-text-secondary leading-relaxed max-w-lg">
              A single piece of content can perform completely differently across
              platforms. What flops on TikTok might explode on Instagram. What
              gets buried on X might trend on YouTube.
            </p>
            <p className="mt-4 text-lg text-text-secondary leading-relaxed max-w-lg">
              Every platform is another chance to win. Rheos makes sure you
              pull every lever, every time — automatically.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -3, 0] }}
                    transition={{ delay: i * 0.2, duration: 1.5, repeat: Infinity }}
                    className="w-6 h-6 rounded-full border-2 border-rheos-950 flex items-center justify-center text-[8px]"
                    style={{ backgroundColor: `${platformPerformance[i].color}30` }}
                  >
                    {platformPerformance[i].icon}
                  </motion.div>
                ))}
              </div>
              <span className="text-sm text-text-tertiary">5 platforms. 5 chances. 1 post.</span>
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative p-6 rounded-2xl border border-border-subtle bg-surface-card/80 backdrop-blur-sm">
              <div className="text-xs text-text-tertiary mb-1 font-mono">Same post. Different results.</div>
              <div className="text-[10px] text-text-tertiary mb-6">"How to scale your brand in 2026" — posted 24h ago</div>

              <div className="space-y-4">
                {platformPerformance.map((p, index) => (
                  <motion.div
                    key={p.platform}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0"
                      style={{ backgroundColor: `${p.color}15` }}>
                      {p.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-text-secondary">{p.platform}</span>
                        <span className="text-xs font-semibold text-text-primary">{p.views} views</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/[0.04] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${p.bar}%` } : {}}
                          transition={{ delay: 0.6 + index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${p.color}60, ${p.color})`,
                            boxShadow: `0 0 12px ${p.color}30`,
                          }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-border-subtle">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-text-tertiary">Combined reach</div>
                    <div className="text-xl font-semibold text-text-primary">1.71M views</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-text-tertiary">If only TikTok</div>
                    <div className="text-xl font-semibold text-text-tertiary line-through">12K views</div>
                  </div>
                </div>
                <div className="mt-3 text-center">
                  <span className="text-sm font-semibold bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent">
                    142x more reach with Rheos
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
