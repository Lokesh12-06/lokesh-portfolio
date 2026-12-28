import { motion } from 'framer-motion';
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Download,
  Code2, BrainCircuit, Database, Layers3, Terminal, ExternalLink,
  MapPin, Sparkles, Menu, X, ChevronRight
} from 'lucide-react';
import { useState } from 'react';

const EMAIL = 'lokeshnimmagadda2006@gmail.com'; // Replace before publishing
const LINKEDIN = 'https://www.linkedin.com/in/lokesh-nimmagadda-67b620307/'; // Replace before publishing
const GITHUB = 'https://github.com/Lokesh12-06';

const projects = [
  {
    number: '01', name: 'SmartCampusPlacement', type: 'FULL-STACK APPLICATION',
    summary: 'A campus placement management platform designed to organize student placement activities and recruitment workflows.',
    stack: ['Java', 'MySQL', 'Web Technologies'],
    details: ['Student and placement workflow management', 'Structured relational data and application logic', 'Designed with a clear separation of user roles'],
    repo: 'https://github.com/Lokesh12-06/SmartCampusPlacement',
    note: 'Explore the source code and project implementation on GitHub.'
  },
  {
    number: '02', name: 'JARVIS — Local AI Assistant', type: 'AI / DESKTOP APPLICATION',
    summary: 'A Windows-first personal assistant concept focused on local AI, voice interaction and approval-first automation.',
    stack: ['Python', 'PySide6', 'Ollama', 'Qwen2.5'],
    details: ['Local model integration through Ollama', 'Desktop interface built with PySide6', 'Approval-first approach for sensitive actions'],
    repo: 'https://github.com/Lokesh12-06/JARVIS',
    note: 'Explore the source code and project progress in the dedicated GitHub repository.'
  },
  {
    number: '03', name: 'Library Management System', type: 'JAVA APPLICATION',
    summary: 'A Java application for managing library records and common book-management operations.',
    stack: ['Java', 'MySQL'],
    details: ['Book and record management', 'Core CRUD operations', 'Database-backed application workflow'],
    repo: 'https://github.com/Lokesh12-06/Library-Management-System-Java',
    note: 'Explore the Java project source code and implementation on GitHub.'
  }
];

const skills = [
  { icon: Code2, title: 'Programming', items: ['Java', 'Python', 'JavaScript'] },
  { icon: Layers3, title: 'Frontend', items: ['HTML', 'CSS', 'React fundamentals'] },
  { icon: Database, title: 'Database & Tools', items: ['MySQL', 'Git', 'GitHub', 'VS Code'] },
  { icon: BrainCircuit, title: 'AI & Systems', items: ['AI/ML fundamentals', 'Ollama', 'LLM integration'] },
];

