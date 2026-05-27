export default function Footer() {
  return (
    <footer className="border-t border-bg-border mt-24">
      <div className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
        <span className="font-mono text-xs text-text-muted tracking-widest uppercase">
          Jonathan Tang
        </span>
        <div className="flex items-center gap-6">
          <a
            href="https://www.linkedin.com/in/jonathantang04"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-text-muted hover:text-text-secondary transition-colors tracking-widest uppercase font-mono"
          >
            LinkedIn
          </a>
          <a
            href="mailto:jonathan.ptang7@gmail.com"
            className="text-xs text-text-muted hover:text-text-secondary transition-colors tracking-widest uppercase font-mono"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
