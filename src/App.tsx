import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FiActivity,
  FiArrowUpRight,
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCheck,
  FiCode,
  FiCoffee,
  FiDownload,
  FiExternalLink,
  FiFolder,
  FiGithub,
  FiHeart,
  FiHome,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiMonitor,
  FiMinus,
  FiMusic,
  FiMoon,
  FiSend,
  FiSun,
  FiTool,
  FiUser,
  FiX,
  FiZap,
} from 'react-icons/fi';
import { profile, skillGroups } from './data/profile';
import { projects } from './data/projects';
import { certificates } from './data/certificates';

type WindowId = 'home' | 'about' | 'personal' | 'currently' | 'experience' | 'skills' | 'certificates' | 'projects' | 'contact';

type OpenWindow = {
  id: WindowId;
  x: number;
  y: number;
  z: number;
  minimized: boolean;
};

const windowItems: { id: WindowId; title: string; icon: ReactNode; sticker: string; showOnHome: boolean }[] = [
  { id: 'home', title: 'Home', icon: <FiHome />, sticker: 'HOME', showOnHome: true },
  { id: 'personal', title: 'Get to know me', icon: <FiHeart />, sticker: 'GET TO KNOW ME', showOnHome: true },
  { id: 'about', title: 'About me', icon: <FiUser />, sticker: 'CURIOUS BUILDER', showOnHome: true },
  { id: 'contact', title: 'Contact', icon: <FiMail />, sticker: 'LET’S CONNECT', showOnHome: true },
  { id: 'experience', title: 'Experience', icon: <FiBriefcase />, sticker: 'SOFTWARE FACILITATOR', showOnHome: true },
  { id: 'projects', title: 'Projects', icon: <FiFolder />, sticker: 'SELECTED WORK', showOnHome: true },
  { id: 'skills', title: 'Toolkit', icon: <FiCode />, sticker: 'MERN STACK', showOnHome: true },
  { id: 'certificates', title: 'Certificates', icon: <FiAward />, sticker: 'ALWAYS LEARNING', showOnHome: true },
  { id: 'currently', title: 'Currently into', icon: <FiZap />, sticker: 'CURRENTLY INTO', showOnHome: false },
];

const interestIcons = {
  code: <FiCode />,
  skating: <FiActivity />,
  gaming: <FiMonitor />,
  modding: <FiTool />,
  cooking: <FiCoffee />,
  music: <FiMusic />,
} as const;

