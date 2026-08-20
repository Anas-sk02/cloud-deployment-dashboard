export default function Navbar() {
  const links = [
    { href: "#stack", label: "Stack" },
    { href: "#workflow", label: "Workflow" },
    { href: "#student", label: "Student" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          <span className="font-mono text-sm tracking-tight text-ink">
            cloud-deployment-dashboard
          </span>
        </a>
        <nav className="hidden items-center gap-8 font-mono text-xs uppercase tracking-widest text-muted sm:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="transition-colors hover:text-accent"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full border border-border px-4 py-1.5 font-mono text-xs text-muted transition-all hover:border-accent/60 hover:text-ink sm:inline-block"
        >
          repo →
        </a>
      </div>
    </header>
  );
}
