import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Code2, Sparkles, GraduationCap, ExternalLink, Send
} from "lucide-react";
import Navbar from "./components/Navbar";
import SectionHeading from "./components/SectionHeading";
import { profile, education, skillGroups, projects, experience, certifications, achievements } from "./data";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

function Reveal({ children, className = "" }) {
  return (
    <motion.div className={className} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.16 }}>
      {children}
    </motion.div>
  );
}

function SocialLink({ href, icon: Icon, label }) {
  if (!href) return null;
  return <a className="social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={17} /></a>;
}

function App() {
  const visibleProjects = projects.filter((project) => project.name?.trim());

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <div className="hero-copy">
            <motion.div className="status-pill" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <span className="status-dot" /> OPEN TO LEARNING & OPPORTUNITIES
            </motion.div>
            <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>HELLO, I'M</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}>
              {profile.name.split(" ")[0]} <span>{profile.name.split(" ").slice(1).join(" ")}</span>
            </motion.h1>
            <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>{profile.role}</motion.h2>
            <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>{profile.headline} {profile.intro}</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#contact"><Mail size={16} /> Contact me</a>
            </motion.div>
            <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}>
              <span>FIND ME ONLINE</span>
              <div>
                <SocialLink href={profile.github} icon={Github} label="GitHub" />
                <SocialLink href={profile.linkedin} icon={Linkedin} label="LinkedIn" />
                <SocialLink href={profile.email ? `mailto:${profile.email}` : ""} icon={Mail} label="Email" />
              </div>
            </motion.div>
          </div>

          <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.92, x: 25 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: 0.35, duration: 0.8 }}>
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="code-float code-float-top"><span>const</span> developer = <b>"Yash"</b>;</div>
            <div className="code-float code-float-bottom"><Code2 size={20} /><span>Building with curiosity</span></div>
            <div className="profile-orb">
              {profile.photo ? <img src={profile.photo} alt={`${profile.name} profile`} /> : <div className="avatar-placeholder"><Code2 size={76} /><span>YJ</span></div>}
            </div>
            <div className="floating-chip chip-react">React.js</div>
            <div className="floating-chip chip-python">Python</div>
            <div className="floating-chip chip-django">Django</div>
            <div className="hero-caption"><Sparkles size={15} /> Curious mind. Consistent builder.</div>
          </motion.div>
          <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        {/* <section className="section-wrap light-section" id="about">
          <Reveal><SectionHeading eyebrow="A LITTLE ABOUT ME" title="Turning curiosity into code." description="A quick introduction to who I am and what I enjoy building." /></Reveal>
          <div className="about-grid">
            <Reveal className="about-visual">
              <div className="about-card">
                <div className="about-icon"><Code2 size={46} /></div>
                <span className="about-card-label">LEARN · BUILD · IMPROVE</span>
                <div className="about-card-bottom"><b>YJ</b><span>Developer in progress</span></div>
              </div>
            </Reveal>
            <Reveal className="about-content">
              <span className="eyebrow">WHO I AM</span>
              <h3>Hey, I'm {profile.firstName}.</h3>
              <p>{profile.intro}</p>
              <p>I enjoy learning by building practical projects, understanding how applications work, and improving my development skills one step at a time.</p>
              <div className="about-facts">
                {profile.location && <div><MapPin size={17} /><span>{profile.location}</span></div>}
                <div><GraduationCap size={18} /><span>BCA · {education[0]?.institution || "Education details to be added"}</span></div>
              </div>
            </Reveal>
          </div>
        </section> */}
        <section className="section-wrap light-section" id="about">
  <Reveal>
    <SectionHeading
      eyebrow="A LITTLE ABOUT ME"
      title="Turning curiosity into code."
      description="A quick introduction to who I am and what I enjoy building."
    />
  </Reveal>

  <div className="about-grid">

    {/* Professional Profile Card */}
    <Reveal className="about-visual">
      <div className="profile-card">

        <div className="profile-card-image">
          <img
            src={profile.photo}
            alt="Yash Jethwani - Aspiring Full Stack Developer"
          />

          <div className="profile-card-overlay">
            <span className="profile-card-tag">
              DEVELOPER PROFILE
            </span>

            <h3>{profile.name}</h3>

            <p>{profile.role}</p>
          </div>
        </div>

        <div className="profile-card-footer">
          <span>LEARN</span>
          <span>BUILD</span>
          <span>CREATE</span>
        </div>

      </div>
    </Reveal>

    {/* About Information */}
    <Reveal className="about-content">
      <span className="eyebrow">WHO I AM</span>

      <h3>Hey, I'm {profile.firstName}.</h3>

      <p>{profile.intro}</p>

      <p>
        I enjoy learning by building practical projects,
        exploring new technologies, solving problems and
        improving my development skills through hands-on experience.
      </p>

      <div className="about-facts">

        {profile.location && (
          <div>
            <MapPin size={17} />
            <span>{profile.location}</span>
          </div>
        )}

        <div>
          <GraduationCap size={18} />
          <span>
            BCA · {education[0]?.institution}
          </span>
        </div>

      </div>
    </Reveal>

  </div>
