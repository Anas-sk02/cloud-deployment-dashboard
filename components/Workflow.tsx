const STAGES = [
  {
    step: "01",
    title: "Code",
    desc: "Application source is written and pushed to the repository.",
  },
  {
    step: "02",
    title: "Docker Image",
    desc: "A Dockerfile builds a reproducible image of the app and its dependencies.",
  },
  {
    step: "03",
    title: "Docker Container",
    desc: "The image is run as an isolated container on the target machine.",
  },
  {
    step: "04",
    title: "AWS EC2",
    desc: "The container is deployed onto a live EC2 compute instance.",
  },
  {
    step: "05",
    title: "Live Application",
    desc: "The dashboard is reachable over the network, running in production.",
  },
];

export default function Workflow() {
  return (
    <section id="workflow" className="relative border-b border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-16 flex flex-col gap-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
            Deployment workflow
          </span>
          <h2 className="max-w-xl text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            From a commit to a running server
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-muted">
            Five stages carry the application from source code to a publicly
            reachable service on AWS.
          </p>
        </div>

        {/* Desktop / tablet: horizontal pipeline */}
        <div className="relative hidden lg:block">
          <div className="absolute left-0 right-0 top-[38px] h-px bg-border" />
          <div className="absolute left-0 right-0 top-[38px] h-px overflow-hidden">
            <span className="absolute top-0 h-px w-[6%] animate-flow-x bg-gradient-to-r from-transparent via-accent to-transparent" />
          </div>

          <div className="relative grid grid-cols-5 gap-6">
            {STAGES.map((s) => (
              <div key={s.step} className="flex flex-col items-start">
                <div className="mb-6 flex h-[76px] w-[76px] items-center justify-center rounded-full border border-border bg-bg font-mono text-xs text-muted transition-all duration-300 hover:border-accent/60 hover:text-accent hover:shadow-[0_0_0_6px_rgba(51,230,196,0.08)]">
                  {s.step}
                </div>
                <h3 className="font-mono text-sm font-medium text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical pipeline */}
        <div className="relative flex flex-col gap-8 lg:hidden">
          <div className="absolute bottom-6 left-[27px] top-6 w-px bg-border" />
          {STAGES.map((s) => (
            <div key={s.step} className="relative flex gap-5">
              <div className="z-10 flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full border border-border bg-bg font-mono text-xs text-muted">
                {s.step}
              </div>
              <div className="pt-2.5">
                <h3 className="font-mono text-sm font-medium text-ink">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
