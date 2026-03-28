import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const stages = [
  {
    id: 'detect',
    title: 'Detect',
    description: 'Rheos monitors your source account. The moment you post, we know.',
    detail: 'Webhook-driven detection with sub-second awareness. No polling. No delays.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
  {
    id: 'normalize',
    title: 'Normalize',
    description: 'Content is processed and adapted for each destination platform.',
    detail: 'Aspect ratios, captions, hashtags, and metadata — all handled automatically.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: 'queue',
    title: 'Queue',
    description: 'Intelligent queuing ensures optimal timing per platform.',
    detail: 'Rate-limit aware. Platform-specific scheduling. Zero throttling.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M4 6h16M4 12h16M4 18h10" />
      </svg>
    ),
  },
  {
    id: 'distribute',
    title: 'Distribute',
    description: 'Native uploads to every connected platform simultaneously.',
    detail: 'Not link sharing. Not embeds. Real, native posts on every platform.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M12 2L12 12M12 12L20 8M12 12L4 8M12 12L20 16M12 12L4 16M12 12L12 22" />
      </svg>
    ),
  },
  {
    id: 'expand',
    title: 'Expand',
    description: 'Your reach multiplies. One post becomes five platform presences.',
    detail: 'Surface area compounds. Audiences grow across every channel simultaneously.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
      </svg>
    ),
  },
  {
    id: 'track',
    title: 'Track',
    description: 'Live status for every distribution. Links, retries, analytics.',
    detail: 'Know what went live, what failed, what was retried — in real time.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M3 12h4l3-9 4 18 3-9h4" />
      </svg>
    ),
  },
]

export default function DistributionPipeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.85], ['0%', '100%'])

  return (
    <section id="product" ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/[0.04] rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-24"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/[0.05] mb-6">
            <span className="text-xs font-medium text-accent tracking-wide">How It Works</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-text-primary leading-tight">
            Distribution without
            <br />
            <span className="text-text-tertiary">disruption</span>
          </h2>
          <p className="mt-6 text-lg text-text-secondary max-w-xl mx-auto">
            Rheos wraps around your existing workflow. You keep creating.
            We handle the spread.
          </p>
        </motion.div>

        {/* Pipeline stages */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-border-subtle">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-accent/80 via-accent/50 to-accent/20"
            />
          </div>

          <div className="space-y-4">
            {stages.map((stage, index) => (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-16 sm:pl-20"
              >
                {/* Node */}
                <motion.div
                  whileInView={{ scale: [0.5, 1.15, 1], opacity: [0, 1, 1] }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 + 0.2, duration: 0.5 }}
                  className="absolute left-3 sm:left-5 top-6 w-6 h-6 rounded-full bg-surface-elevated border-2 border-accent/50 flex items-center justify-center z-10"
                >
                  <div className="w-2 h-2 rounded-full bg-accent" />
                </motion.div>

                <div className="group p-6 sm:p-8 rounded-2xl border border-border-subtle bg-surface-card/50 hover:bg-surface-card hover:border-accent/20 transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                      {stage.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-mono text-accent/50 uppercase tracking-widest">
                          Step {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-text-primary mb-2">{stage.title}</h3>
                      <p className="text-sm text-text-secondary leading-relaxed">{stage.description}</p>
                      <p className="mt-2 text-xs text-text-tertiary leading-relaxed">{stage.detail}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
