export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="mb-12">
          <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-2">
            Credentials
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text tracking-tight">
            Education and certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="editorial-card rounded-xl p-6 md:p-8 space-y-2">
            <span className="font-mono text-xs text-muted">Degree</span>
            <h3 className="font-display text-xl font-bold text-text">
              BS Computer Science
            </h3>
            <p className="text-sm text-muted font-sans">Iqra University, Karachi</p>
            <p className="text-sm text-muted font-mono">03/2023 – 02/2027 (expected)</p>
          </div>

          <div className="editorial-card rounded-xl p-6 md:p-8 space-y-4">
            <span className="font-mono text-xs text-muted">Certifications</span>
            <div>
              <h4 className="font-display font-semibold text-base text-text">
                Machine Learning Specialization
              </h4>
              <p className="text-sm text-muted font-sans mt-0.5">
                DeepLearning.AI and Stanford University
              </p>
            </div>
            <div className="pt-4 border-t border-border">
              <h4 className="font-display font-semibold text-base text-text">
                Programming for Everybody (Python)
              </h4>
              <p className="text-sm text-muted font-sans mt-0.5">University of Michigan</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
