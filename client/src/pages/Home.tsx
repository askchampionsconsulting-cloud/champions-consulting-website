import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  ArrowUp,
  ChevronDown,
  GraduationCap,
  Handshake,
  Instagram,
  Facebook,
  Mail,
  MessageCircle,
  Menu,
  Mic2,
  Presentation,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

const CONSULTATION_URL =
  "https://wa.me/60112523007?text=Hi%20Champions%20Consulting%2C%20I%27d%20like%20to%20book%20a%20free%20consultation";
const CONSULTATION_LABEL = "Book a Free Consultation";
const EMAIL = "askchampionsconsulting@gmail.com";
const INSTAGRAM_URL = "https://www.instagram.com/champions.consulting/";
const FACEBOOK_URL = "https://www.facebook.com/dharshanth007";
const WHATSAPP_DISPLAY = "011 2523 3007";

const skills: Array<{ label: string; icon: LucideIcon }> = [
  { label: "Public Speaking", icon: Mic2 },
  { label: "Debate Preparation", icon: Trophy },
  { label: "Leadership and Soft Skills", icon: Users },
  { label: "Sales and Business Development", icon: BarChart3 },
];

const audiences: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
}> = [
  {
    title: "Schools",
    description: "Build confident communicators across your school.",
    icon: GraduationCap,
    href: "#schools",
  },
  {
    title: "Parents and Students",
    description: "Give your child a voice that lasts.",
    icon: Sparkles,
    href: "#parents-and-students",
  },
  {
    title: "Companies and Professionals",
    description: "Communication that closes deals and builds leaders.",
    icon: BriefcaseBusiness,
    href: "#companies-and-professionals",
  },
];

const schoolProgrammes = [
  {
    title: "ECA Public Speaking",
    description: "Weekly after-school classes.",
    icon: Mic2,
  },
  {
    title: "Competitive Debate Preparation",
    description: "Structured training for school teams.",
    icon: Trophy,
  },
  {
    title: "Classroom Debate",
    description: "Lighter, in-house practice designed for younger students and beginners.",
    icon: Presentation,
  },
  {
    title: "School Workshops",
    description: "One-off sessions for a class, year level or whole school.",
    icon: Presentation,
  },
  {
    title: "Storytelling for Younger Students",
    description: "Building imagination, voice, and structure early.",
    icon: Sparkles,
  },
  {
    title: "Student Leadership Programme",
    description: "Confidence, teamwork and soft skills.",
    icon: Users,
  },
  {
    title: "Trainer Development",
    description: "Equip your teachers to run it in-house.",
    icon: GraduationCap,
  },
];

const parentProgrammes = [
  {
    title: "Holiday Workshops",
    description: "Intensive, fun, and ends with a parent showcase.",
    icon: Sparkles,
  },
  {
    title: "Public Speaking for Kids and Teens",
    description: "Confidence, structure and delivery.",
    icon: Mic2,
  },
  {
    title: "Competitive Debate Preparation",
    description: "World Scholar's Cup, ESU and WSDC pathways.",
    icon: Trophy,
  },
  {
    title: "Classroom Debate",
    description: "Lighter, in-house practice designed for younger students and beginners.",
    icon: Presentation,
  },
  {
    title: "1-to-1 Coaching",
    description: "Speeches, interviews and presentations.",
    icon: Target,
  },
];

const companyProgrammes = [
  {
    title: "Sales and Business Development Training",
    description: "Pitching, objection handling and closing.",
    icon: BarChart3,
  },
  {
    title: "Presentation and Public Speaking for Managers",
    description: "Clearer communication when the stakes are high.",
    icon: Presentation,
  },
  {
    title: "Leadership and Team Communication",
    description: "Feedback, soft skills and team building.",
    icon: Handshake,
  },
  {
    title: "Executive and 1-to-1 Coaching",
    description: "Focused support for high-impact moments.",
    icon: ShieldCheck,
  },
  {
    title: "Custom Corporate Workshops",
    description: "Half-day and full-day programmes.",
    icon: Building2,
  },
  {
    title: "HR Operations Training",
    description: "Practical training tailored for HR teams and people operations.",
    icon: Users,
  },
];

