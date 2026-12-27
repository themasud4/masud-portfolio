import type { Metadata } from "next";
import { CaseStudy, Modules, Steps } from "@/components/CaseStudy";
import { hrmCaseStudy as study } from "@/lib/hrm-case-study";
import { projects } from "@/lib/profile";

const title = `${study.name} | MD. Masud Rana`;
const description =
  "Case study of an HR and payroll system covering contracts, monthly payroll, PF/GF funds, Bangladesh income tax and final settlement, built with Laravel and PostgreSQL.";

export const metadata: Metadata = { title, description, openGraph: { title, description, type: "article" } };

export default function HrmPayrollPage() {
  const card = projects.find(project => project.slug === "hrm")!;

  return (
    <CaseStudy study={study} flow={card}>
      <section className="section shell">
        <h2 className="reveal">Key modules</h2>
        <Modules items={study.modules} />
      </section>

      <section className="tinted">
        <div className="section shell">
          <div className="section-head reveal">
            <h2>Final settlement</h2>
            <p>{study.settlement.intro}</p>
          </div>
          <Steps items={study.settlement.steps} />
          <ul className="safeguards reveal">
            {study.settlement.safeguards.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section shell">
        <h2 className="reveal">Engineering highlights</h2>
        <dl className="highlights">
          {study.engineering.map(item => <div className="reveal" key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}
        </dl>
      </section>
    </CaseStudy>
  );
}
