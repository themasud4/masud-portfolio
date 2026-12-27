import type { Metadata } from "next";
import { CaseStudy, Modules, Steps } from "@/components/CaseStudy";
import { dcmsCaseStudy as study } from "@/lib/dcms-case-study";
import { featuredProject } from "@/lib/profile";

const title = `${study.name} | MD. Masud Rana`;
const description =
  "Case study of a labour-dispute platform for the Government of Bangladesh, funded by the ILO: Laravel microservices covering cases from registration to court verdict.";

export const metadata: Metadata = { title, description, openGraph: { title, description, type: "article" } };

export default function DcmsPage() {
  const { architecture, lifecycle, testing } = study;

  return (
    <CaseStudy study={study} flow={featuredProject}>
      <section className="section shell">
        <div className="section-head reveal">
          <h2>Service architecture</h2>
          <p>{architecture.intro}</p>
        </div>
        <div className="architecture reveal">
          <p className="node gateway">{architecture.gateway}</p>
          <p className="bus">{architecture.bus}</p>
          <ul>{architecture.services.map(service => <li className="node" key={service}>{service}</li>)}</ul>
        </div>
      </section>

      <section className="tinted">
        <div className="section shell">
          <div className="section-head reveal">
            <h2>Case lifecycle</h2>
            <p>{lifecycle.intro}</p>
          </div>
          <Steps items={lifecycle.steps} />
        </div>
      </section>

      <section className="section shell">
        <h2 className="reveal">Security and oversight</h2>
        <Modules items={study.modules} />
      </section>

      <section className="tinted">
        <div className="section shell">
          <div className="section-head reveal">
            <h2>Automated testing</h2>
            <p>{testing.intro}</p>
          </div>
          <dl className="figures reveal">
            {testing.figures.map(figure => <div key={figure.label}><dt>{figure.label}</dt><dd>{figure.value}</dd></div>)}
          </dl>
        </div>
      </section>
    </CaseStudy>
  );
}
