"use client";

import { useEffect, useState } from "react";

const LINES = [
  { prompt: "$", text: "docker build -t deployment-dashboard .", after: "✓ image built" },
  { prompt: "$", text: "docker run -d -p 3000:3000 deployment-dashboard", after: "✓ container running" },
  { prompt: "$", text: "ssh ec2-user@ec2-cloud-deployment", after: "✓ connected" },
  { prompt: "$", text: "curl -I http://ec2-cloud-deployment:3000", after: "HTTP/1.1 200 OK" },
];

function useTypedLines() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    if (lineIdx >= LINES.length) return;
    const current = LINES[lineIdx].text;

    if (charIdx < current.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), 28);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setDone((d) => [...d, current]);
      setLineIdx((i) => i + 1);
      setCharIdx(0);
    }, 550);
    return () => clearTimeout(t);
  }, [charIdx, lineIdx]);

  return { done, lineIdx, charIdx };
}

export default function Hero() {
  const { done, lineIdx, charIdx } = useTypedLines();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border"
    >
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-[0.35] mask-fade-b" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-32">
        <div className="animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Cloud Computing — Assignment
          </div>

          <h1 className="font-mono text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Deploy.{" "}
            <span className="text-gradient">Containerize.</span>
            <br />
            Scale.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            This project demonstrates how a Next.js application is
            containerized with Docker and deployed to a live AWS EC2
            instance — covering the full path from source code to a
            running, reachable service.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#workflow"
              className="rounded-lg bg-accent px-5 py-3 font-mono text-sm font-medium text-bg transition-all hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(51,230,196,0.4),0_8px_30px_-8px_rgba(51,230,196,0.55)]"
            >
              View deployment flow
            </a>
            <a
              href="#stack"
              className="rounded-lg border border-border px-5 py-3 font-mono text-sm text-ink transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
            >
              See tech stack
            </a>
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:150ms]">
          <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] transition-transform duration-500 hover:-translate-y-1">
            <div className="flex items-center gap-2 border-b border-border bg-surface-alt px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
              <span className="ml-3 font-mono text-[11px] text-muted">
                ec2-user@cloud-deployment — bash
              </span>
            </div>
            <div className="min-h-[280px] space-y-2.5 px-5 py-5 font-mono text-[13px] leading-relaxed">
              {done.map((text, i) => (
                <div key={i}>
                  <div className="text-ink">
                    <span className="text-accent">$</span> {text}
                  </div>
                  <div className="text-muted">{LINES[i].after}</div>
                </div>
              ))}
              {lineIdx < LINES.length && (
                <div className="text-ink">
                  <span className="text-accent">$</span>{" "}
                  {LINES[lineIdx].text.slice(0, charIdx)}
                  <span className="inline-block h-3.5 w-[7px] translate-y-0.5 animate-blink bg-accent" />
                </div>
              )}
              {lineIdx >= LINES.length && (
                <div className="flex items-center gap-2 pt-1 text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  status: live on port 3000
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
