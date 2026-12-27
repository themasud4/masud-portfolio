import type { ReactNode } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { Flow, Tags } from "@/components/ProjectParts";
import { profile } from "@/lib/profile";

type Study = { name: string; context: string; role: string; stack: string[]; overview: string[] };

/** Shared frame for project pages: header, introduction, flow, closing contact and footer. */
export function CaseStudy({ study, flow, children }: { study: Study; flow: { flowLabel: string; flow: string[] }; children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section className="case-hero">
          <div className="shell">
            <Link className="back-link" href="/#work">Back to selected work</Link>
            <p className="context">{study.context}</p>
            <h1>{study.name}</h1>
            <div className="case-intro">
              <div className="case-overview">{study.overview.map(text => <p key={text}>{text}</p>)}</div>
              <dl>
                <div><dt>My role</dt><dd>{study.role}</dd></div>
                <div><dt>Technologies</dt><dd><Tags items={study.stack} /></dd></div>
              </dl>
            </div>
            <Flow label={flow.flowLabel} steps={flow.flow} />
          </div>
        </section>
        {children}
        <section className="contact">
          <div className="shell section case-end">
            <h2>Want to know more about this project?</h2>
            <div className="actions">
              <a className="button primary" href={`mailto:${profile.email}`}>Send an email</a>
              <Link className="button outline" href="/#work">See other projects</Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="shell"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#main">Back to top</a></div>
      </footer>
    </>
  );
}

export function Modules({ items }: { items: { title: string; points: string[] }[] }) {
  return (
    <div className="case-modules">
      {items.map(module => (
        <div className="case-module reveal" key={module.title}>
          <h3>{module.title}</h3>
          <ul className="points">{module.points.map(point => <li key={point}>{point}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="steps">
      {items.map(step => <li className="reveal" key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}
    </ol>
  );
}
