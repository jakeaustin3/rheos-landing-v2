import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const problems = [
  {
    icon: '⏱',
    title: 'Manual reposting kills momentum',
    description: 'By the time you download, re-edit, and re-upload to every platform, the moment has passed.',
  },
  {
    icon: '🕳',
    title: 'Platforms get forgotten',
    description: 'Teams default to 1-2 channels. The rest collect dust while audiences wait.',
  },
  {
    icon: '📉',
    title: 'A flop here is a hit there',
    description: 'Content that underperforms on TikTok might explode on YouTube Shorts. You just never posted it.',
  },
  {
    icon: '🧩',
    title: 'No unified distribution layer',
    description: 'Every platform has its own upload flow. There is no system connecting them.',
  },
  {
    icon: '💸',
    title: 'Content value is wasted',
    description: 'You spend hours creating. Then publish it to one algorithm and hope for the best.',
  },
  {
    icon: '🔁',
    title: 'Inconsistency compounds',
    description: 'Miss a platform once and you train the algorithm to forget you. Miss it regularly and you lose the audience entirely.',
  },
]

export default function ProblemSection() {
  const { ref, isInView } = useScrollReveal(0.1)

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-rheos-950 via-[#080808] to-rheos-950 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/[0.05] mb-6">
            <span className="text-xs font-medium text-red-400 tracking-wide">The Problem</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-text-primary leading-tight">
            You create for one platform.
            <br />
            <span className="text-text-tertiary">Your reach stays trapped there.</span>
          </h2>
          <p className="mt-6 text-lg text-text-secondary max-w-xl mx-auto">
            Most creators and brands are leaving massive reach on the table
            because distribution is still a manual process.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group p-6 rounded-2xl border border-border-subtle bg-white/[0.01] hover:bg-white/[0.03] hover:border-red-500/10 transition-all duration-500"
            >
              <div className="text-2xl mb-4">{problem.icon}</div>
              <h3 className="text-base font-semibold text-text-primary mb-2">{problem.title}</h3>
              <p className="text-sm text-text-tertiary leading-relaxed">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
