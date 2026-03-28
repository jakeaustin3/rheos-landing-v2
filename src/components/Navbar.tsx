import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-rheos-950/80 backdrop-blur-2xl border-b border-border-subtle'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-light flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8L8 3L13 8L8 13L3 8Z" fill="white" />
                <path d="M6 8L8 6L10 8L8 10L6 8Z" fill="rgba(0,0,0,0.3)" />
              </svg>
            </div>
            <span className="text-lg font-semibold tracking-tight text-text-primary">
              Rheos
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {['Product', 'Use Cases', 'Features', 'Pricing'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-sm text-text-tertiary hover:text-text-primary transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#"
              className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-200 px-4 py-2"
            >
              Log in
            </a>
            <a
              href="#cta"
              className="text-sm font-medium bg-white text-rheos-950 px-5 py-2.5 rounded-full hover:bg-white/90 transition-all duration-200"
            >
              Get Early Access
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center"
          >
            <div className="space-y-1.5">
              <motion.div
                animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="w-5 h-0.5 bg-white"
              />
              <motion.div
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-5 h-0.5 bg-white"
              />
              <motion.div
                animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="w-5 h-0.5 bg-white"
              />
            </div>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-40 bg-rheos-950/95 backdrop-blur-2xl pt-20 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {['Product', 'Use Cases', 'Features', 'Pricing'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-medium text-text-primary"
                >
                  {item}
                </a>
              ))}
              <div className="pt-6 border-t border-border-subtle flex flex-col gap-3">
                <a href="#" className="text-lg text-text-secondary">Log in</a>
                <a
                  href="#cta"
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium bg-white text-rheos-950 px-6 py-3 rounded-full text-center"
                >
                  Get Early Access
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
