const FIELDS = [
  { label: "Name", value: "Mohammad Anas" },
  { label: "Roll Number", value: "22" },
  { label: "Section", value: "A4" },
  { label: "Subject", value: "Cloud Computing" },
];

export default function StudentInfo() {
  return (
    <section id="student" className="relative bg-bg">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-10 flex flex-col gap-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
            Submitted by
          </span>
          <h2 className="max-w-xl text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Student information
          </h2>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-surface transition-shadow duration-300 hover:shadow-[0_20px_60px_-24px_rgba(51,230,196,0.15)] sm:max-w-2xl">
          <div className="flex items-center justify-between border-b border-border bg-surface-alt px-6 py-3.5">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
              student-record.json
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              editable
            </span>
          </div>

          <dl className="divide-y divide-border">
            {FIELDS.map((f) => (
              <div
                key={f.label}
                className="group grid grid-cols-[128px_1fr] gap-4 px-6 py-4 transition-colors duration-200 hover:bg-surface-alt/60 sm:grid-cols-[160px_1fr]"
              >
                <dt className="font-mono text-xs uppercase tracking-widest text-muted">
                  {f.label}
                </dt>
                <dd className="font-mono text-sm text-ink/80 transition-colors duration-200 group-hover:text-accent">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
