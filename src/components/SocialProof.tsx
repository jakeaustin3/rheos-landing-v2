import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const logos = [
  'Built for Scale',
  'Enterprise Ready',
  'SOC 2 Compliant',
  'Native Publishing',
  '99.9% Uptime',
  'Sub-5s Latency',
]

export default function SocialProof() {
  const { ref, isInView } = useScrollReveal(0.3)

  return (
    <section ref={ref} className="relative py-20 border-y border-border-subtle bg-surface/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <p className="text-sm text-text-tertiary uppercase tracking-widest">
            Trusted by high-volume creators, brands, and agencies
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {logos.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-border-subtle bg-white/[0.02]"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-accent/50" />
              <span className="text-sm text-text-secondary font-medium">{item}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          {[
            { value: '50K+', label: 'Posts distributed' },
            { value: '6', label: 'Platforms supported' },
            { value: '< 5s', label: 'Average latency' },
            { value: '99.2%', label: 'Success rate' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl sm:text-3xl font-semibold text-text-primary">{stat.value}</div>
              <div className="text-xs text-text-tertiary mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
