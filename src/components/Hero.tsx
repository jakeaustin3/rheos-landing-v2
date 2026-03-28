import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import DistributionVisual from './DistributionVisual'

const ease = [0.22, 1, 0.36, 1] as const

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.8, ease },
  }),
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-accent/[0.07] rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-indigo-500/[0.04] rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-medium bg-surface-elevated/50 backdrop-blur-sm mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-text-secondary tracking-wide uppercase">
                Now in Early Access
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-5xl sm:text-6xl lg:text-[5.25rem] font-semibold tracking-[-0.035em] leading-[1.05] text-text-primary"
          >
            Post once.
            <br />
            <span className="bg-gradient-to-r from-accent-light via-indigo-300 to-accent bg-clip-text text-transparent">
              Be everywhere.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-6 text-lg sm:text-xl text-text-secondary max-w-2xl leading-relaxed"
          >
            Rheos detects new posts from your source account and automatically
            distributes them natively across every platform you care about.
            No manual uploads. No broken workflows.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          >
            <a
              href="#cta"
              className="group relative inline-flex items-center gap-2 bg-white text-rheos-950 font-medium px-7 py-3.5 rounded-full text-base hover:bg-white/90 transition-all duration-300 hover:shadow-[0_0_40px_rgba(99,102,241,0.2)]"
            >
              Get Early Access
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#product"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary font-medium px-7 py-3.5 rounded-full border border-border-medium hover:border-border-subtle hover:bg-white/[0.03] transition-all duration-300 text-base"
            >
              See How It Works
            </a>
          </motion.div>
        </div>

        {/* Product Visual */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
          className="mt-20 w-full max-w-5xl mx-auto"
        >
          <DistributionVisual />
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-rheos-950 to-transparent pointer-events-none" />
    </section>
  )
}