const processSteps = [
  {
    title: "Free Consultation",
    description: "We learn your goals, audience and budget.",
  },
  {
    title: "Tailored Programme",
    description: "We recommend the right package and a clear fee.",
  },
  {
    title: "Expert Coach Delivers",
    description: "A specialist coach runs your programme.",
  },
  {
    title: "Measure Progress",
    description: "We track results against your goals.",
  },
];

const clientLogos = [
  { name: "Seven Skies International School", logo: "/assets/client-logos/seven-skies-international-school.png" },
  { name: "Erudite Academy", logo: "/assets/client-logos/erudite-academy.webp" },
  { name: "Toastmasters International", logo: "/assets/client-logos/toastmasters-international.png" },
  { name: "The Writing Space", logo: "/assets/client-logos/the-writing-space.png" },
  { name: "Brightminds Edu", logo: "/assets/client-logos/brightminds-edu.png" },
  { name: "Bank Negara Malaysia", logo: "/assets/client-logos/bank-negara-malaysia.png" },
  { name: "WeWork", logo: "/assets/client-logos/wework.png" },
  { name: "City Storage Systems", logo: "/assets/client-logos/city-storage-systems.png" },
  { name: "Jibble Group", logo: "/assets/client-logos/jibble-group.png" },
  { name: "honestbee", logo: "/assets/client-logos/honestbee.png" },
  { name: "UMAI", logo: "/assets/client-logos/umai.png" },
  { name: "Meritto", logo: "/assets/client-logos/meritto.png" },
  { name: "Pos Malaysia", logo: "/assets/client-logos/pos-malaysia.png" },
  { name: "Swiftcow", logo: "/assets/client-logos/swiftcow.png" },
  { name: "respond.io", logo: "/assets/client-logos/respond-io.png" },
  { name: "EasyEat AI", logo: "/assets/client-logos/easyeat-ai.png" },
];

const schoolLogos = clientLogos.slice(0, 5);
const corporateLogos = clientLogos.slice(5);

const faqs = [
  { question: "How long are programmes and what format do they take?", answer: "Programmes range from focused 90-minute workshops to multi-week coaching tracks. We deliver in person at your school, workplace or venue, with online formats available for selected programmes." },
  { question: "How many people can join a group?", answer: "We work with small coaching groups, classes, year levels and corporate teams. We recommend the right group size during the complimentary consultation so every participant gets meaningful practice." },
  { question: "Can you customise programmes for schools and corporates?", answer: "Yes. School programmes can align to age, curriculum, competitions and safeguarding requirements, while corporate programmes can align to role expectations, sales goals, leadership priorities and business context." },
  { question: "How are trainers vetted and how do you keep children safe?", answer: "Coaches are vetted, trained in the Champions method and cleared to work with young people. We agree clear supervision, venue and communication arrangements with each institution." },
  { question: "How does the complimentary consultation work?", answer: "We learn about your audience, goals, timeline and budget, then recommend a practical programme and next step. The first consultation is complimentary and carries no obligation." },
  { question: "How is pricing structured?", answer: "Fees depend on programme type, duration, group size, delivery format and customisation. We provide a clear proposal and fee after understanding your brief." },
];

function ConsultationLink({ className = "" }: { className?: string }) {
  return (
    <a
      className={`consultation-link ${className}`}
      href={CONSULTATION_URL}
      target="_blank"
      rel="noreferrer"
    >
      {CONSULTATION_LABEL}
    </a>
  );
}

