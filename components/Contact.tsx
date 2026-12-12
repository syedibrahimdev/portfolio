import Image from "next/image";

const links = [
  {
    label: "Email",
    value: "syedibrahimahmed27@gmail.com",
    href: "mailto:syedibrahimahmed27@gmail.com",
    external: false,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/syed-ibrahim-ahmed",
    href: "https://linkedin.com/in/syed-ibrahim-ahmed",
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/syedibrahimdev",
    href: "https://github.com/syedibrahimdev",
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-2">
                Contact
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-text tracking-tight">
                Let&rsquo;s talk
              </h2>
            </div>

            <div className="flex items-center gap-4 p-3 rounded-xl bg-surface border border-border max-w-sm">
              <div className="w-14 h-14 rounded-lg overflow-hidden border border-border/80 shrink-0 bg-bg">
                <Image
                  src="/profile.png"
                  alt="Syed Ibrahim Ahmed"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover grayscale contrast-110"
                />
              </div>
              <div>
                <p className="font-display font-semibold text-sm text-text">Syed Ibrahim Ahmed</p>
                <p className="text-xs font-mono text-muted mt-0.5">Karachi, Pakistan</p>
              </div>
            </div>

            <p className="text-muted text-base leading-relaxed font-sans max-w-lg">
              I am looking for AI engineering and backend roles. Email is the fastest way to reach
              me.
            </p>
          </div>

          <ul className="lg:col-span-6 editorial-card rounded-xl p-5 space-y-3 font-sans">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 p-4 rounded-lg bg-bg border border-border text-text hover:text-accent hover:border-border-hover transition-colors"
                >
                  <span className="text-muted font-mono text-xs">{l.label}</span>
                  <span className="font-medium text-sm break-all">{l.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
