import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const useCases = [
  {
    label: 'For Creators',
    title: 'Create once. Distribute everywhere.',
    description:
      'Post to your source account and let Rheos handle the rest. Your content reaches every platform natively — no extra uploads, no broken workflows, no missed opportunities.',
    features: [
      'Automatic detection from your TikTok',
      'Native publishing to IG, YouTube, X, FB, Snap',
      'Live links back to every distributed post',
      'Zero change to how you already create',
    ],
    gradient: 'from-violet-500/10 to-fuchsia-500/10',
    accentColor: 'text-violet-400',
    borderColor: 'border-violet-500/20 hover:border-violet-500/30',
    bgColor: 'bg-violet-500/[0.03]',
    dotColor: 'bg-violet-400',
  },
  {
    label: 'For Brands',
    title: 'Amplify creator content across every channel.',
    description:
      'Extend the reach of creator campaigns without asking creators to manually post more. Rheos distributes their content natively to the platforms your brand cares about.',
    features: [
      'Multi-creator campaign distribution',
      'Brand-level visibility and controls',
      'Extend content reach without creator friction',
      'Cross-platform analytics and tracking',
    ],
    gradient: 'from-blue-500/10 to-cyan-500/10',
    accentColor: 'text-blue-400',
    borderColor: 'border-blue-500/20 hover:border-blue-500/30',
    bgColor: 'bg-blue-500/[0.03]',
    dotColor: 'bg-blue-400',
  },
  {
    label: 'For Agencies',
    title: 'Manage distribution at scale.',
    description:
      'Run multi-platform distribution across campaigns and creators with less operational friction. One system, full visibility, fewer manual steps.',
    features: [
      'Centralized multi-client dashboard',
      'Campaign-level distribution management',
      'Automated retry and failure recovery',
      'Scale distribution without scaling headcount',
    ],
    gradient: 'from-emerald-500/10 to-teal-500/10',
    accentColor: 'text-emerald-400',
    borderColor: 'border-emerald-500/20 hover:border-emerald-500/30',
    bgColor: 'bg-emerald-500/[0.03]',
    dotColor: 'bg-emerald-400',
  },
]

export default function UseCases() {
  const { ref, isInView } = useScrollReveal(0.05)

  return (
    <section id="use-cases" ref={ref} className="relative py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border-medium bg-white/[0.02] mb-6">
            <span className="text-xs font-medium text-text-tertiary tracking-wide">Use Cases</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-text-primary leading-tight">
            Built for anyone who
            <br />
            <span className="text-text-tertiary">creates at volume</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {useCases.map((uc, index) => (
            <motion.div
              key={uc.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`relative p-8 rounded-2xl border ${uc.borderColor} ${uc.bgColor} transition-all duration-500 overflow-hidden group`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${uc.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
              <div className="relative">
                <span className={`text-xs font-semibold ${uc.accentColor} uppercase tracking-widest`}>
                  {uc.label}
                </span>
                <h3 className="text-xl font-semibold text-text-primary mt-4 mb-3">
                  {uc.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-6">
                  {uc.description}
                </p>
                <div className="space-y-3">
                  {uc.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${uc.dotColor} mt-1.5 shrink-0`} />
                      <span className="text-sm text-text-tertiary">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
