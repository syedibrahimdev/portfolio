export default function Footer() {
  return (
    <footer className="py-8 border-t border-border font-sans text-xs text-muted">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <span>© {new Date().getFullYear()} Syed Ibrahim Ahmed. All rights reserved.</span>
        <a
          href="#hero"
          className="text-muted hover:text-text transition-colors"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}