const STACK = [
  {
    name: "Next.js",
    role: "Application framework",
    detail:
      "React framework used to build and server-render the dashboard interface.",
    tint: "#FFFFFF",
    glow: "rgba(255,255,255,0.12)",
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7">
        <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M14 13v14M14 13l12 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M26 13v14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1 3.2" />
      </svg>
    ),
  },
  {
    name: "Docker",
    role: "Containerization",
    detail:
      "Packages the application and its dependencies into a portable, reproducible container image.",
    tint: "#2496ED",
    glow: "rgba(36,150,237,0.16)",
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7">
        <g fill="currentColor">
          <rect x="7" y="18" width="5" height="5" rx="0.8" />
          <rect x="13" y="18" width="5" height="5" rx="0.8" />
          <rect x="19" y="18" width="5" height="5" rx="0.8" />
          <rect x="13" y="12" width="5" height="5" rx="0.8" />
          <rect x="19" y="12" width="5" height="5" rx="0.8" />
        </g>
        <path
          d="M6 23c0 6.5 5.5 9.5 13.5 9.5 8 0 13-4 14.5-9.8 2.4.3 3.6-1.4 4-2.7-1.4-1.1-3-.9-3.8-.6-.3-1.4-1.3-2.5-1.3-2.5s-1.7 1.6-1.2 4.3c-.8.5-2.3 1.1-4.4 1.1H6z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "AWS EC2",
    role: "Compute & hosting",
    detail:
      "A virtual server instance in the cloud that runs the Docker container and serves the live app.",
    tint: "#FF9900",
    glow: "rgba(255,153,0,0.16)",
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7">
        <rect x="11" y="11" width="18" height="18" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <line x1="15" y1="7" x2="15" y2="11" />
          <line x1="20" y1="7" x2="20" y2="11" />
          <line x1="25" y1="7" x2="25" y2="11" />
          <line x1="15" y1="29" x2="15" y2="33" />
          <line x1="20" y1="29" x2="20" y2="33" />
          <line x1="25" y1="29" x2="25" y2="33" />
          <line x1="7" y1="15" x2="11" y2="15" />
          <line x1="7" y1="20" x2="11" y2="20" />
          <line x1="7" y1="25" x2="11" y2="25" />
          <line x1="29" y1="15" x2="33" y2="15" />
          <line x1="29" y1="20" x2="33" y2="20" />
          <line x1="29" y1="25" x2="33" y2="25" />
        </g>
      </svg>
    ),
  },
  {
    name: "GitHub",
    role: "Version control",
    detail:
      "Hosts the source repository and triggers the build that ships to the EC2 instance.",
    tint: "#C9D1D9",
    glow: "rgba(201,209,217,0.14)",
    icon: (
      <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none">
        <path
          d="M20 6c-7.7 0-14 6.3-14 14 0 6.2 4 11.4 9.6 13.3.7.1 1-.3 1-.7v-2.7c-3.9.9-4.8-1.7-4.8-1.7-.6-1.6-1.5-2.1-1.5-2.1-1.3-.9.1-.9.1-.9 1.4.1 2.1 1.4 2.1 1.4 1.3 2.2 3.4 1.6 4.2 1.2.1-.9.5-1.6.9-2C14.4 25.3 11 24 11 18.4c0-1.6.6-2.8 1.4-3.9-.1-.4-.6-1.9.1-3.9 0 0 1.2-.4 3.9 1.5a13.6 13.6 0 0 1 7.2 0c2.7-1.9 3.9-1.5 3.9-1.5.7 2 .2 3.5.1 3.9.9 1 1.4 2.3 1.4 3.9 0 5.6-3.4 6.9-6.7 7.2.5.5 1 1.4 1 2.8v4.2c0 .4.3.8 1 .7C30 31.4 34 26.2 34 20c0-7.7-6.3-14-14-14Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="relative border-b border-border bg-bg">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12 flex flex-col gap-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
            Technology stack
          </span>
          <h2 className="max-w-xl text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Four tools, one deployment path
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-muted">
            Each layer of the stack has a single job — build the app, package
            it, run it, and host it.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STACK.map((item) => (
            <div
              key={item.name}
              className="group relative overflow-hidden rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1.5 hover:[border-color:var(--tint)]"
              style={{ ["--tint" as string]: item.tint, borderColor: undefined }}
            >
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: item.glow }}
              />
              <div
                className="relative mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-surface-alt transition-colors duration-300"
                style={{ color: item.tint }}
              >
                {item.icon}
              </div>
              <h3 className="relative font-mono text-base font-medium text-ink">
                {item.name}
              </h3>
              <p className="relative mt-1 font-mono text-[11px] uppercase tracking-wide text-muted">
                {item.role}
              </p>
              <p className="relative mt-3 text-sm leading-relaxed text-muted">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
