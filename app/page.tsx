import type { CSSProperties } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import CopyEmail from "@/components/CopyEmail";
import { education, experience, facts, featuredProject, profile, projects, skills } from "@/lib/profile";

function Tags({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

/** Labelled steps whose line fills in as the visitor scrolls (see .flow in globals.css). */
function Flow({ label, steps }: { label: string; steps: string[] }) {
  return (
    <figure className="flow">
      <figcaption>{label}</figcaption>
      <ol>
        {steps.map((step, i) => <li key={step} style={{ "--i": i } as CSSProperties}>{step}</li>)}
      </ol>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section id="home" className="hero">
          <div className="shell hero-inner">
            <div className="hero-content">
              <h1>{profile.headline}</h1>
              <p className="hero-intro">{profile.intro}</p>
              <div className="actions">
                <a className="button primary" href="#work">See my work</a>
                <a className="button outline" href={profile.resume} download>Download CV</a>
              </div>
              <p className="hero-links">
                <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <span>{profile.location}</span>
              </p>
            </div>
            <div className="portrait">
              <div className="portrait-frame">
                <Image src="/portrait.png" alt="Portrait of MD. Masud Rana" width={1122} height={1402} preload fetchPriority="high" sizes="(max-width: 820px) 300px, 420px" />
              </div>
            </div>
          </div>
        </section>

        <section className="facts" aria-label="At a glance">
          <dl className="shell">
            {facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
          </dl>
        </section>

        <section className="section shell" id="work">
          <div className="section-head reveal">
            <h2>Selected work</h2>
            <p>Four Laravel systems I’ve helped build, and what I was responsible for in each.</p>
          </div>

          <article className="featured reveal">
            <div className="featured-intro">
              <div>
                <p className="context">{featuredProject.context}</p>
                <h3>{featuredProject.name}</h3>
              </div>
              <div>
                <p>{featuredProject.description}</p>
                <Tags items={featuredProject.stack} />
              </div>
            </div>
            <Flow label={featuredProject.flowLabel} steps={featuredProject.flow} />
            <ul className="featured-points">{featuredProject.contributions.map(c => <li key={c.title}><h4>{c.title}</h4><p>{c.text}</p></li>)}</ul>
          </article>

          {projects.map(project => (
            <article className="project reveal" key={project.slug}>
              <div>
                <p className="context">{project.context}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <Tags items={project.stack} />
              </div>
              <div>
                <Flow label={project.flowLabel} steps={project.flow} />
                <ul className="points">{project.contributions.map(c => <li key={c}>{c}</li>)}</ul>
              </div>
            </article>
          ))}
        </section>

        <section className="tinted" id="experience">
          <div className="shell section">
            <div className="section-head reveal">
              <h2>Experience</h2>
              <p>From junior developer to software engineer, working on business and public-sector applications.</p>
            </div>
            <ol className="timeline">
              {experience.map(job => (
                <li className="job reveal" key={job.company}>
                  <p className="period">{job.period}</p>
                  <div>
                    <h3>{job.role}</h3>
                    <p className="company">{job.company}</p>
                  </div>
                  <div>
                    <ul className="points">{job.points.map(point => <li key={point}>{point}</li>)}</ul>
                    <Tags items={job.stack} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section shell" id="skills">
          <div className="section-head reveal">
            <h2>Skills</h2>
            <p>The tools I use, grouped by the part of the job they serve.</p>
          </div>
          <div className="skills">
            {skills.map(group => (
              <div className="skill reveal" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <Tags items={group.technologies} />
              </div>
            ))}
          </div>
        </section>

        <section className="tinted" id="about">
          <div className="section shell about">
            <h2 className="reveal">About me</h2>
            <div className="about-text reveal">
              {profile.about.map(text => <p key={text}>{text}</p>)}
              <div className="education">
                <h3>Education</h3>
                <p><strong>{education.degree}</strong><br />{education.school}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="shell section contact-inner">
            <div className="reveal">
              <h2>Have a project or a role in mind?</h2>
              <p>Email is the best way to reach me. Tell me a little about what you’re building.</p>
            </div>
            <div className="reveal">
              <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
              <div className="actions">
                <a href={`mailto:${profile.email}`} className="button primary">Send an email</a>
                <CopyEmail email={profile.email} />
              </div>
              <p className="hero-links">
                <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <span>{profile.location}</span>
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="shell"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">Back to top</a></div>
      </footer>
    </>
  );
}
