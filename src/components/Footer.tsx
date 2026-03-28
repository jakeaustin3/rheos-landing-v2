export default function Footer() {
  return (
    <footer className="border-t border-border-subtle py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-accent to-accent-light flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                <path d="M3 8L8 3L13 8L8 13L3 8Z" fill="white" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-text-primary">Rheos</span>
          </div>

          <div className="flex items-center gap-8">
            {['Product', 'Use Cases', 'Features', 'Pricing', 'Blog', 'Support'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-text-tertiary hover:text-text-secondary transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="text-xs text-text-tertiary">
            &copy; {new Date().getFullYear()} Rheos. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