function SectionIntro({ eyebrow: _eyebrow, title, description }: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-intro">
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

function ProgrammeSection({
  id,
  eyebrow,
  title,
  intro,
  programmes,
  muted = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  programmes: Array<{ title: string; description: string; icon: LucideIcon }>;
  muted?: boolean;
}) {
  const categoryIcons: Record<string, LucideIcon> = {
    schools: GraduationCap,
    "parents-and-students": Sparkles,
    "companies-and-professionals": BriefcaseBusiness,
  };
  const CategoryIcon = categoryIcons[id] ?? Target;

  return (
    <section className={`programme-section ${muted ? "section-muted" : ""}`} id={id}>
      <div className="content-wrap">
        <div className={`category-visual category-visual-${id}`} aria-hidden="true">
          <CategoryIcon size={28} strokeWidth={1.5} />
        </div>
        <SectionIntro eyebrow={eyebrow} title={title} description={intro} />
        <div className="programme-grid">
          {programmes.map(programme => {
            const Icon = programme.icon;
            return (
              <article className="programme-card" key={programme.title}>
                <div className="icon-box" aria-hidden="true">
                  <Icon size={21} strokeWidth={1.7} />
                </div>
                <h3>{programme.title}</h3>
                <p>{programme.description}</p>
              </article>
            );
          })}
        </div>
        <ConsultationLink className="section-cta" />
      </div>
    </section>
  );
}

function SilhouetteCard({
  name,
  role,
  description,
  specialty,
  image,
}: {
  name: string;
  role?: string;
  description?: string;
  specialty?: string;
  image?: string;
}) {
  return (
    <article className="person-card">
      {image ? (
        <img className="person-image" src={image} alt={`${name} portrait`} />
      ) : (
        <div className="silhouette" aria-hidden="true">
          <div className="silhouette-head" />
          <div className="silhouette-body" />
        </div>
      )}
      <div>
        <h3>{name}</h3>
        {role ? <p className="person-role">{role}</p> : null}
        {specialty ? <p className="person-specialty">{specialty}</p> : null}
        {description ? <p className="person-description">{description}</p> : null}
      </div>
    </article>
  );
}

function RoutePage({ path }: { path: string }) {
  const pages: Record<string, { title: string; intro: string; items?: Array<{ title: string; description: string; icon: LucideIcon }> }> = {
    "/about/philosophy": { title: "Our Philosophy", intro: "We listen first, diagnose clearly, then build practical communication capability that lasts." },
    "/about/clients": { title: "Our Clients", intro: "Champions Consulting works with schools, education partners, corporate teams and ambitious professionals." },
    "/about/team": { title: "Our Team", intro: "Meet the people who make communication practical, with experience across education, banking, coaching and business." },
    "/about/methodology": { title: "Our Methodology", intro: "Diagnose the brief, train the capability, practise the behaviour and measure progress." },
    "/industries/schools": { title: "Schools", intro: "Build confident communicators across your school with age-appropriate, institution-ready programmes.", items: schoolProgrammes },
    "/industries/parents-and-students": { title: "Parents and Students", intro: "Give your child a voice that lasts through practical speaking, storytelling and debate pathways.", items: parentProgrammes },
    "/industries/companies-and-professionals": { title: "Companies and Professionals", intro: "Communication that closes deals, develops people and builds leaders.", items: companyProgrammes },
    "/careers": { title: "Careers with Champions Consulting", intro: "Join a growing specialist coaching roster where thoughtful trainers turn communication practice into lasting capability." },
    "/faq": { title: "Frequently Asked Questions", intro: "Practical answers about our programmes, delivery, safeguarding, consultation and pricing." },
  };
  const page = pages[path] ?? { title: "Champions Consulting", intro: "Communication, leadership and commercial capability for people and institutions shaping what comes next." };
  return <main className="route-page"><section className="route-hero"><div className="content-wrap"><h1>{page.title}</h1><p>{page.intro}</p><ConsultationLink /></div></section>{page.items ? <section className="programme-section"><div className="content-wrap"><div className="programme-grid">{page.items.map(item => { const Icon=item.icon; return <article className="programme-card" key={item.title}><div className="icon-box"><Icon size={21} /></div><h3>{item.title}</h3><p>{item.description}</p></article>; })}</div></div></section> : <section className="route-content"><div className="content-wrap"><p>{path === "/careers" ? "We are looking for coaches who are rigorous, warm and committed to helping young people and professionals communicate with confidence." : "Every engagement is shaped around the audience, context and outcome. Speak with our team to explore the right next step."}</p>{path === "/careers" ? <div className="route-actions"><a className="consultation-link" href="https://my.jobstreet.com/jobs?advertiserid=63961548&jobId=96310206&type=standard" target="_blank" rel="noreferrer">View roles on JobStreet</a><a className="consultation-link" href="https://my.hiredly.com/champions-consulting-jobs" target="_blank" rel="noreferrer">View roles on Hiredly</a></div> : null}</div></section>}</main>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioMuted, setAudioMuted] = useState(false);
  const clientLogoTrackRef = useRef<Array<HTMLDivElement | null>>([]);
  const audioRef = useRef<HTMLAudioElement>(null);
  const audioVolumeRef = useRef(0.12);
  const audioMutedRef = useRef(false);
  const audioFadeRef = useRef<number | null>(null);

  const fadeAudioTo = (target: number, duration = 280, onComplete?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audioFadeRef.current !== null) cancelAnimationFrame(audioFadeRef.current);
    const clampVolume = (value: number) => Math.min(1, Math.max(0, value));
    const start = clampVolume(audio.volume);
    const safeTarget = clampVolume(target);
    const startedAt = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = progress * (2 - progress);
      audio.volume = clampVolume(start + (safeTarget - start) * eased);
      if (progress < 1) {
        audioFadeRef.current = requestAnimationFrame(animate);
      } else {
        audio.volume = safeTarget;
        audioFadeRef.current = null;
        onComplete?.();
      }
    };
    audioFadeRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 420);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0;
    const startAudio = () => {
      if (audioMutedRef.current) return;
      audio.play().then(() => {
        setAudioPlaying(true);
        if (!audio.muted) fadeAudioTo(audioVolumeRef.current, 420);
      }).catch(() => setAudioPlaying(false));
    };
    const handleVisibility = () => {
      if (document.hidden) {
        audio.pause();
        setAudioPlaying(false);
      } else if (!audio.paused) {
        setAudioPlaying(true);
      }
    };

    startAudio();
    const interactionEvents = ["pointerdown", "keydown", "wheel", "touchstart", "scroll"];
    interactionEvents.forEach(event => window.addEventListener(event, startAudio, { passive: true }));
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      interactionEvents.forEach(event => window.removeEventListener(event, startAudio));
      document.removeEventListener("visibilitychange", handleVisibility);
      if (audioFadeRef.current !== null) cancelAnimationFrame(audioFadeRef.current);
      audio.pause();
    };
  }, []);

  useEffect(() => {
    if (carouselPaused) return;
    const tracks = clientLogoTrackRef.current.filter((track): track is HTMLDivElement => Boolean(track));
    if (!tracks.length) return;

    const advanceCarousel = (track: HTMLDivElement) => {
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + 160, behavior: "smooth" });
    };
    const intervalId = window.setInterval(() => tracks.forEach(advanceCarousel), 2600);
    return () => window.clearInterval(intervalId);
  }, [carouselPaused]);

  const closeMenu = () => setMenuOpen(false);
  const routePath = window.location.pathname;

  const handleLeadSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const institution = String(data.get("institution") ?? "").trim();
    const guide = institution === "Company or professional team" ? "B2B Sales Playbook 101" : "Public Speaking & Debate Strategy 101";
    const body = [
      `Full Name: ${String(data.get("name") ?? "").trim()}`,
      `Valid Email Address: ${String(data.get("email") ?? "").trim()}`,
      `Phone / WhatsApp: ${String(data.get("countryCode") ?? "+60")} ${String(data.get("phone") ?? "").trim()}`,
      `Institution Type: ${institution}`,
      `Guide unlocked: ${guide}`,
      `Enquiry: ${String(data.get("message") ?? "").trim() || "Please share the next steps."}`,
    ].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("New lead enquiry · Champions Consulting")}&body=${encodeURIComponent(body)}`;
  };

  const toggleAudioMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.muted = false;
      audioMutedRef.current = false;
      setAudioMuted(false);
      audio.play().then(() => {
        setAudioPlaying(true);
        fadeAudioTo(audioVolumeRef.current, 420);
      }).catch(() => setAudioPlaying(false));
    } else {
      const shouldMute = !audio.muted;
      if (shouldMute) {
        audio.muted = false;
        audioMutedRef.current = true;
        fadeAudioTo(0, 280, () => { audio.muted = true; });
      } else {
        audio.muted = false;
        audioMutedRef.current = false;
        fadeAudioTo(audioVolumeRef.current, 420);
      }
      setAudioMuted(shouldMute);
      setAudioPlaying(true);
    }
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner content-wrap">
          <a className="text-logo" href="/" aria-label="Champions Consulting home">
            <img src="/assets/champions-navbar-logo.jpg" alt="" aria-hidden="true" />
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <details className="nav-dropdown" onMouseLeave={event => { event.currentTarget.open = false; }}>
              <summary onClick={() => document.getElementById("top")?.scrollIntoView({ behavior: "smooth" })}>About</summary>
              <div className="nav-dropdown-menu">
                <a href="/about/philosophy">Our Philosophy</a>
                <a href="/about/clients">Our Clients</a>
                <a href="/about/team">Our Team</a>
              </div>
            </details>
            <details className="nav-dropdown" onMouseLeave={event => { event.currentTarget.open = false; }}>
              <summary onClick={() => document.getElementById("who-we-are")?.scrollIntoView({ behavior: "smooth" })}>Industries</summary>
              <div className="nav-dropdown-menu">
                <a href="/industries/schools">Schools</a>
                <a href="/industries/parents-and-students">Parents and Students</a>
                <a href="/industries/companies-and-professionals">Companies and Professionals</a>
              </div>
            </details>
            <details className="nav-dropdown nav-services" onMouseEnter={event => { event.currentTarget.open = true; }} onMouseLeave={event => { event.currentTarget.open = false; }}>
              <summary onClick={event => event.preventDefault()}>Services</summary>
              <div className="nav-dropdown-menu"><a href="/about/methodology">Our Methodology</a><a href="/faq">FAQ</a></div>
            </details>
            <a href="/careers">Careers</a>
          </nav>
          <div className="header-action">
            <ConsultationLink />
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(open => !open)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav className="mobile-nav content-wrap" id="mobile-navigation" aria-label="Mobile navigation">
            <details className="nav-dropdown" onMouseLeave={event => { event.currentTarget.open = false; }}>
              <summary onClick={() => document.getElementById("top")?.scrollIntoView({ behavior: "smooth" })}>About</summary>
              <div className="nav-dropdown-menu">
                <a href="/about/philosophy" onClick={closeMenu}>Our Philosophy</a>
                <a href="/about/clients" onClick={closeMenu}>Our Clients</a>
                <a href="/about/team" onClick={closeMenu}>Our Team</a>
              </div>
            </details>
            <details className="nav-dropdown" onMouseLeave={event => { event.currentTarget.open = false; }}>
              <summary onClick={() => document.getElementById("who-we-are")?.scrollIntoView({ behavior: "smooth" })}>Industries</summary>
              <div className="nav-dropdown-menu">
                <a href="/industries/schools" onClick={closeMenu}>Schools</a>
                <a href="/industries/parents-and-students" onClick={closeMenu}>Parents and Students</a>
                <a href="/industries/companies-and-professionals" onClick={closeMenu}>Companies and Professionals</a>
              </div>
            </details>
            <details className="nav-dropdown nav-services" onMouseLeave={event => { event.currentTarget.open = false; }}>
              <summary onClick={event => event.preventDefault()}>Services</summary>
              <div className="nav-dropdown-menu"><a href="/about/methodology" onClick={closeMenu}>Our Methodology</a><a href="/faq" onClick={closeMenu}>FAQ</a></div>
            </details>
            <a href="/careers" onClick={closeMenu}>Careers</a>
            <ConsultationLink />
          </nav>
        ) : null}
      </header>

      {routePath !== "/" ? <RoutePage path={routePath} /> : <main id="top">
        <section className="hero-section">
          <div className="hero-accent hero-accent-one" aria-hidden="true" />
          <div className="hero-accent hero-accent-two" aria-hidden="true" />
          <div className="hero-photo" role="img" aria-label="Kuala Lumpur skyline with the Petronas Twin Towers" />
          <div className="content-wrap hero-content">
            <div className="hero-copy">
              <h1>Building capability that moves people and organisations forward</h1>
              <p className="hero-subtitle">
                We help schools, institutions and organisations develop the communication, leadership and commercial capability that creates lasting progress.
              </p>
              <a className="consultation-link" href={CONSULTATION_URL} target="_blank" rel="noreferrer">Speak with your Consultant today</a>
              <p className="hero-note">We listen, tailor, and grow your people, students, and teams based on your needs.</p>
            </div>
          </div>
        </section>

        <section className="skills-section" aria-label="Our training disciplines">
          <div className="content-wrap skills-grid">
            {skills.map(skill => {
              const Icon = skill.icon;
              return (
                <div className="skill-chip" key={skill.label}>
                  <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                  <span>{skill.label}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="client-carousel" id="client-logos" aria-label="Selected clients and institutions">
          <div className="content-wrap">
            <h2>Selected clients and institutions</h2>
            {[
              ["Schools & Education Partners", schoolLogos],
              ["Corporate Successes", corporateLogos],
            ].map(([label, logos], groupIndex) => (
              <div className="client-logo-group" key={label as string}>
                <h3>{label as string}</h3>
                <div
                  className={`client-logo-track ${carouselPaused ? "is-paused" : ""}`}
                  ref={track => { clientLogoTrackRef.current[groupIndex] = track; }}
                  role="region"
                  tabIndex={0}
                  onMouseEnter={() => setCarouselPaused(true)}
                  onMouseLeave={() => setCarouselPaused(false)}
                  onFocus={() => setCarouselPaused(true)}
                  onBlur={() => setCarouselPaused(false)}
                  aria-label={`${label as string}; hover or focus to pause`}
                >
                  {(logos as typeof clientLogos).map(client => (
                    <div className="client-logo-card" key={client.name}>
                      <img src={client.logo} alt={client.name} loading="lazy" />
                      <span>{client.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="audience-section" id="who-we-are">
          <div className="content-wrap">
            <SectionIntro
              eyebrow="Who we are"
              title="Connecting ambition with practical capability."
              description="Champions Consulting is a Malaysian communication and leadership consultancy working with the people and institutions shaping the next generation."
            />
            <div className="audience-grid">
              {audiences.map(audience => {
                const Icon = audience.icon;
                return (
                  <a className="audience-card" href={audience.href} key={audience.title}>
                    <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                    <h3>{audience.title}</h3>
                    <p>{audience.description}</p>
                    <span className="card-arrow" aria-hidden="true">↗</span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <div id="what-we-do">
          <ProgrammeSection
            id="schools"
            eyebrow="For schools"
            title="Schools"
            intro="Build confident communicators across your school."
            programmes={schoolProgrammes}
          />
          <ProgrammeSection
            id="parents-and-students"
            eyebrow="For families"
            title="Parents and Students"
            intro="Give your child a voice that lasts. Ages 7 to 17, plus young adults."
            programmes={parentProgrammes}
            muted
          />
          <ProgrammeSection
            id="companies-and-professionals"
            eyebrow="For organisations"
            title="Companies and Professionals"
            intro="Communication that closes deals and builds leaders."
            programmes={companyProgrammes}
          />
        </div>

        <section className="process-section" id="our-thinking">
          <div className="content-wrap">
            <SectionIntro
              eyebrow="Our thinking"
              title="Clarity first. Capability next. Progress always."
              description="Our work is grounded in diagnosis, deliberate practice and evidence of progress, not one-size-fits-all training."
            />
            <div className="process-grid">
              {processSteps.map(step => (
                <article className="process-card" key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="team-section" id="our-team">
          <div className="content-wrap">
            <SectionIntro eyebrow="Careers and people" title="People who make communication practical." />
            <div className="leadership-grid">
              <SilhouetteCard
                name="Uma Theven"
                role="Managing Director"
                specialty="Content & Education Specialist · 30+ Years"
                description="A former banking leader with 30+ years of experience shaping people, programmes and high-trust organisations. Uma Theven brings boardroom discipline, educational insight and a clear eye for developing capability that lasts."
                image="/assets/madam-uma.png"
              />
              <SilhouetteCard
                name="Coach Dharshanth"
                role="Head Coach and Programme Lead"
                description="Designs every programme and leads each free consultation. Malaysian World Scholar's Cup Champion, Toastmasters Club President, University of Melbourne graduate, 10+ years in B2B sales."
                image="/assets/coach-dharshanth-final.png"
              />
            </div>
            <div className="coaching-team" id="careers">
              <h3 className="subheading">Careers with Champions Consulting</h3>
              <div className="team-note-card">
                <p className="team-note">Expanding our specialist coaching roster &mdash; every coach is vetted, trained in the Champions method, and cleared to work with young people.</p>
                <a className="text-link" href={`mailto:${EMAIL}`}>Interested in coaching with us?</a>
                <div className="route-actions home-career-actions"><a className="consultation-link career-jobstreet-link" href="https://my.jobstreet.com/jobs?advertiserid=63961548&jobId=96310206&type=standard" target="_blank" rel="noreferrer"><img src="/assets/jobstreet-by-seek.png" alt="JobStreet by Seek" />View roles on JobStreet</a><a className="consultation-link career-hiredly-link" href="https://my.hiredly.com/champions-consulting-jobs" target="_blank" rel="noreferrer"><img src="/assets/hiredly.png" alt="Hiredly" />View roles on Hiredly</a></div>
              </div>
            </div>
          </div>
        </section>

        <section className="lead-enquiry-section" id="lead-enquiry">
          <div className="content-wrap lead-enquiry-layout">
            <SectionIntro eyebrow="Start a conversation" title="Choose the right guide for your next move" description="Submit the form to unlock your FREE downloadable PDF guide immediately." />
            <form className="lead-form" onSubmit={handleLeadSubmit}>
              <div className="lead-form-grid">
                <label>Full Name<input name="name" type="text" autoComplete="name" required /></label>
                <label>Valid Email Address<input name="email" type="email" autoComplete="email" required /></label>
                <label>Phone / WhatsApp Number<div className="phone-field"><select name="countryCode" defaultValue="+60" aria-label="Country code"><option>+60</option><option>+65</option><option>+44</option><option>+1</option></select><input name="phone" type="tel" inputMode="tel" pattern="[0-9 ]{7,15}" placeholder="1125233007" required /></div></label>
                <label>Institution Type<select name="institution" defaultValue="" required><option value="" disabled>Select one</option><option>School or education institution</option><option>Parent or student</option><option>Company or professional team</option></select></label>
              </div>
              <label>What would you like help with?<textarea name="message" rows={3} /></label>
              <button className="lead-form-submit" type="submit">Unlock my FREE guide</button>
              <p className="lead-form-note">Your guide is matched to your institution type and unlocked immediately after submission.</p>
            </form>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="content-wrap faq-layout">
            <SectionIntro eyebrow="Questions" title="FAQ" description="The essentials before we begin." />
            <div className="faq-list">
              {faqs.map(faq => (
                <details className="faq-item" key={faq.question}>
                  <summary>{faq.question}<ChevronDown size={20} strokeWidth={1.6} aria-hidden="true" /></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta-section">
          <div className="hero-accent hero-accent-three" aria-hidden="true" />
          <div className="content-wrap final-cta-content">
              <h2>Make your next move with confidence.</h2>
            <ConsultationLink />
          </div>
        </section>
      </main>}

      <footer className="site-footer" id="contact-us">
        <div className="content-wrap footer-grid">
          <div className="footer-contact">
            <h2>Contact us</h2>
            <p className="footer-location">Head Office: Bangsar, Kuala Lumpur, Malaysia</p>
            <div className="contact-choices" aria-label="Direct contact options">
              <a className="contact-choice" href={`mailto:${EMAIL}`}>
                <Mail size={17} aria-hidden="true" />
                <span>Email us</span>
              </a>
              <a className="contact-choice" href={CONSULTATION_URL} target="_blank" rel="noreferrer">
                <MessageCircle size={17} aria-hidden="true" />
                <span>WhatsApp us</span>
              </a>
            </div>
            <div className="contact-details">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href="tel:+60112523007">011 2523 3007</a>
            </div>
          </div>
          <div className="footer-social">
            <h2>Follow our journey</h2>
            <p className="footer-social-note">Insights, programmes and updates from Champions Consulting.</p>
            <div className="footer-actions" aria-label="Follow Champions Consulting">
              <a className="footer-action" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram Champions Consulting"><Instagram size={18} aria-hidden="true" /></a>
              <a className="footer-action" href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="Facebook Champions Consulting"><Facebook size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <p className="copyright">2027 Champions Consulting. All rights reserved.</p>
        </div>
      </footer>
      <audio ref={audioRef} src="/assets/champions-lounge.mp3" loop preload="auto" aria-hidden="true" />
      <div className="audio-controls" aria-label="Lounge music controls">
        <button
          className="audio-control"
          type="button"
          aria-label={audioPlaying && !audioMuted ? "Mute lounge music" : "Unmute lounge music"}
          aria-pressed={audioMuted}
          onClick={toggleAudioMute}
        >
          {audioPlaying && !audioMuted ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
        </button>
      </div>
      <a className="floating-whatsapp" href={CONSULTATION_URL} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${WHATSAPP_DISPLAY}`}>
        <img src="/assets/whatsapp-icon.png" alt="" aria-hidden="true" />
      </a>
      {showScrollTop ? (
        <button
          className="scroll-top"
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