const currentlyIntoIcons = {
  code: <FiCode />,
  skating: <FiActivity />,
  music: <FiMusic />,
} as const;

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function PortfolioWindow({
  item,
  windowState,
  onMove,
  onFocus,
  onMinimize,
  onClose,
  onOpenWindow,
  children,
}: {
  item: (typeof windowItems)[number];
  windowState: OpenWindow;
  onMove: (id: WindowId, x: number, y: number) => void;
  onFocus: (id: WindowId) => void;
  onMinimize: (id: WindowId) => void;
  onClose: (id: WindowId) => void;
  onOpenWindow: (id: WindowId, origin?: HTMLElement) => void;
  children: ReactNode;
}) {
  const dragStart = useRef<{ pointerX: number; pointerY: number; x: number; y: number; width: number; height: number } | null>(null);
  const reduceMotion = useReducedMotion();

  function startDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || (event.target as HTMLElement).closest('button')) return;
    const bounds = event.currentTarget.parentElement?.getBoundingClientRect();
    dragStart.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      x: windowState.x,
      y: windowState.y,
      width: bounds?.width ?? 760,
      height: bounds?.height ?? 620,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    onFocus(item.id);
  }

  function drag(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragStart.current) return;
    const origin = dragStart.current;
    onMove(
      item.id,
      Math.max(8, Math.min(window.innerWidth - origin.width - 8, origin.x + event.clientX - origin.pointerX)),
      Math.max(58, Math.min(window.innerHeight - origin.height - 70, origin.y + event.clientY - origin.pointerY)),
    );
  }

  return (
    <motion.section
      className="portfolio-window"
      style={{ left: windowState.x, top: windowState.y, zIndex: windowState.z }}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
      transition={{ type: 'spring', stiffness: 300, damping: 27 }}
      onPointerDown={() => onFocus(item.id)}
      aria-label={`${item.title} window`}
    >
      <div
        className="window-titlebar"
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={() => { dragStart.current = null; }}
        onPointerCancel={() => { dragStart.current = null; }}
        onDoubleClick={() => onFocus(item.id)}
      >
        <div className="window-title">
          <span className="window-title-icon">{item.icon}</span>
          <span>{item.title}</span>
        </div>
        <div className="window-controls">
          <button type="button" aria-label={`Minimize ${item.title}`} onPointerDown={(event) => event.stopPropagation()} onClick={() => onMinimize(item.id)}><FiMinus /></button>
          <button className="window-close" type="button" aria-label={`Close ${item.title}`} onPointerDown={(event) => event.stopPropagation()} onClick={() => onClose(item.id)}><FiX /></button>
        </div>
      </div>
      <div className="window-body">{children}</div>
      {item.id === 'home' && (
        <nav className="home-window-nav" aria-label="Portfolio sections">
          {windowItems.filter((section) => section.showOnHome && section.id !== 'home').map((section) => (
            <button key={section.id} type="button" onClick={(event) => onOpenWindow(section.id, event.currentTarget)} aria-label={`Open ${section.title}`} title={section.title}>
              {section.icon}
            </button>
          ))}
        </nav>
      )}
      <span className="window-resize-hint" aria-hidden="true" />
    </motion.section>
  );
}

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('ayush-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [openWindows, setOpenWindows] = useState<OpenWindow[]>([]);
  const [activeWindow, setActiveWindow] = useState<WindowId | null>(null);
  const [formMessage, setFormMessage] = useState('');
  const [ajMessageVisible, setAjMessageVisible] = useState(false);
  const [windowRipple, setWindowRipple] = useState<{ key: number; x: number; y: number } | null>(null);
  const windowLaunchRefs = useRef(new Map<WindowId, HTMLButtonElement>());
  const rippleKey = useRef(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('ayush-theme', theme);
    } catch {
      // Theme still works for this session if storage is unavailable.
    }
  }, [theme]);

  function focusWindow(id: WindowId) {
    const nextZ = Math.max(100, ...openWindows.map((item) => item.z)) + 1;
    setOpenWindows((current) => current.map((item) => item.id === id ? { ...item, z: nextZ, minimized: false } : item));
    setActiveWindow(id);
  }

  function triggerWindowRipple(id: WindowId, origin?: HTMLElement) {
    const bounds = (origin ?? windowLaunchRefs.current.get(id))?.getBoundingClientRect();
    rippleKey.current += 1;
    setWindowRipple({
      key: rippleKey.current,
      x: bounds ? bounds.left + bounds.width / 2 - 12 : window.innerWidth / 2 - 12,
      y: bounds ? bounds.top + bounds.height / 2 - 12 : window.innerHeight / 2 - 12,
    });
  }

  function openWindow(id: WindowId, origin?: HTMLElement) {
    triggerWindowRipple(id, origin);
    const existing = openWindows.find((item) => item.id === id);
    if (existing) {
      focusWindow(id);
      return;
    }
    const nextZ = Math.max(100, ...openWindows.map((item) => item.z)) + 1;
    const offset = openWindows.length * 24;
    const windowHeight = window.innerWidth <= 620
      ? window.innerHeight - 104
      : Math.min(620, window.innerHeight - 120);
    const maxY = Math.max(72, window.innerHeight - windowHeight - 8);
    setOpenWindows((current) => [
      ...current,
      {
        id,
        x: Math.max(12, Math.min(window.innerWidth - 500, (window.innerWidth - 720) / 2 + offset)),
        y: Math.min(maxY, 92 + offset),
        z: nextZ,
        minimized: false,
      },
    ]);
    setActiveWindow(id);
  }

  function minimizeWindow(id: WindowId) {
    const next = openWindows
      .filter((item) => item.id !== id && !item.minimized)
      .sort((a, b) => b.z - a.z)[0];
    setOpenWindows((current) => current.map((item) => item.id === id ? { ...item, minimized: true } : item));
    if (activeWindow === id) {
      if (next) focusWindow(next.id);
      else setActiveWindow(null);
    }
  }

  function closeWindow(id: WindowId) {
    const remaining = openWindows.filter((item) => item.id !== id && !item.minimized);
    setOpenWindows((current) => current.filter((item) => item.id !== id));
    setActiveWindow(id === activeWindow ? remaining.sort((a, b) => b.z - a.z)[0]?.id ?? null : activeWindow);
  }

  function moveWindow(id: WindowId, x: number, y: number) {
    setOpenWindows((current) => current.map((item) => item.id === id ? { ...item, x, y } : item));
  }

  function showHome() {
    setOpenWindows((current) => current.map((item) => ({ ...item, minimized: true })));
    setActiveWindow(null);
  }

  function updateSpotlight(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
  }

  function clearSpotlight(event: ReactPointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty('--pointer-x', '-1000px');
    event.currentTarget.style.setProperty('--pointer-y', '-1000px');
  }

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const message = String(form.get('message') ?? '').trim();
    if (!name || !email || !message) {
      setFormMessage('Please complete each field before sending.');
      return;
    }
    if (!profile.email) {
      setFormMessage('Your message is ready. Add your email in src/data/profile.ts to activate sending.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormMessage('Your email app is opening with your message.');
  }

  const socialLinks = [
    { label: 'GitHub', href: profile.links.github, icon: <FiGithub /> },
    { label: 'LinkedIn', href: profile.links.linkedin, icon: <FiLinkedin /> },
    { label: 'Instagram', href: profile.links.instagram, icon: <FiInstagram /> },
  ].filter((link) => Boolean(link.href));

  const windowContent: Record<WindowId, ReactNode> = {
    home: (
      <section className="home-window-content">
        <div className="home-window-monogram" aria-hidden="true">{profile.initials}</div>
        <div className="home-window-copy">
          <span className="section-number">HOME / AYUSH JAIN</span>
          <h2>Building useful things with technology.</h2>
          <p className="home-window-headline">{profile.headline} <span>·</span> {profile.role} <span>·</span> Student</p>
          <p>{profile.about}</p>
          <p className="home-window-tagline">“{profile.tagline}”</p>
          <div className="home-window-facts">
            <span><FiMapPin /> {profile.location}</span>
            <span><FiBookOpen /> {profile.degree}</span>
          </div>
        </div>
      </section>
    ),
    about: (
      <>
        <div className="window-philosophy">
          <span className="section-kicker">A SMALL REMINDER</span>
          <p>Good technology starts with <span>understanding a real need.</span></p>
        </div>
        <section className="content-section window-content">
          <Reveal>
            <div className="section-heading"><span className="section-number">01 / ABOUT</span><h2>Curious by nature.<br /><span>Builder by choice.</span></h2></div>
          </Reveal>
          <div className="about-grid">
            <Reveal className="about-lead"><p>{profile.about}</p><p className="about-small">Less than a year into development—and treating every project as another chance to get better.</p></Reveal>
            <Reveal className="about-aside" delay={0.08}>
              <div className="aside-rule" />
              <div className="about-fact"><span>BASED IN</span><b>{profile.location}</b></div>
              <div className="about-fact"><span>STUDYING</span><b>{profile.degree}</b></div>
              <div className="about-fact"><span>RIGHT NOW</span><b>Learning by building</b></div>
            </Reveal>
          </div>
          <div className="about-currently-card">
            <div>
              <span className="section-kicker">CURRENTLY INTO</span>
              <p>A few things I’m enjoying lately, on and off the screen.</p>
            </div>
            <button
              ref={(element) => {
                if (element) windowLaunchRefs.current.set('currently', element);
                else windowLaunchRefs.current.delete('currently');
              }}
              type="button"
              onClick={(event) => openWindow('currently', event.currentTarget)}
            >
              Open the window <FiArrowUpRight />
            </button>
          </div>
        </section>
      </>
    ),
    personal: (
      <section className="personal-window-content">
        <div className="personal-window-intro">
          <span className="section-number">A LITTLE BEYOND THE CODE</span>
          <h2>Things I enjoy, on and off the screen.</h2>
          <p>From making things to getting outside or settling into a good game, these are a few things that feel like me.</p>
        </div>
        <div className="personal-interests-grid">
          {profile.interests.map((interest) => (
            <article className="personal-interest-card" key={interest.title}>
              <span className="personal-interest-icon">{interestIcons[interest.icon]}</span>
              <h3>{interest.title}</h3>
              <p>{interest.description}</p>
            </article>
          ))}
        </div>
      </section>
    ),
    currently: (
      <section className="currently-window-content">
        <Reveal className="currently-window-intro">
          <span className="section-number">A QUICK SNAPSHOT / LATELY</span>
          <h2>Currently into.</h2>
          <p>What I’m making, moving, and unwinding with these days.</p>
        </Reveal>
        <div className="currently-into-grid">
          {profile.currentlyInto.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.1}>
              <article className="currently-into-card">
                <span className="currently-into-icon">{currentlyIntoIcons[item.icon]}</span>
                <span className="currently-into-label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    ),
    experience: (
      <section className="content-section journey-section window-content">
        <div>
          <Reveal><div className="section-heading"><span className="section-number">02 / EXPERIENCE &amp; EDUCATION</span><h2>Learning, sharing, <span>shipping.</span></h2></div></Reveal>
          <div className="journey-grid">
            <Reveal className="journey-card">
              <div className="journey-icon"><FiBriefcase /></div><div className="journey-meta"><span>CURRENT ROLE</span><span className="journey-now"><i /> CURRENT</span></div>
              <h3>{profile.role}</h3><p>Facilitating learning, making technology easier to approach, and growing alongside the people I support.</p><div className="journey-divider" /><div className="journey-foot"><span>TEACHING · TECHNOLOGY · PEOPLE</span><FiArrowUpRight /></div>
            </Reveal>
            <Reveal className="journey-card education-card" delay={0.1}>
              <div className="journey-icon"><FiBookOpen /></div><div className="journey-meta"><span>EDUCATION</span><span className="journey-now">IN PROGRESS</span></div>
              <h3>{profile.university}</h3><p>{profile.degree}</p><div className="journey-divider" /><div className="journey-foot"><span>STUDENT · CURIOUS · BUILDING</span><FiArrowUpRight /></div>
            </Reveal>
          </div>
        </div>
      </section>
    ),
    skills: (
      <section className="content-section skills-section window-content">
        <div>
          <Reveal><div className="section-heading heading-row"><div><span className="section-number">03 / TOOLKIT</span><h2>Tools for the <span>whole stack.</span></h2></div><p>Solid fundamentals, a curious mindset, and plenty more to learn.</p></div></Reveal>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <Reveal key={group.label} className="skill-card" delay={index * 0.08}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.label}</h3>
                <div className="skill-pills">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </Reveal>
            ))}
          </div>
          <div className="tech-strip">
            {skillGroups.map((group) => (
              <p key={group.label}><span>{group.label}</span>{group.skills.map((skill) => <b key={skill}>{skill}</b>)}</p>
            ))}
          </div>
        </div>
      </section>
    ),
    certificates: (
      <section className="content-section window-content">
        <Reveal><div className="section-heading heading-row"><div><span className="section-number">04 / CERTIFICATES</span><h2>Proof of <span>progress.</span></h2></div><p>Courses, credentials, and milestones earned along the way.</p></div></Reveal>
        {certificates.length > 0 ? (
          <div className="certificates-grid">
            {certificates.map((certificate, index) => (
              <Reveal className="certificate-card" key={`${certificate.issuer}-${certificate.title}`} delay={index * 0.08}>
                <div className="certificate-preview">
                  {certificate.imageUrl ? <img src={certificate.imageUrl} alt={`${certificate.title} certificate`} loading="lazy" /> : (
                    <div className="certificate-art">
                      <span className="certificate-art-label">CERTIFICATE OF COMPLETION</span>
                      <FiAward />
                      <span className="certificate-art-title">{certificate.title}</span>
                      <span className="certificate-art-issuer">{certificate.issuer}</span>
                      <span className="certificate-art-seal">AJ</span>
                    </div>
                  )}
                  <span className="certificate-index">CREDENTIAL / {String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="certificate-details">
                  <div className="certificate-issuer"><FiAward /> {certificate.issuer}</div>
                  <h3>{certificate.title}</h3>
                  <div className="certificate-meta"><span>ISSUED {certificate.issuedAt}</span>{certificate.credentialId && <span>ID · {certificate.credentialId}</span>}</div>
                  {certificate.credentialUrl && <a className="certificate-verify" href={certificate.credentialUrl} target="_blank" rel="noreferrer">View credential <FiArrowUpRight /></a>}
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="certificates-empty">
            <div className="certificate-empty-icon"><FiAward /><span>+</span></div>
            <div><span className="empty-label">YOUR CREDENTIAL SHOWCASE</span><h3>Certificates, right here.</h3><p>Add your certificates whenever you’re ready—include the issuer, date, credential link, and an image if you have one.</p><span className="certificate-empty-hint">READY FOR YOUR FIRST CERTIFICATE</span></div>
            <span className="empty-count">CREDENTIALS / 00</span>
          </Reveal>
        )}
        <p className="projects-maintenance">Add or remove certificate entries in <span>src/data/certificates.ts</span></p>
      </section>
    ),
    projects: (
      <section className="content-section window-content">
        <Reveal><div className="section-heading heading-row"><div><span className="section-number">05 / SELECTED WORK</span><h2>Things I’ve <span>made.</span></h2></div><p>Small steps, practical ideas, and a lot of learning along the way.</p></div></Reveal>
        {projects.length > 0 ? (
          <div className="projects-grid">
            {projects.map((project, index) => (
              <Reveal className={`project-card accent-${project.accent}`} key={project.title} delay={index * 0.08}>
                <div className={`project-preview ${project.imageUrl ? 'has-screenshot' : ''}`}>
                  {project.imageUrl && <img className="project-preview-image" src={project.imageUrl} alt={`${project.title} screenshot`} loading="lazy" />}
                  <div className="preview-top"><span>PROJECT / {String(index + 1).padStart(2, '0')}</span><FiArrowUpRight /></div>
                  {!project.imageUrl && <div className="preview-shape"><span>{String(index + 1).padStart(2, '0')}</span></div>}
                  <span className="preview-category">{project.category}</span>
                </div>
                <div className="project-info">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    {project.whatIBuilt && <p className="project-built"><span>WHAT I BUILT</span>{project.whatIBuilt}</p>}
                  </div>
                  <div className="project-bottom">
                    <div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                    <div className="project-links">
                      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`}><FiExternalLink /></a>}
                      {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} source code`}><FiGithub /></a>}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="projects-empty">
            <div className="empty-visual"><span className="empty-bracket">{'{'}</span><FiCode /><span className="empty-bracket">{' }'}</span></div>
            <div className="empty-copy"><span className="empty-label">THE NEXT THING STARTS HERE</span><h3>Every good idea deserves a build.</h3><p>Add a project with a screenshot, what you built, its tech stack, and demo or source links when they’re available.</p><span className="empty-hint"><FiCheck /> Ready for your first project</span></div>
            <span className="empty-count">WORK / 00</span>
          </Reveal>
        )}
        <p className="projects-maintenance">Add or remove project cards in <span>src/data/projects.ts</span></p>
      </section>
    ),
    contact: (
      <section className="contact-section window-content">
        <Reveal><div className="section-heading"><span className="section-number">06 / GET IN TOUCH</span><h2>Have a need?<br /><span>Let’s make it real.</span></h2></div></Reveal>
        <div className="contact-grid">
          <Reveal className="contact-copy"><p>Have an idea, opportunity, or just want to talk tech? Send a note. I’m always happy to connect and learn something new.</p>
            <div className="contact-links">
              {profile.email ? <a href={`mailto:${profile.email}`}><FiMail /><span>{profile.email}</span><FiArrowUpRight /></a> : <div className="contact-link-pending"><FiMail /><span>Email link coming soon</span></div>}
              {socialLinks.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.icon}<span>{link.label}</span><FiArrowUpRight /></a>)}
              {profile.links.resume && <a href={profile.links.resume} target="_blank" rel="noreferrer"><FiDownload /><span>Download résumé</span><FiArrowUpRight /></a>}
            </div>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={0.1}>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label>Your name<input name="name" autoComplete="name" placeholder="What should I call you?" required /></label>
              <label>Your email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
              <label>Your message<textarea name="message" rows={4} placeholder="Tell me what’s on your mind..." required /></label>
              <button className="button button-primary form-submit" type="submit">Send a message <FiSend /></button>
              <AnimatePresence mode="wait">{formMessage && <motion.p className="form-message" key={formMessage} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{formMessage}</motion.p>}</AnimatePresence>
            </form>
          </Reveal>
        </div>
      </section>
    ),
  };

  return (
    <div className="site-shell" onPointerMove={updateSpotlight} onPointerLeave={clearSpotlight}>
      <a className="skip-link" href="#home">Skip to home</a>
      <div className="aurora-background" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Ayush Jain home" onClick={showHome}>
          <span className="brand-mark">aj<span>.</span></span>
          <span className="brand-caption">PERSONAL PORTFOLIO</span>
        </a>
        <div className="header-actions">
          {profile.links.resume ? (
            <a className="resume-link" href={profile.links.resume} target="_blank" rel="noreferrer">
              Résumé <FiDownload />
            </a>
          ) : (
            <span className="resume-link is-pending" title="Add your résumé URL in src/data/profile.ts">
              Résumé <FiDownload />
            </span>
          )}
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
        </div>
      </header>

      <main id="main" className="desktop-main">
        <section className="hero" id="home" aria-label="Ayush Jain portfolio home">
          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="hero-art">
              <div className={`hero-art-frame ${ajMessageVisible ? 'is-celebrating' : ''}`}>
                <span className="hero-art-index">AJ / HOME</span>
                <button
                  className="hero-art-monogram"
                  type="button"
                  aria-label={ajMessageVisible ? 'Hide note from AJ' : 'Show a note from AJ'}
                  aria-pressed={ajMessageVisible}
                  onClick={() => setAjMessageVisible((visible) => !visible)}
                >
                  {profile.initials}
                </button>
                <span className="hero-art-caption" aria-live="polite">
                  {ajMessageVisible ? <>THANKS FOR STOPPING BY<br />STAY CURIOUS</> : <>CURIOUS BY NATURE<br />BUILDER BY CHOICE</>}
                </span>
              </div>
            </div>
          </div>
          <div className="hero-quick-links" aria-label="Open portfolio windows">
            {windowItems.filter((item) => item.showOnHome).map((item) => (
              <button
                className={`hero-sticker sticker-${item.id}`}
                key={item.id}
                ref={(element) => {
                  if (element) windowLaunchRefs.current.set(item.id, element);
                  else windowLaunchRefs.current.delete(item.id);
                }}
                type="button"
                onClick={(event) => openWindow(item.id, event.currentTarget)}
                aria-label={`Open ${item.title}`}
                title={item.title}
              >
                {item.icon}<span className="hero-sticker-label">{item.sticker}</span>
              </button>
            ))}
          </div>
        </section>

      </main>

      <div className="windows-layer" aria-label="Open portfolio windows">
        <AnimatePresence initial={false}>
          {openWindows.filter((item) => !item.minimized).map((windowState) => {
            const item = windowItems.find((windowItem) => windowItem.id === windowState.id);
            if (!item) return null;
            return (
              <PortfolioWindow
                key={windowState.id}
                item={item}
                windowState={windowState}
                onMove={moveWindow}
                onFocus={focusWindow}
                onMinimize={minimizeWindow}
                onClose={closeWindow}
                onOpenWindow={openWindow}
              >
                {windowContent[windowState.id]}
              </PortfolioWindow>
            );
          })}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {windowRipple && (
          <motion.span
            key={windowRipple.key}
            className="window-open-ripple"
            style={{ left: windowRipple.x, top: windowRipple.y }}
            initial={{ opacity: 0.5, scale: 0.15 }}
            animate={{ opacity: 0, scale: 18 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.78, ease: 'easeOut' }}
            onAnimationComplete={() => setWindowRipple((current) => current?.key === windowRipple.key ? null : current)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

    </div>
  );
}

export default App;
