import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  const { ref, isInView } = useScrollReveal(0.2)

  return (
    <section id="cta" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-rheos-950 via-[#08061a] to-rheos-950" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent/[0.08] rounded-full blur-[180px]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/[0.05] mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-medium text-accent tracking-wide">Early Access Open</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-text-primary leading-tight">
            Stop posting manually.
            <br />
            <span className="bg-gradient-to-r from-accent-light via-indigo-300 to-accent bg-clip-text text-transparent">
              Start distributing.
            </span>
          </h2>

          <p className="mt-6 text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Rheos is the distribution engine your content strategy is missing.
            One post. Every platform. Automatically.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center gap-2 bg-white text-rheos-950 font-semibold px-8 py-4 rounded-full text-base transition-all duration-300 hover:shadow-[0_0_60px_rgba(99,102,241,0.25)]"
            >
              Get Early Access
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent/20 to-accent-light/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </motion.a>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary font-medium px-8 py-4 rounded-full border border-border-medium hover:border-border-subtle hover:bg-white/[0.03] transition-all duration-300"
            >
              Book a Demo
            </a>
          </div>

          <p className="mt-8 text-sm text-text-tertiary">
            No credit card required · Free during early access · Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  )
}
