import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const features = [
  {
    title: 'Source Account Detection',
    description: 'Rheos watches your source. The moment you publish, the engine activates. No buttons to press. No workflows to trigger.',
    tag: 'Core',
    visual: (
      <div className="relative h-40 flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ff0050] to-[#ff3370] flex items-center justify-center"
        >
          <span className="text-xl">🎵</span>
        </motion.div>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ scale: [1, 2.5], opacity: [0.3, 0] }}
            transition={{ duration: 2, delay: i * 0.7, repeat: Infinity }}
            className="absolute w-16 h-16 rounded-2xl border border-[#ff0050]/30"
          />
        ))}
      </div>
    ),
  },
  {
    title: 'Native Multi-Platform Publishing',
    description: 'Not link sharing. Not embeds. Real native uploads to each platform with proper formats, metadata, and captions.',
    tag: 'Distribution',
    visual: (
      <div className="relative h-40 flex items-center justify-center gap-3">
        {['📸', '▶️', '👤', '𝕏', '👻'].map((icon, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
            whileInView={{
              y: [0, -6, 0],
              transition: { delay: i * 0.15, duration: 2, repeat: Infinity },
            }}
            className="w-10 h-10 rounded-xl bg-white/[0.06] border border-border-subtle flex items-center justify-center text-sm"
          >
            {icon}
          </motion.div>
        ))}
      </div>
    ),
  },
  {
    title: 'Smart Retry & Recovery',
    description: 'When a distribution fails, Rheos retries with intelligent backoff. Rate limits, API hiccups, transient errors — all handled automatically.',
    tag: 'Reliability',
    visual: (
      <div className="relative h-40 flex items-center justify-center">
        <div className="flex items-center gap-2">
          {['Failed', 'Retry', 'Retry', 'Live'].map((status, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.3 }}
              viewport={{ once: true }}
              className="flex items-center gap-2"
            >
              <div className={`px-2.5 py-1 rounded-md text-[10px] font-medium ${
                status === 'Failed' ? 'bg-red-500/20 text-red-400' :
                status === 'Retry' ? 'bg-amber-500/20 text-amber-400' :
                'bg-emerald-500/20 text-emerald-400'
              }`}>
                {status}
              </div>
              {i < 3 && <span className="text-text-tertiary text-xs">→</span>}
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: 'Live Status Dashboard',
    description: 'See every post, every platform, every status — in real time. Detected, queued, distributing, live, failed, retried.',
    tag: 'Visibility',
    visual: (
      <div className="relative h-40 flex flex-col items-center justify-center gap-2">
        {['Detected', 'Queued', 'Live', 'Live', 'Retry'].map((s, i) => (
          <motion.div
            key={i}
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: '100%', opacity: 1 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-border-subtle max-w-[200px] w-full"
          >
            <div className={`w-1.5 h-1.5 rounded-full ${
              s === 'Live' ? 'bg-emerald-400' : s === 'Retry' ? 'bg-amber-400' : s === 'Detected' ? 'bg-blue-400' : 'bg-white/30'
            }`} />
            <span className="text-[10px] text-text-tertiary font-mono flex-1">platform_{i + 1}</span>
            <span className="text-[9px] text-text-tertiary">{s}</span>
          </motion.div>
        ))}
      </div>
    ),
  },
  {
    title: 'Post Link Retrieval',
    description: 'After distribution, Rheos captures the live URL for each post on each platform. One click to verify, share, or track.',
    tag: 'Tracking',
    visual: (
      <div className="relative h-40 flex items-center justify-center">
        <div className="flex flex-col gap-1.5">
          {['instagram.com/p/Cx8k...', 'youtube.com/shorts/dK3...', 'x.com/brand/status/18...'].map((url, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-border-subtle"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-[10px] text-accent/70 font-mono">{url}</span>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: 'Creator & Brand Consoles',
    description: 'Separate views for creators managing their own distribution, and brands managing distribution across multiple creators.',
    tag: 'Coming Soon',
    visual: (
      <div className="relative h-40 flex items-center justify-center gap-4">
        <motion.div
          whileHover={{ y: -3 }}
          className="p-3 rounded-xl bg-white/[0.03] border border-border-subtle text-center"
        >
          <div className="text-xl mb-1">👤</div>
          <div className="text-[9px] text-text-tertiary">Creator</div>
        </motion.div>
        <div className="text-text-tertiary text-xs">⟷</div>
        <motion.div
          whileHover={{ y: -3 }}
          className="p-3 rounded-xl bg-white/[0.03] border border-border-subtle text-center"
        >
          <div className="text-xl mb-1">🏢</div>
          <div className="text-[9px] text-text-tertiary">Brand</div>
        </motion.div>
      </div>
    ),
  },
]

export default function Features() {
  const { ref, isInView } = useScrollReveal(0.05)

  return (
    <section id="features" ref={ref} className="relative py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border-medium bg-white/[0.02] mb-6">
            <span className="text-xs font-medium text-text-tertiary tracking-wide">Features</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-text-primary leading-tight">
            Infrastructure, not just
            <br />
            <span className="text-text-tertiary">another tool</span>
          </h2>
          <p className="mt-6 text-lg text-text-secondary max-w-xl mx-auto">
            Every feature is designed around how modern creators actually work —
            not how SaaS tools wish they did.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group p-6 rounded-2xl border border-border-subtle bg-surface-card/50 hover:bg-surface-card hover:border-border-medium transition-all duration-500 overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[10px] font-medium text-accent/60 uppercase tracking-widest px-2 py-0.5 rounded-md bg-accent/[0.06]">
                  {feature.tag}
                </span>
              </div>
              {feature.visual}
              <h3 className="text-base font-semibold text-text-primary mt-4 mb-2">{feature.title}</h3>
              <p className="text-sm text-text-tertiary leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
