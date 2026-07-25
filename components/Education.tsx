"use client";

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-2">
            Credentials
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text tracking-tight">
            Education & Certifications
          </h2>
          <p className="mt-2 text-muted text-sm max-w-xl font-sans">
            Academic foundations in computer science paired with specialized deep learning credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Degree Card */}
          <div className="editorial-card rounded-xl p-6 md:p-8 space-y-4">
            <div className="flex items-center justify-between font-mono text-xs text-muted border-b border-border pb-3">
              <span>Academic Degree</span>
              <span className="text-accent">Computer Science</span>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-text">
                BS Computer Science
              </h3>
              <p className="text-sm text-muted font-sans mt-1">
                Iqra University, Karachi
              </p>
            </div>
            <p className="text-xs text-muted font-sans leading-relaxed pt-2">
              Focus areas include Distributed Systems, Machine Learning, Database Architecture, and Software Engineering.
            </p>
          </div>

          {/* Certifications Card */}
          <div className="editorial-card rounded-xl p-6 md:p-8 space-y-4">
            <div className="flex items-center justify-between font-mono text-xs text-muted border-b border-border pb-3">
              <span>Verified Specializations</span>
              <span className="text-cyan">Machine Learning</span>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="font-display font-semibold text-base text-text">
                  Machine Learning Specialization
                </h4>
                <p className="text-xs text-muted font-sans mt-0.5">
                  DeepLearning.AI & Stanford University
                </p>
              </div>
              <div className="pt-2 border-t border-border/60">
                <h4 className="font-display font-semibold text-base text-text">
                  Programming for Everybody (Python)
                </h4>
                <p className="text-xs text-muted font-sans mt-0.5">
                  University of Michigan
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}