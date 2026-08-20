export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Cloud Deployment Dashboard — Academic project</span>
        <span>Built with Next.js · Docker · AWS EC2</span>
      </div>
    </footer>
  );
}
