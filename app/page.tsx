import Image from "next/image";
import Header from "@/components/Header";
import CopyEmail from "@/components/CopyEmail";
import { profile, projects, experience, skills } from "@/lib/profile";

function Tags({ items }: { items: string[] }) {
  return <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>;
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
              <div className="hero-eyebrow"><span className="status-dot" /> Based in Dhaka, Bangladesh</div>
              <p className="greeting">Hi, I’m Masud Rana.</p>
              <h1>Full stack<br/>software <span>engineer.</span></h1>
              <p className="hero-description">Building reliable applications, from responsive interfaces to scalable services and real-world business workflows.</p>
              <div className="hero-actions">
                <a className="button primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
                <a className="button secondary" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
              </div>
              <div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
            </div>
            <div className="portrait-panel">
              <div className="portrait-frame"><Image src="/portrait.png" alt="MD. Masud Rana" width={1122} height={1402} priority sizes="(max-width: 720px) 90vw, 420px" className="portrait"/></div>
              <div className="portrait-caption"><div><strong>MD. Masud Rana</strong><span>Software Engineer · Intellier Limited</span></div><span className="portrait-symbol" aria-hidden="true">↗</span></div>
            </div>
          </div>
        </section>
        <div className="stack-strip"><div className="shell stack-inner"><span className="stack-label">Core technologies</span><div className="stack-list">{["Laravel","Vue.js","MySQL","Docker","REST API","Git"].map(t => <span key={t}>{t}</span>)}</div></div></div>

        <section className="section shell" id="work">
          <div className="section-head"><div><p className="section-kicker">PROJECTS</p><h2>Selected work.</h2></div><p>Enterprise systems and web applications I’ve contributed to, from requirements to practical implementation.</p></div>
          <div className="project-grid">
            {projects.map((project) =>
              <article key={project.slug} className={`project-card ${project.featured ? "featured-project" : ""}`}>
                <div className="project-top">
                  <span className="project-category">{project.category}</span>

                </div>
                <div className="project-body">
                  <div className="project-title">
                    <p className="project-context">{project.context}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <Tags items={project.stack}/>
                  </div>
                  {project.featured && <div className="dcms-mark" aria-hidden="true"><span className="mark-grid"/><span className="mark-text">DCMS<span>.</span></span><span className="mark-line"/><span className="mark-sub">Digital case management</span></div>}
                </div>
                <details className="project-details"><summary>My contribution <span aria-hidden="true" className="details-plus">+</span></summary><ul>{project.contributions.map(c => <li key={c}>{c}</li>)}</ul></details>
              </article>
            )}
          </div>
        </section>
        <section className="experience-section" id="experience">
          <div className="shell section">
            <div className="section-head"><div><p className="section-kicker">CAREER</p><h2>Experience.</h2></div><p>Working with teams to build, improve and maintain software for real business needs.</p></div>
            <div className="timeline">
              {experience.map(item => <article className="experience-row" key={item.company}>
                <div className="experience-date"><span className="timeline-dot"/><span>{item.period}</span></div>
                <div className="experience-company"><h3>{item.company}</h3><p>{item.role}</p></div>
                <div className="experience-info"><p>{item.description}</p><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul><Tags items={item.stack}/></div>
              </article>)}
            </div>
          </div>
        </section>
        <section className="section shell about-section" id="about">
          <div className="about-content">
            <p className="section-kicker">ABOUT ME</p><h2>Curious by nature.<br/>Practical by design.</h2>
            <p>{profile.summary}</p>
            <div className="education"><h3>Education</h3><strong>B.Sc. in Computer Science & Engineering</strong><p>Bangladesh University of Business & Technology (BUBT)</p></div>
            <a href={profile.resume} className="text-link" download>Download my CV ↗</a>
          </div>
          <div className="skills-panel"><h3>Technical skills</h3>{skills.map(group => <div className="skill-group" key={group.title}><h4>{group.title}</h4><Tags items={group.technologies}/></div>)}</div>
        </section>
        <section id="contact" className="contact-section">
          <div className="shell contact-inner"><div><p className="section-kicker">CONTACT</p><h2>Let’s build<br/>something together.</h2><p>Interested in discussing a project or a software engineering opportunity? Feel free to reach out.</p></div><div className="contact-card"><span className="contact-label">Email me</span><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a><div className="contact-actions"><a href={`mailto:${profile.email}`} className="button primary">Send email ↗</a><CopyEmail email={profile.email}/></div><div className="contact-network"><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div><p className="location">{profile.location}</p></div></div>
        </section>
      </main>
      <footer className="footer"><div className="shell footer-inner"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">Back to top ↑</a></div></footer>
    </>
  );
}