</section>

        <section className="section-wrap skills-section" id="skills">
          <Reveal><SectionHeading eyebrow="MY TOOLKIT" title="Technologies I work with." description="Tools and technologies I'm learning and using to create web experiences." /></Reveal>
          <div className="skill-grid">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title}>
                <article className="skill-card">
                  <div className="skill-card-top"><span className="skill-number">0{index + 1}</span><Code2 size={20} /></div>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {visibleProjects.length > 0 && (
          <section className="section-wrap light-section" id="projects">
            <Reveal><SectionHeading eyebrow="SELECTED WORK" title="Projects I've been building." description="A selection of practical work, experiments and applications." /></Reveal>
            <div className="project-grid">
              {visibleProjects.map((project, index) => (
                <Reveal key={project.name}>
                  <article className="project-card">
                    <div className="project-image">
                      {project.image ? <img src={project.image} alt={`${project.name} preview`} /> : <div className="project-image-placeholder"><Code2 size={42} /><span>PROJECT PREVIEW</span></div>}
                      <span className="project-index">0{index + 1}</span>
                    </div>
                    <div className="project-body">
                      <span className="project-type">{project.type || "PERSONAL PROJECT"}</span>
                      <h3>{project.name}</h3>
                      <p>{project.description}</p>
                      <div className="skill-tags">{(project.stack || []).map((item) => <span key={item}>{item}</span>)}</div>
                      <div className="project-links">
                        {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live preview <ExternalLink size={14} /></a>}
                        {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={14} /> Source code</a>}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <section className="section-wrap education-section" id="education">
          <Reveal><SectionHeading eyebrow="MY JOURNEY" title="Education & experience." description="The learning journey behind my development skills." /></Reveal>
          <div className="timeline">
            {education.filter(item => item.qualification).map((item, index) => (
              <Reveal key={item.qualification}>
                <article className="timeline-item">
                  <div className="timeline-marker"><GraduationCap size={18} /></div>
                  <div className="timeline-card">
                    <span className="eyebrow">EDUCATION</span>
                    <h3>{item.qualification}</h3>
                    <p>{item.institution}</p>
                    {item.period && <span className="timeline-meta">{item.period}</span>}
                    {item.result && <span className="timeline-meta">{item.result}</span>}
                  </div>
                </article>
              </Reveal>
            ))}
            {experience.filter(item => item.role).map((item) => (
              <Reveal key={item.role}>
                <article className="timeline-item">
                  <div className="timeline-marker"><Code2 size={18} /></div>
                  <div className="timeline-card">
                    <span className="eyebrow">EXPERIENCE / TRAINING</span>
                    <h3>{item.role}</h3><p>{item.organization}</p>
                    {item.period && <span className="timeline-meta">{item.period}</span>}
                    {item.description && <p>{item.description}</p>}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          {(certifications.length > 0 || achievements.length > 0) && (
            <div className="extra-credentials">
              {certifications.map((item) => <div key={item.name} className="credential"><span>CERTIFICATION</span><b>{item.name}</b><small>{item.issuer || ""}</small></div>)}
              {achievements.map((item) => <div key={item.name} className="credential"><span>ACHIEVEMENT</span><b>{item.name}</b><small>{item.description || ""}</small></div>)}
            </div>
          )}
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <Reveal className="contact-copy">
              <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
              <h2>Let's build something <span>meaningful.</span></h2>
              <p>I'm always interested in learning, collaborating and exploring opportunities to create useful digital experiences.</p>
              {profile.email && <a className="contact-email" href={`mailto:${profile.email}`}><Mail size={18} />{profile.email}<ArrowUpRight size={16} /></a>}
              {profile.location && <div className="contact-location"><MapPin size={17} />{profile.location}</div>}
              <div className="contact-socials">
                <SocialLink href={profile.github} icon={Github} label="GitHub" />
                <SocialLink href={profile.linkedin} icon={Linkedin} label="LinkedIn" />
              </div>
            </Reveal>
            <Reveal className="contact-panel">
              <div className="contact-panel-head"><span>CONTACT</span><Send size={18} /></div>
              <h3>Start a conversation.</h3>
              <p>Use the button below to send me an email.</p>
              {profile.email ? (
                <a className="button button-primary contact-button" href={`mailto:${profile.email}?subject=${encodeURIComponent("Portfolio enquiry")}`}>Send an email <ArrowUpRight size={17} /></a>
              ) : (
                <div className="email-pending">Email contact details will appear here once added.</div>
              )}
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="footer">
        <a className="brand" href="#home"><span className="brand-mark">YJ</span><span>Yash<span className="brand-dot">.</span></span></a>
        <span>Designed with curiosity · © {new Date().getFullYear()} {profile.name}</span>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;