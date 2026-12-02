// src/components/WorkDetail.jsx
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Cpu, Network, Code2, ShieldAlert, Lock } from "lucide-react";
import { worksById } from "../data/works.js";

export default function WorkDetail() {
  const { id } = useParams();
  const project = worksById[id];

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-40 text-center">
        <h1 className="text-2xl font-medium">Case Study Not Found</h1>
        <p className="text-muted-foreground mt-2">That project doesn’t exist.</p>
        <Link to="/works" className="mt-6 inline-block text-sm text-[--emerald] hover:underline">Back to Works</Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-6 pt-36 pb-32">
      <Link to="/works" className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground mb-12 group transition-colors">
        <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" /> 
        Back to Works
      </Link>

      <header className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {project.tags.map(t => (
            <span key={t} className="rounded-md bg-secondary/40 px-2 py-0.5 text-[11px] font-medium text-muted-foreground border border-border/30">{t}</span>
          ))}
        </div>
        <h1 className="text-3xl md:text-5xl font-medium tracking-tight text-foreground">{project.title}</h1>
        <p className="text-lg text-muted-foreground font-light max-w-2xl">{project.subtitle}</p>
        
        <div className="flex gap-10 pt-4 text-xs text-muted-foreground border-b border-border/60 pb-8">
          <div><p className="font-semibold text-foreground">Role</p><p>{project.role}</p></div>
          <div><p className="font-semibold text-foreground">Timeline</p><p>{project.duration}</p></div>
        </div>

        {project.links?.length > 0 && (
          <div className="flex flex-wrap gap-3 pt-2">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg border border-border/60 px-4 py-2 text-xs font-medium text-foreground hover:border-[--emerald] hover:text-[--emerald] transition-colors"
              >
                {l.label}
                <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        )}

        {project.confidential && (
          <p className="flex items-start gap-2 rounded-lg border border-border/60 bg-card/25 p-4 text-xs text-muted-foreground">
            <Lock size={14} className="mt-0.5 shrink-0 text-[--emerald]" />
            {project.confidential}
          </p>
        )}
      </header>

      {/* Metrics Row */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-12">
        {project.facts.map((m, i) => (
          <div key={i} className="border border-border/60 bg-card/25 rounded-xl p-5">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{m.label}</p>
            <p className="text-3xl font-semibold text-[--emerald] my-1">{m.value}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">{m.desc}</p>
          </div>
        ))}
      </section>

      {/* Narrative & Deep Dive */}
      <div className="space-y-12 text-sm md:text-base leading-relaxed text-muted-foreground">
        
        {/* Challenge */}
        <section className="space-y-3">
          <h2 className="text-lg font-medium text-foreground flex items-center gap-2">
            <ShieldAlert size={18} className="text-[--emerald]" /> The Problem
          </h2>
          <p>{project.challenge}</p>
        </section>

        {/* How It Works */}
        <section className="space-y-3">
          <h2 className="text-lg font-medium text-foreground flex items-center gap-2">
            <Network size={18} className="text-[--emerald]" /> How It Works
          </h2>
          <ol className="space-y-2 list-decimal list-inside bg-card/10 border border-border/40 rounded-xl p-5 text-sm">
            {project.topology.map((step, i) => (
              <li key={i} className="pl-2"><span className="text-foreground">{step.slice(0, step.indexOf(':'))}:</span>{step.slice(step.indexOf(':') + 1)}</li>
            ))}
          </ol>
        </section>

        {/* Engineering Tradeoffs */}
        <section className="space-y-4">
          <h2 className="text-lg font-medium text-foreground flex items-center gap-2">
            <Cpu size={18} className="text-[--emerald]" /> Key Decisions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.tradeoffs.map((t, i) => (
              <div key={i} className="border border-border/40 rounded-xl p-5 bg-card/5">
                <h3 className="text-sm font-semibold text-foreground mb-1.5">{t.decision}</h3>
                <p className="text-xs leading-relaxed">{t.reason}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Code deep-dive */}
        <section className="space-y-3">
          <h2 className="text-lg font-medium text-foreground flex items-center gap-2">
            <Code2 size={18} className="text-[--emerald]" /> Code
          </h2>
          {project.snippetNote && <p className="text-xs italic">{project.snippetNote}</p>}
          <pre className="overflow-x-auto rounded-xl border border-border/60 bg-muted/65 p-4 text-[11px] md:text-xs font-mono text-foreground leading-relaxed">
            <code>{project.codeSnippet}</code>
          </pre>
        </section>

      </div>
    </article>
  );
}