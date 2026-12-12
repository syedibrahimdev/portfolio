export type Stat = { label: string; value: string };

export type ProjectProps = {
  id: string;
  number: string;
  title: string;
  category: string;
  status: string;
  overview: string;
  role?: string;
  highlights: string[];
  limits: string;
  stats: Stat[];
  stack: string[];
  repoUrl?: string;
  featured?: boolean;
};

function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map((s) => (
        <div key={s.label} className="p-3 rounded-lg bg-bg border border-border">
          <dt className="text-[11px] font-mono text-faint uppercase">{s.label}</dt>
          <dd className="mt-1 font-display font-semibold text-text text-base">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Stack({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {stack.map((tech) => (
        <li
          key={tech}
          className="px-2.5 py-1 rounded bg-bg border border-border text-xs font-mono text-muted"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectCard(p: ProjectProps) {
  const repoLink = p.repoUrl && (
    <a
      href={p.repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm font-mono text-text hover:text-accent transition-colors inline-flex items-center gap-1.5"
    >
      View repository →
    </a>
  );

  return (
    <article
      id={p.id}
      className={`editorial-card rounded-xl flex flex-col gap-6 ${
        p.featured ? "p-6 md:p-10" : "p-6 md:p-8"
      }`}
    >
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
          <span className="text-accent font-semibold">
            {p.featured ? `FEATURED // ${p.number}` : `PROJECT // ${p.number}`}
          </span>
          <span className="text-muted">{p.category}</span>
          <span className="text-faint">{p.status}</span>
        </div>
        <h3
          className={`font-display font-bold text-text tracking-tight ${
            p.featured ? "text-2xl md:text-4xl" : "text-xl"
          }`}
        >
          {p.title}
        </h3>
        <p className="text-muted text-sm md:text-base leading-relaxed font-sans max-w-3xl">
          {p.overview}
        </p>
        {p.role && (
          <p className="text-sm font-sans text-text border-l-2 border-accent pl-3 max-w-3xl">
            <span className="font-mono text-xs text-accent uppercase block mb-0.5">My role</span>
            {p.role}
          </p>
        )}
      </header>

      <StatRow stats={p.stats} />

      <ul
        className={`grid gap-3 font-sans text-sm text-muted ${
          p.featured ? "md:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {p.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2.5">
            <span className="text-accent font-mono shrink-0" aria-hidden>
              →
            </span>
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <p className="text-sm font-sans text-muted p-4 rounded-lg bg-bg border border-border">
        <span className="font-mono text-xs text-cyan uppercase block mb-1">Known limits</span>
        {p.limits}
      </p>

      <footer className="mt-auto pt-5 border-t border-border space-y-4">
        <Stack stack={p.stack} />
        {repoLink}
      </footer>
    </article>
  );
}