const fade = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: .55 } } };

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']];
  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">L.</span><span>LOKESH<span className="brand-dot">/</span></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={14}/></a>
      </nav>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <motion.div className="hero-copy" initial="hidden" animate="show" variants={fade}>
          <div className="eyebrow"><span className="status-pulse"/> OPEN TO LEARNING & OPPORTUNITIES</div>
          <h1>Building useful<br/><span className="gradient-text">digital experiences.</span></h1>
          <p className="hero-lede">I'm Lokesh — a Computer Science student exploring software engineering, AI and intelligent applications. I enjoy turning ideas into practical, working software.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-quiet" href="/Lokesh-Resume.pdf" download>Resume <Download size={16}/></a>
          </div>
          <div className="hero-meta"><span><MapPin size={14}/> Hyderabad, India</span><span className="meta-divider"/><span>CSM · AIML</span></div>
        </motion.div>
        <motion.div className="portrait-stage" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.7,delay:.15}}>
          <div className="portrait-orbit orbit-a"/><div className="portrait-orbit orbit-b"/>
          <div className="portrait-card glass">
            <div className="portrait-top"><span>PROFILE / 001</span><Sparkles size={15}/></div>
            <div className="portrait-image-wrap"><img src="/profile.jpg" alt="Portrait of Lokesh" onError={(e)=>{(e.currentTarget as HTMLImageElement).style.opacity='0'}}/><div className="portrait-placeholder"><span>L</span><small>ADD YOUR PHOTO</small></div></div>
            <div className="portrait-caption"><strong>Lokesh Nimmagadda</strong><span>Software Development · AI</span></div>
          </div>
          <div className="floating-chip chip-top glass"><span className="chip-icon"><Code2 size={15}/></span> Building & learning</div>
          <div className="floating-chip chip-bottom glass"><span className="chip-dot"/> Local-first AI interest</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15}/></a>
      </section>

      <section className="intro-strip section-wrap">
        <span className="strip-label">CURRENT FOCUS</span>
        <div className="strip-items"><span>Software Engineering</span><i/><span>Intelligent Systems</span><i/><span>Continuous Learning</span></div>
      </section>

      <section className="content-section section-wrap" id="about">
        <div className="section-heading"><span className="section-index">01 / ABOUT</span><h2>Curious by nature.<br/><span className="muted">Driven to build.</span></h2></div>
        <div className="about-grid">
          <div className="about-copy"><p className="large-copy">I'm a Computer Science and Engineering student specializing in AI & Machine Learning at CMR Institute of Technology.</p><p>My interests sit at the intersection of software development and intelligent applications. I like understanding how systems work, solving practical problems and learning by building.</p><p>I'm currently strengthening my programming and engineering fundamentals while developing projects that connect classroom concepts with real-world use cases.</p></div>
          <div className="about-facts glass">
            <div><span>EDUCATION</span><strong>B.Tech · CSM (AIML)</strong><small>CMR Institute of Technology</small></div>
            <div><span>LOCATION</span><strong>Hyderabad, India</strong><small>Telangana</small></div>
            <div><span>INTERESTS</span><strong>Software · AI · Systems</strong><small>Building practical applications</small></div>
          </div>
        </div>
      </section>

      <section className="content-section section-wrap" id="skills">
        <div className="section-heading"><span className="section-index">02 / TOOLKIT</span><h2>Tools I use to<br/><span className="muted">make ideas real.</span></h2></div>
        <div className="skills-grid">{skills.map((s,i)=><motion.div className="skill-card glass" key={s.title} initial="hidden" whileInView="show" viewport={{once:true}} variants={fade} transition={{delay:i*.08}}><div className="skill-icon"><s.icon size={20}/></div><h3>{s.title}</h3><div className="skill-tags">{s.items.map(x=><span key={x}>{x}</span>)}</div></motion.div>)}</div>
        <p className="fine-print">Skills shown reflect my current learning and project experience. Proficiency varies by technology.</p>
      </section>

      <section className="content-section section-wrap" id="projects">
        <div className="section-heading project-heading"><div><span className="section-index">03 / SELECTED WORK</span><h2>Projects with a<br/><span className="muted">purpose behind them.</span></h2></div><p className="heading-aside">A selection of applications and experiments I've worked on. Each project is an opportunity to learn, solve and improve.</p></div>
        <div className="project-list">{projects.map((p,i)=><motion.article className="project-card glass" key={p.number} initial="hidden" whileInView="show" viewport={{once:true}} variants={fade} transition={{delay:i*.1}}>
          <div className="project-number">{p.number}</div><div className="project-main"><span className="project-type">{p.type}</span><h3>{p.name}</h3><p>{p.summary}</p><div className="project-tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div><ul>{p.details.map(d=><li key={d}><ChevronRight size={14}/>{d}</li>)}</ul><p className="project-note">{p.note}</p></div>
          <a className="project-link" href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name} repository`}><ArrowUpRight size={20}/></a>
        </motion.article>)}</div>
      </section>

      <section className="content-section section-wrap" id="journey">
        <div className="section-heading"><span className="section-index">04 / LEARNING</span><h2>Always in<br/><span className="muted">progress.</span></h2></div>
        <div className="journey-panel glass"><div className="journey-mark"><Terminal size={22}/></div><div><h3>Learning through building</h3><p>From Java and database fundamentals to local LLM experimentation, I use projects to connect concepts and develop practical engineering skills.</p><span className="journey-status"><span className="status-pulse"/> CURRENTLY LEARNING</span></div></div>
        <p className="fine-print">Add verified certifications, hackathon results and internship experience here when you have the exact details.</p>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-panel"><span className="section-index">05 / CONTACT</span><h2>Have a problem<br/>worth <span className="gradient-text">solving?</span></h2><p>I'm interested in learning, collaborating and discussing opportunities in software development and AI.</p><a className="button button-primary" href={`mailto:${EMAIL}`}>Get in touch <ArrowUpRight size={17}/></a>
          <div className="contact-links"><a href={`mailto:${EMAIL}`}><Mail size={16}/> Email</a><a href={LINKEDIN} target="_blank" rel="noopener noreferrer"><Linkedin size={16}/> LinkedIn</a><a href={GITHUB} target="_blank" rel="noopener noreferrer"><Github size={16}/> GitHub</a></div>
        </div>
      </section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">L.</span><span>LOKESH<span className="brand-dot">/</span></span></a><span>Designed & built with intent · © {new Date().getFullYear()} Lokesh Nimmagadda</span><a href="#home">BACK TO TOP ↑</a></footer>
  </div>;
}
export default App;
