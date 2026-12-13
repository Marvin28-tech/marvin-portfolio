import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ElectricBorder from "./components/ElectricBorder.jsx";
import Folder from "./components/Folder/Folder.jsx";
import CircularGallery from "./components/CircularGallery/CircularGallery.jsx";
import DeveloperBook from "./components/Book/DeveloperBook.jsx";
import MaskedHeading from "./components/MaskedHeading/MaskedHeading.jsx";
import GhostFibers from "./components/GhostFibers/GhostFibers.jsx";
import StaggeredMenu from "./components/StaggeredMenu/StaggeredMenu.jsx";
import CardSwap from "./components/CardSwap/CardSwap.jsx";
import { ToolBadge, ToolIcon, STACK_TOOLS } from "./components/ToolBadge.jsx";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Database, Server, Globe, GraduationCap, Award, BriefcaseBusiness,
  ExternalLink, FileText, Check, Copy, Sun, Moon, ChevronUp, Search,
  Layers3, MapPin, Phone, Sparkles, Send, Filter, Clock3, MessageCircle,
  Folder as FolderIcon, LayoutGrid, ChevronDown, Calendar, BookOpen,
  ChevronLeft, ChevronRight
} from "lucide-react";

const profile = {
  name: "Marvin R",
  role: "Java Full Stack Developer",
  location: "Chennai, India",
  email: "marvinr28082003@gmail.com",
  phone: "+91 6381247598",
  linkedin: "https://linkedin.com/in/marvin-r",
  github: "https://github.com/Marvin28-tech",
  resume: "/api/resume",
};

const skills = [
  { title: "Languages", icon: Code2, items: ["Java", "JavaScript (ES6+)", "SQL"] },
  { title: "Backend", icon: Server, items: ["Spring Boot", "Spring Data JPA", "Spring Security", "Hibernate", "RESTful APIs", "JWT Authentication", "Maven"] },
  { title: "Frontend", icon: Globe, items: ["React.js", "Axios", "React Router", "Tailwind CSS", "HTML5", "CSS3"] },
  { title: "Database", icon: Database, items: ["MySQL", "MongoDB"] },
  { title: "Tools & Testing", icon: Layers3, items: ["Git", "GitHub", "Postman", "Swagger / OpenAPI", "IntelliJ IDEA", "VS Code", "JUnit", "Mockito"] },
  { title: "Concepts & Deployment", icon: BriefcaseBusiness, items: ["OOP", "REST API Design", "RBAC", "MVC", "SDLC", "Render", "Railway", "Vercel"] },
];

const brandLogos = {
  "Languages": { color: "#E76F00", path: "M11.915 0 11.7.215C9.515 2.4 7.47 6.39 6.046 10.483c-1.064 1.024-3.633 2.81-3.711 3.551-.093.87 1.746 2.611 1.55 3.235-.198.625-1.304 1.408-1.014 1.939.1.188.823.011 1.277-.491a13.4 13.4 0 0 0-.017 2.14c.076.906.27 1.668.643 2.232.372.563.956.911 1.667.911.397 0 .727-.114 1.024-.264.298-.149.571-.33.91-.5.68-.34 1.634-.666 3.53-.604 1.903.062 2.872.39 3.559.704s1.15.664 1.925.664c.767 0 1.395-.336 1.807-.9.412-.563.631-1.33.72-2.24.06-.623.055-1.32 0-2.066.454.45 1.117.604 1.213.424.29-.53-.816-1.314-1.013-1.937-.198-.624 1.642-2.366 1.549-3.236-.08-.748-2.707-2.568-3.748-3.586C16.428 6.374 14.308 2.394 12.13.215zm.175 6.038a2.95 2.95 0 0 1 2.943 2.942 2.95 2.95 0 0 1-2.943 2.943A2.95 2.95 0 0 1 9.148 8.98a2.95 2.95 0 0 1 2.942-2.942M8.685 7.983a3.5 3.5 0 0 0-.145.997c0 1.951 1.6 3.55 3.55 3.55s3.55-1.598 3.55-3.55q-.002-.495-.132-.951.502.143.915.336a43 43 0 0 1 2.042 5.829c.678 2.545 1.01 4.92.846 6.607-.082.844-.29 1.51-.606 1.94-.315.431-.713.651-1.315.651-.593 0-.932-.27-1.673-.61-.741-.338-1.825-.694-3.792-.758-1.974-.064-3.073.293-3.821.669-.375.188-.659.373-.911.5s-.466.2-.752.2c-.53 0-.876-.209-1.16-.64-.285-.43-.474-1.101-.545-1.948-.141-1.693.176-4.069.823-6.614a43 43 0 0 1 1.934-5.783c.348-.167.749-.31 1.192-.425m-3.382 4.362a.2.2 0 0 1 .13.031c-.166.56-.323 1.116-.463 1.665a34 34 0 0 0-.547 2.555 4 4 0 0 0-.2-.39c-.58-1.012-.914-1.642-1.16-2.08.315-.24 1.679-1.755 2.24-1.781m13.394.01c.562.027 1.926 1.543 2.24 1.783-.246.438-.58 1.068-1.16 2.08a4 4 0 0 0-.163.309 32 32 0 0 0-.562-2.49 41 41 0 0 0-.482-1.652.2.2 0 0 1 .127-.03" },
  "Backend": { color: "#6DB33F", path: "m23.693 10.706-4.73-8.185c-.41-.71-1.417-1.294-2.24-1.294h-9.45c-.82 0-1.831.584-2.24 1.294L.306 10.706c-.41.71-.41 1.873 0 2.584l4.725 8.189c.41.71 1.417 1.294 2.24 1.294h9.455c.82 0 1.826-.584 2.24-1.294l4.726-8.19c.41-.71.41-1.873 0-2.583zM10.976 5.755c0-.537.438-.975.974-.975s.975.438.975.975v5.821a.976.976 0 0 1-1.948 0zm.974 12.43a6.616 6.616 0 0 1-6.607-6.609A6.64 6.64 0 0 1 8.01 6.272a.866.866 0 0 1 1.214.18.866.866 0 0 1-.178 1.213 4.876 4.876 0 0 0 5.812 7.827 4.88 4.88 0 0 0 1.967-3.916 4.9 4.9 0 0 0-1.986-3.925.87.87 0 0 1-.183-1.214.87.87 0 0 1 1.214-.183 6.63 6.63 0 0 1 2.687 5.322 6.613 6.613 0 0 1-6.608 6.608" },
  "Frontend": { color: "#61DAFB", path: "M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236m2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38a2.17 2.17 0 0 0-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44a23.5 23.5 0 0 0-3.107-.534A24 24 0 0 0 12.769 4.7c1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442a23 23 0 0 0-3.113.538 15 15 0 0 1-.254-1.42c-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05q.684.704 1.36 1.564c-.44-.02-.89-.034-1.345-.034q-.691-.001-1.36.034c.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093q.61.874 1.183 1.86.557.961 1.018 1.946c-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87a25.6 25.6 0 0 1-4.412.005 27 27 0 0 1-1.183-1.86q-.557-.961-1.018-1.946a25 25 0 0 1 1.013-1.954c.38-.66.773-1.286 1.18-1.868A25 25 0 0 1 12 8.098zm-3.635.254c-.24.377-.48.763-.704 1.16q-.336.585-.635 1.174c-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0q1.044.153 2.006.387c-.18.632-.405 1.282-.66 1.933a25.952 25.952 0 0 0-1.345-2.32zm3.063.675q.727.226 1.375.498c1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493a24 24 0 0 0-1.1-2.98c.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98a23 23 0 0 0-1.086 2.964c-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474s1.12-1.742 2.852-2.476c.42-.18.88-.342 1.356-.494m11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39a26 26 0 0 0 1.341-2.338zm-9.945.02c.2.392.41.783.64 1.175q.345.586.705 1.143a22 22 0 0 1-2.006-.386c.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295a1.2 1.2 0 0 1-.553-.132c-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64q.661.032 1.345.034.691.001 1.36-.034c-.44.572-.895 1.095-1.345 1.565q-.684-.706-1.36-1.565" },
  "Database": { color: "#47A248", path: "M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A74 74 0 0 1 11.91 24h.481a29 29 0 0 1 .51-3.07c.417-.296.604-.463.85-.693a11.34 11.34 0 0 0 3.639-8.464c.01-.814-.103-1.662-.197-2.218m-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405" },
  "Tools & Testing": { color: "#F05032", path: "M23.546 10.93 13.067.452a1.55 1.55 0 0 0-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 0 1 2.327 2.341l2.658 2.66a1.838 1.838 0 0 1 1.9 3.039 1.837 1.837 0 0 1-2.6 0 1.85 1.85 0 0 1-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348a1.85 1.85 0 0 1 0 2.6 1.844 1.844 0 0 1-2.609 0 1.834 1.834 0 0 1 0-2.598c.182-.18.387-.316.605-.406V8.835a1.834 1.834 0 0 1-.996-2.41L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477a1.545 1.545 0 0 0 2.186 0l10.43-10.43a1.544 1.544 0 0 0 0-2.187" },
  "Concepts & Deployment": { color: null, path: "m12 1.608 12 20.784H0Z" },
};

function BrandLogo({ title, Fallback }) {
  const logo = brandLogos[title];
  if (!logo) return <Fallback size={20}/>;
  return <svg viewBox="0 0 24 24" width="22" height="22" role="img" aria-label={`${title} logo`} className={logo.color ? undefined : "vercel-logo"} fill={logo.color || "currentColor"}><path d={logo.path}/></svg>;
}

const projects = [
  {
    id: "job-portal",
    number: "01",
    name: "Job Portal",
    category: "Backend",
    type: "Full-stack web application",
    description: "A job portal application for managing job listings, job applications and user accounts. Built RESTful APIs and designed a relational SQL database schema.",
    details: [
      "Created RESTful APIs to manage job listings, applications and user accounts.",
      "Designed a relational SQL database schema for users, jobs and applications.",
      "Focused on separating application responsibilities and keeping data structured."
    ],
    stack: ["Java", "Spring Boot", "MySQL", "Hibernate JPA", "RESTful APIs", "JWT Authentication", "Postman", "Maven", "IntelliJ IDEA", "Git"],
    github: "https://github.com/Marvin28-tech",
    live: "",
    icon: BriefcaseBusiness,
  },
  {
    id: "gaming-website",
    number: "02",
    name: "Gaming Website",
    category: "Frontend",
    type: "Web application",
    description: "A gaming website with a responsive, component-based React interface and Java backend logic connected through REST APIs.",
    details: [
      "Built a responsive, component-based user interface using React.js.",
      "Implemented backend logic in Java.",
      "Connected frontend and backend through REST APIs."
    ],
    stack: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3", "Vite", "Axios", "VS Code", "Git", "REST APIs"],
    github: "https://github.com/Marvin28-tech",
    live: "",
    icon: Globe,
  },
  {
    id: "greenlogichain",
    number: "03",
    name: "Energy Efficient Blockchain Logistics",
    category: "Full Stack",
    type: "Academic / research project",
    description: "A blockchain-based logistics and transportation management project focused on shipment lifecycle visibility and energy-aware logistics.",
    details: [
      "Presented the related research paper at ICETEMA-2K26.",
      "Project theme: energy-efficient blockchain for logistics and transportation management.",
      "Add your verified repository and implemented feature list before publishing."
    ],
    stack: ["React.js", "Spring Boot", "Java", "MySQL", "MongoDB", "Blockchain / Web3", "Tailwind CSS", "REST APIs", "Postman", "Docker", "Git & GitHub"],
    github: "https://github.com/Marvin28-tech",
    live: "",
    icon: Database,
  },
];

const navLinks = [
  ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"],
  ["Education", "#education"], ["Contact", "#contact"]
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mb-12">
      <p className="section-kicker mb-3">{eyebrow}</p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="muted mt-4 max-w-2xl leading-7">{description}</p>}
    </motion.div>
  );
}

function Navbar({ active, light, setLight, links }) {
  const menuItems = links.map(([label, href]) => ({
    label,
    link: href,
    ariaLabel: `Navigate to ${label}`
  }));

  const socialLinks = [
    { label: "GitHub", link: profile.github },
    { label: "LinkedIn", link: profile.linkedin },
    { label: "Email", link: `mailto:${profile.email}` },
  ];

  return (
    <StaggeredMenu
      position="right"
      colors={light ? ['#e0e7ff', '#c4b5fd', '#8b5cf6', '#6d28d9'] : ['#1e1b4b', '#312e81', '#6d28d9', '#8b5cf6']}
      accentColor={light ? '#6d28d9' : '#8b5cf6'}
      menuButtonColor={light ? '#0f172a' : '#ffffff'}
      openMenuButtonColor={light ? '#0f172a' : '#ffffff'}
      items={menuItems}
      socialItems={socialLinks}
      displaySocials={true}
      displayItemNumbering={true}
      isFixed={true}
      closeOnClickAway={true}
      logo={
        <a href="#home" className="font-display text-xl font-bold tracking-tight text-white light-mode:text-slate-900">
          marvin<span className="text-violet-400">.</span>
        </a>
      }
      extraHeaderContent={
        <>
          <div className="hidden md:flex items-center gap-6 mr-1">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className={`nav-link text-sm font-medium ${active === href.slice(1) ? "nav-active" : ""}`}
              >
                {label}
              </a>
            ))}
          </div>
          <button
            onClick={() => setLight(!light)}
            className="icon-button"
            aria-label="Toggle color theme"
          >
            {light ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <a
            href="#contact"
            className="hidden sm:inline-flex rounded-full border border-violet-400/40 px-3.5 py-1.5 text-xs text-violet-700 dark:text-violet-200 font-semibold transition hover:bg-violet-400/10"
          >
            Let's talk <ArrowUpRight className="ml-1 inline" size={14} />
          </a>
        </>
      }
    />
  );
}

function Hero({ notify, light }) {
  return (
    <section id="home" className="hero-workspace relative flex min-h-[790px] items-center overflow-hidden pt-20">
      {/* Interactive 3D GhostFibers WebGL background */}
      <div className="absolute inset-0 z-0">
        <GhostFibers
          glowColor={light ? "#7c3aed" : "#8b5cf6"}
          secondaryColor={light ? "#0284c7" : "#06b6d4"}
          lineColor={light ? "#6366f1" : "#e0e7ff"}
          lightMode={light}
          speed={0.4}
          scale={1.15}
          rotation={18}
          waves={1.2}
          twist={1.3}
          threads={76}
          density={1.05}
          thickness={1.1}
          glow={light ? 0.35 : 0.85}
          brightness={light ? 0.85 : 1.05}
          particles={0.65}
          sparkle={0.6}
          hoverEffect="focus"
          mouseInteraction={true}
          pulseOnClick={true}
          className="w-full h-full"
        />
      </div>
      <div className="hero-video-overlay pointer-events-none z-[1]"/>
      <div className="grid-bg absolute inset-0 pointer-events-none z-[1]"/>
      <div className="container-width relative z-10 py-24 max-w-4xl">
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .11 } } }}>
          <motion.div variants={fadeUp} className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]"/> Open to opportunities · {profile.location}
          </motion.div>
          <motion.p variants={fadeUp} className="section-kicker mb-3">Hello, I'm</motion.p>
          <motion.div variants={fadeUp} className="mb-2 -ml-0.5 max-w-2xl">
            <MaskedHeading
              text={profile.name}
              tag="h1"
              align="left"
              mediaType="video"
              src="/hero-bg.mp4"
              poster="/workspace-bg.png"
              fillScale={1.3}
              parallax={24}
              drift={16}
              hoverZoom={0.08}
              spotlight={true}
              spotlightRadius={180}
              reveal="rise"
              duration={1.2}
              weight={800}
              tracking={-0.03}
              textScale={0.145}
              outline={true}
              outlineColor={light ? "rgba(109, 40, 217, 0.45)" : "rgba(196, 181, 253, 0.4)"}
              outlineWidth={1.5}
              className="font-display tracking-tight text-white select-none"
            />
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-display mt-5 text-2xl font-medium text-slate-300 sm:text-3xl">{profile.role}</motion.h2>
          <motion.p variants={fadeUp} className="muted mt-6 max-w-2xl text-base leading-8 sm:text-lg">I enjoy building reliable, readable software and thoughtful web experiences. I focus on clean code, solving problems and continuously improving as a developer.</motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="primary-button">Explore my work <ArrowRight className="ml-2 inline" size={16}/></a>
            <a href={profile.resume} download className="secondary-button"><FileText className="mr-2 inline" size={16}/> Download CV</a>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-10 flex items-center gap-5 text-slate-400">
            <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer" className="social-link"><Github/></a>
            <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer" className="social-link"><Linkedin/></a>
            <button aria-label="Copy email" onClick={() => { navigator.clipboard?.writeText(profile.email); notify("Email address copied"); }} className="social-link"><Copy/></button>
          </motion.div>
        </motion.div>
      </div>
      <a href="#about" aria-label="Scroll to about" className="absolute bottom-7 left-1/2 -translate-x-1/2 text-slate-500 transition hover:text-violet-300"><ArrowDown className="animate-bounce"/></a>
    </section>
  );
}

function Marquee({ skills: currentSkills }) {
  const source = Array.isArray(currentSkills) && currentSkills.length > 0 ? currentSkills : skills;
  const items = source.flatMap(s => (Array.isArray(s.items) ? s.items : []));
  return <div className="marquee" aria-hidden="true"><div className="marquee-track">{[...items, ...items].map((t, i) => <span key={i}>{t}</span>)}</div></div>;
}

function About({ light }) {
  return (
    <section id="about" className="section-pad page-bg page-bg-about relative overflow-hidden">
      <div className="container-width">
        <SectionHeading
          eyebrow="A little about me"
          title="Developer mindset. Continuous growth."
          description="An interactive engineering journal on software craftsmanship, full-stack discipline, and building clean systems. Flip through the chapters below."
        />
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <DeveloperBook light={light} />
        </motion.div>
      </div>
    </section>
  );
}

const escapeXml = (str) =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const makeSkillCard = (name, cat, c1, c2, symbol) => {
  const cleanId = name.replace(/[^a-zA-Z0-9]/g, '');
  const safeName = escapeXml(name);
  const safeCat = escapeXml(cat.toUpperCase());
  const safeSymbol = escapeXml(symbol);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="770" viewBox="0 0 600 770">
  <defs>
    <linearGradient id="g_${cleanId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <linearGradient id="shine_${cleanId}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <!-- Card Background with Gradient -->
  <rect width="600" height="770" rx="36" fill="url(#g_${cleanId})"/>
  <!-- Top Ambient Glass Highlight -->
  <rect width="600" height="340" rx="36" fill="url(#shine_${cleanId})"/>
  <!-- Inner Glass Border -->
  <rect x="20" y="20" width="560" height="730" rx="28" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="2.5"/>
  <!-- Glowing Center Symbol Badge -->
  <circle cx="300" cy="265" r="110" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.3)" stroke-width="3"/>
  <circle cx="300" cy="265" r="90" fill="rgba(0,0,0,0.18)"/>
  <text x="300" y="278" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="${symbol.length > 5 ? '28' : '36'}" font-weight="900" fill="#ffffff" letter-spacing="2" text-anchor="middle">${safeSymbol}</text>
  <!-- Title -->
  <text x="300" y="465" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="44" font-weight="bold" fill="#ffffff" text-anchor="middle">${safeName}</text>
  <!-- Category Pill -->
  <rect x="150" y="505" width="300" height="42" rx="21" fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
  <text x="300" y="532" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="800" fill="rgba(255,255,255,0.95)" letter-spacing="3" text-anchor="middle">${safeCat}</text>
</svg>`;
  try {
    const base64 = typeof window !== 'undefined'
      ? window.btoa(unescape(encodeURIComponent(svg)))
      : Buffer.from(svg).toString('base64');
    return `data:image/svg+xml;base64,${base64}`;
  } catch {
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }
};

const skillGalleryItems = [
  {
    image: makeSkillCard("Java", "Core Language", "#ea580c", "#c2410c", "JAVA"),
    text: "Java (SE/EE)",
    description: "Core language: OOP principles, multithreading, collections, exception handling, and streams."
  },
  {
    image: makeSkillCard("Spring Boot", "Backend Framework", "#15803d", "#166534", "SPRING"),
    text: "Spring Boot",
    description: "Enterprise backend: Spring Data JPA, Spring Security, Hibernate ORM, and RESTful APIs."
  },
  {
    image: makeSkillCard("React.js", "Frontend Library", "#0284c7", "#0369a1", "REACT"),
    text: "React.js",
    description: "Component architecture: Hooks, React Router, state management, Axios, and virtual DOM."
  },
  {
    image: makeSkillCard("JavaScript", "Web Language", "#ca8a04", "#a16207", "JS"),
    text: "JavaScript ES6+",
    description: "Modern JavaScript: Async/Await, promises, event loop, closures, and DOM manipulation."
  },
  {
    image: makeSkillCard("MySQL", "Relational DB", "#0f766e", "#115e59", "SQL"),
    text: "MySQL / SQL",
    description: "Database engineering: Schema normalization, complex joins, indexing, and query optimization."
  },
  {
    image: makeSkillCard("MongoDB", "NoSQL Database", "#15803d", "#14532d", "MONGO"),
    text: "MongoDB",
    description: "Document storage: Schema flexibility, JSON-like BSON documents, and aggregation pipelines."
  },
  {
    image: makeSkillCard("REST APIs", "API Architecture", "#7c3aed", "#5b21b6", "REST"),
    text: "RESTful APIs",
    description: "Service design: Clean endpoint conventions, HTTP status codes, request/response models."
  },
  {
    image: makeSkillCard("Tailwind CSS", "Styling & UI", "#0891b2", "#0e7490", "TAILWIND"),
    text: "Tailwind CSS",
    description: "Utility-first design: Responsive layouts, custom design systems, and modern aesthetic animations."
  },
  {
    image: makeSkillCard("Git & GitHub", "Version Control", "#dc2626", "#b91c1c", "GIT"),
    text: "Git & GitHub",
    description: "Source code management: Branching, merging, pull requests, and collaborative Git workflows."
  },
  {
    image: makeSkillCard("Postman", "API Testing", "#ea580c", "#9a3412", "POSTMAN"),
    text: "Postman & APIs",
    description: "Testing & documentation: Automated test scripts, OpenAPI/Swagger specifications, and mock servers."
  },
  {
    image: makeSkillCard("Hibernate JPA", "ORM & Data", "#4f46e5", "#3730a3", "JPA"),
    text: "Hibernate JPA",
    description: "Object-Relational Mapping: Entity lifecycle, HQL queries, caching, and database relationships."
  },
  {
    image: makeSkillCard("Deployment", "Cloud Hosting", "#475569", "#1e293b", "CLOUD"),
    text: "Deployment",
    description: "Production releases: Render, Railway, Vercel, environment configs, and continuous delivery."
  }
];

function Skills({ light, skills: initialSkills }) {
  const [list, setList] = useState(initialSkills || skills);
  const [viewMode, setViewMode] = useState("wheel");

  useEffect(() => {
    if (initialSkills && initialSkills.length > 0) {
      setList(initialSkills);
    }
  }, [initialSkills]);

  useEffect(() => {
    fetch("/api/skills").then(r => (r.ok ? r.json() : Promise.reject())).then(data => {
      if (!Array.isArray(data) || data.length === 0) return;
      const icons = Object.fromEntries(skills.map(x => [x.title, x.icon]));
      setList(data.map(x => ({ ...x, icon: icons[x.title] || Code2, items: Array.isArray(x.items) ? x.items : [] })));
    }).catch(() => {});
  }, []);

  const galleryItems = useMemo(() => {
    if (!list || list.length === 0) return skillGalleryItems;
    const existingMap = new Map(skillGalleryItems.map(item => [item.text.toLowerCase(), item]));
    const palette = [
      ["#ea580c", "#c2410c"],
      ["#15803d", "#166534"],
      ["#0284c7", "#0369a1"],
      ["#ca8a04", "#a16207"],
      ["#0f766e", "#115e59"],
      ["#7c3aed", "#5b21b6"],
      ["#0891b2", "#0e7490"],
      ["#dc2626", "#b91c1c"],
      ["#4f46e5", "#3730a3"],
    ];

    const cards = [];
    let pIdx = 0;
    for (const cat of list) {
      const catItems = Array.isArray(cat.items) ? cat.items : [];
      for (const skillName of catItems) {
        const key = skillName.toLowerCase();
        if (existingMap.has(key)) {
          cards.push(existingMap.get(key));
        } else {
          const [c1, c2] = palette[pIdx % palette.length];
          pIdx++;
          const cleanSymbol = skillName.replace(/[^a-zA-Z0-9]/g, "").slice(0, 7).toUpperCase() || "SKILL";
          cards.push({
            image: makeSkillCard(skillName, cat.title, c1, c2, cleanSymbol),
            text: skillName,
            description: `${skillName} technology within ${cat.title}.`
          });
        }
      }
    }
    return cards.length >= 3 ? cards : skillGalleryItems;
  }, [list]);

  return <section id="skills" className="section-pad border-y border-white/5 bg-[#0b0f19] page-bg page-bg-skills">
    <div className="container-width">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker mb-3">What I work with</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">Technical skills</h2>
          <p className="muted mt-4 max-w-2xl leading-7">Technologies and concepts listed in my resume. Rotate the 3D gallery or explore the category grid.</p>
        </div>
        <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1 text-xs shrink-0 light-mode:border-slate-300 light-mode:bg-slate-100">
          <button
            type="button"
            onClick={() => setViewMode("wheel")}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium transition ${viewMode === "wheel" ? "bg-violet-600 text-white shadow-sm" : "text-slate-300 light-mode:text-slate-700 hover:text-white light-mode:hover:text-slate-900"}`}
            aria-label="3D Wheel Gallery view"
          >
            <Sparkles size={14}/> 3D Wheel
          </button>
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium transition ${viewMode === "grid" ? "bg-violet-600 text-white shadow-sm" : "text-slate-300 light-mode:text-slate-700 hover:text-white light-mode:hover:text-slate-900"}`}
            aria-label="Grid view"
          >
            <LayoutGrid size={14}/> Category Grid
          </button>
        </div>
      </div>

      {viewMode === "wheel" && (
        <div className="space-y-4">
          <p className="text-center text-xs text-slate-300 light-mode:text-slate-600">
            Drag or scroll to rotate the 3D skills ribbon · Click any card to open its description
          </p>
          <div className="glass rounded-3xl p-4 md:p-6 h-[440px] md:h-[480px] w-full overflow-hidden relative">
            <CircularGallery
              items={galleryItems}
              bend={2.6}
              textColor={light ? "#0f172a" : "#ffffff"}
              autoScroll={0.25}
              borderRadius={0.06}
              scrollSpeed={1.8}
              wave={0.4}
              shadow={0.3}
            />
          </div>
        </div>
      )}

      {viewMode === "grid" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(({ title, icon: Icon, items }, i) => <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .05 }} className="glass card-hover rounded-2xl p-6">
            <div className="mb-5 flex items-center gap-3"><div className="rounded-xl bg-violet-400/10 p-2.5 text-violet-300" style={brandLogos[title]?.color ? { backgroundColor: brandLogos[title].color + "1f" } : undefined}><BrandLogo title={title} Fallback={Icon}/></div><h3 className="font-display font-semibold text-white">{title}</h3></div>
            <div className="flex flex-wrap gap-2">{items.map(item => <ToolBadge key={item} name={item} size="sm" />)}</div>
          </motion.div>)}
        </div>
      )}
    </div>
  </section>;
}

function ProjectModal({ project, onClose, light }) {
  useEffect(() => {
    if (!project) return;
    const onKey = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [project, onClose]);
  return <AnimatePresence>{project && <motion.div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <motion.div role="dialog" aria-modal="true" aria-labelledby="project-title" initial={{ opacity: 0, y: 24, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18 }} className="glass max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl p-7 sm:p-9">
      <div className="flex items-start justify-between"><p className="section-kicker">{project.type}</p><button onClick={onClose} className="icon-button" aria-label="Close project details"><X size={18}/></button></div>
      <h3 id="project-title" className="font-display mt-3 text-2xl font-semibold text-white light-mode:text-slate-900">{project.name}</h3>
      <p className="muted mt-4 leading-7 text-slate-200 light-mode:text-slate-700">{project.description}</p>
      <h4 className="mt-7 font-semibold text-white light-mode:text-slate-900">Project highlights</h4>
      <ul className="mt-3 space-y-3">{(project.details || []).map(d => <li key={d} className="flex gap-3 text-sm leading-6 text-slate-200 light-mode:text-slate-800 font-medium"><Check className="mt-1 shrink-0 text-violet-400 light-mode:text-violet-700" size={16}/>{d}</li>)}</ul>
      <h4 className="mt-7 font-semibold text-white light-mode:text-slate-900 flex items-center gap-2">
        <Sparkles size={16} className="text-violet-400" /> Tools &amp; Technologies Stack
      </h4>
      <div className="mt-3 flex flex-wrap gap-2">
        {(project.stack || []).map(s => (
          <ToolBadge key={s} name={s} showCategory={true} />
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">{project.github && <a className="primary-button" href={project.github} target="_blank" rel="noreferrer">GitHub profile <Github className="ml-2" size={16}/></a>}{project.live && <a className="secondary-button" href={project.live} target="_blank" rel="noreferrer">Live demo <ExternalLink className="ml-2" size={15}/></a>}</div>
      <p className="muted mt-4 text-xs text-slate-300 light-mode:text-slate-600">Replace the GitHub profile URL with this project's exact repository before publishing.</p>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}

function Projects({ light }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [activeStackTool, setActiveStackTool] = useState("Frontend");
  const [viewMode, setViewMode] = useState("folders");
  const [selected, setSelected] = useState(null);
  const [list, setList] = useState(projects);
  useEffect(() => {
    fetch("/api/projects").then(r => (r.ok ? r.json() : Promise.reject())).then(data => {
      if (!Array.isArray(data) || data.length === 0) return;
      setList(data.map((p, i) => {
        let details = [];
        if (Array.isArray(p.details)) details = p.details;
        else if (typeof p.details === "string") {
          try { details = JSON.parse(p.details); } catch { details = p.details ? [p.details] : []; }
        }
        let stack = [];
        if (Array.isArray(p.stack)) stack = p.stack;
        else if (typeof p.stack === "string") {
          try { stack = JSON.parse(p.stack); } catch { stack = p.stack ? p.stack.split(",").map(s => s.trim()) : []; }
        }
        return {
          ...p,
          details: Array.isArray(details) ? details : [],
          stack: Array.isArray(stack) ? stack : [],
          number: String(i + 1).padStart(2, "0"),
          icon: p.category === "Backend" ? BriefcaseBusiness : p.category === "Frontend" ? Globe : Database,
        };
      }));
    }).catch(() => {});
  }, []);
  const categories = ["All", "Frontend", "Backend", "Full Stack"];
  const shown = useMemo(() => list.filter(p => {
    const stackStr = Array.isArray(p.stack) ? p.stack.join(" ") : "";
    const matchesFilter = filter === "All" || p.category === filter;
    const matchesQuery = `${p.name} ${p.description} ${stackStr}`.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  }), [list, filter, query]);

  const categoryColors = {
    Backend: "#3b82f6",
    Frontend: "#8b5cf6",
    "Full Stack": "#10b981",
  };

  return <section id="projects" className="section-pad page-bg page-bg-projects">
    <div className="container-width">
      <SectionHeading eyebrow="Selected work" title="Projects I've built" description="Explore the applications and research work I've worked on. Select a project to view more details."/>
      
      {/* Interactive Project Tools by Architecture Stack */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-10 rounded-3xl p-5 sm:p-7 border border-slate-200 project-toolkit-white shadow-xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-violet-700">Project Toolkit</span>
              <span className="rounded-full bg-violet-100 border border-violet-200 px-2.5 py-0.5 text-[10px] text-violet-800 font-mono font-semibold">
                Tool Names with Icons
              </span>
            </div>
            <h3 className="font-display text-xl font-bold !text-slate-900 mt-1">
              Tools by Architecture ({activeStackTool})
            </h3>
            <p className="text-xs !text-slate-600 mt-1 font-medium">
              Interactive tool stack for frontend, backend, and full stack projects.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-slate-100 border border-slate-200 shrink-0 self-start sm:self-auto">
            {["Frontend", "Backend", "Full Stack"].map(st => (
              <button
                key={st}
                type="button"
                onClick={() => { setActiveStackTool(st); setFilter(st); }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition flex items-center gap-2 ${
                  activeStackTool === st
                    ? "bg-violet-600 text-white shadow-md shadow-violet-600/30"
                    : "text-slate-700 hover:text-slate-900 hover:bg-slate-200/60"
                }`}
              >
                <ToolIcon name={st === "Frontend" ? "React.js" : st === "Backend" ? "Spring Boot" : "Blockchain / Web3"} size={14} />
                <span>{st}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-2.5 pt-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {STACK_TOOLS[activeStackTool]?.map(t => (
            <div
              key={t.name}
              className="tool-card-tile flex flex-col gap-1 rounded-xl p-3 border border-slate-200 bg-slate-50 hover:bg-white hover:border-violet-300 transition"
            >
              <div className="flex items-center">
                <ToolBadge name={t.name} size="sm" />
              </div>
              <span className="tool-role-desc text-[11px] font-medium pl-0.5 mt-0.5 line-clamp-1" title={t.role}>
                {t.role}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map(c => <button key={c} onClick={() => setFilter(c)} className={`filter-button ${filter === c ? "filter-active" : ""}`}>{c}</button>)}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1 text-xs">
            <button
              type="button"
              onClick={() => setViewMode("folders")}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium transition ${viewMode === "folders" ? "bg-violet-500 text-white shadow-sm" : "text-slate-300 light-mode:text-slate-700 hover:text-white light-mode:hover:text-slate-900"}`}
              aria-label="3D Folders view"
            >
              <FolderIcon size={14}/> 3D Folders
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium transition ${viewMode === "grid" ? "bg-violet-500 text-white shadow-sm" : "text-slate-300 light-mode:text-slate-700 hover:text-white light-mode:hover:text-slate-900"}`}
              aria-label="Grid view"
            >
              <LayoutGrid size={14}/> Grid
            </button>
          </div>
          <label className="search-field"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search projects..." aria-label="Search projects"/></label>
        </div>
      </div>

      {viewMode === "folders" && (
        <div className="space-y-4">
          <p className="text-center text-xs text-slate-300 light-mode:text-slate-600">
            Click any folder to peek inside · Click a document to focus or view details · Drag documents out onto the desk!
          </p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
            {shown.map((project, i) => {
              const Icon = project.icon;
              const color = categoryColors[project.category] || "#8b5cf6";
              const items = [
                {
                  title: project.name,
                  description: `${project.type} · ${project.category}`
                },
                {
                  title: "Tech Stack",
                  description: project.stack.join(" · ")
                },
                {
                  title: "Highlights",
                  description: project.details?.[0] || project.description
                },
                ...(project.image ? [{ image: project.image, title: project.name }] : [])
              ];

              return (
                <motion.div
                  key={project.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass flex flex-col items-center justify-between rounded-3xl p-6 w-full max-w-[340px] text-center"
                >
                  <div className="flex items-center justify-between w-full mb-2 text-xs">
                    <span className="font-semibold text-violet-300">{project.category}</span>
                    <span className="font-display font-bold text-violet-300/90 light-mode:text-violet-700">{project.number}</span>
                  </div>

                  <div className="my-2 py-2 flex items-center justify-center min-h-[250px] w-full overflow-visible">
                    <Folder
                      label={project.name}
                      items={items}
                      mode={i % 2 === 0 ? "flap" : "book"}
                      variant="solid"
                      color={color}
                      theme={light ? "light" : "dark"}
                      layout="spread"
                      size={0.92}
                      draggable={true}
                      zoomOnClick={true}
                      onItemClick={() => setSelected(project)}
                    />
                  </div>

                  <div className="w-full mt-4 border-t border-white/10 pt-4 flex items-center justify-between">
                    <button
                      onClick={() => setSelected(project)}
                      className="text-xs font-semibold text-violet-300 transition hover:text-violet-200 flex items-center gap-1"
                    >
                      Full details <ArrowUpRight size={14} />
                    </button>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`GitHub for ${project.name}`}
                        className="social-link !w-8 !h-8"
                      >
                        <Github size={15} />
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {viewMode === "grid" && (
        <div className="grid gap-5 md:grid-cols-2">
          {shown.map((project, i) => {
            const Icon = project.icon;
            return <motion.article layout key={project.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .06 }} className="glass card-hover rounded-3xl p-7 sm:p-8">
              {project.image && <img src={project.image} alt="" loading="lazy" className="mb-5 h-44 w-full rounded-2xl object-cover"/>}
              <div className="flex items-start justify-between"><div className="project-icon"><Icon size={23}/></div><span className="font-display text-4xl font-bold text-violet-400/40 light-mode:text-violet-600/30">{project.number}</span></div>
              <p className="section-kicker mt-7">{project.type}</p><h3 className="font-display mt-2 text-2xl font-semibold text-white light-mode:text-slate-900">{project.name}</h3>
              <p className="muted mt-4 min-h-[96px] leading-7">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map(tag => (
                  <ToolBadge key={tag} name={tag} size="sm" />
                ))}
              </div>
              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5"><button onClick={() => setSelected(project)} className="text-sm font-semibold text-violet-300 transition hover:text-violet-200">View details <ArrowUpRight className="ml-1 inline" size={15}/></button>{project.github && <a href={project.github} target="_blank" rel="noreferrer" aria-label={`GitHub for ${project.name}`} className="social-link"><Github size={18}/></a>}</div>
            </motion.article>;
          })}
        </div>
      )}

      {shown.length === 0 && <div className="glass rounded-2xl p-10 text-center"><Filter className="mx-auto mb-3 text-slate-500"/><p className="text-slate-300">No projects match your search.</p><button className="mt-3 text-sm text-violet-300" onClick={() => {setFilter("All"); setQuery("");}}>Clear filters</button></div>}
      <ProjectModal project={selected} onClose={() => setSelected(null)} light={light}/>
    </div>
  </section>;
}

const journeyMilestones = [
  {
    id: "bca",
    period: "2021 – 2024",
    statusBadge: "Graduated with Distinction",
    statusType: "completed",
    title: "Bachelor of Computer Applications (BCA)",
    organization: "Madras Christian College (MCC)",
    place: "Tambaram, Chennai",
    kind: "degree",
    icon: GraduationCap,
    accentGradient: "from-blue-500 to-indigo-600",
    glowColor: "rgba(59, 130, 246, 0.5)",
    summary: "Built a solid core in computer science, object-oriented software engineering, database normalization, and web development fundamentals.",
    details: [
      "Mastered OOP principles with Java and C++, implementing core data structures, algorithms, and modular design patterns.",
      "Engineered relational database schemas in MySQL: normalization (1NF–3NF), complex joins, subqueries, and indexing.",
      "Developed web applications applying MVC architecture using modern JavaScript, HTML5, CSS3, and DOM manipulation.",
      "Graduated with foundational excellence preparing for enterprise software architecture and full-stack development."
    ],
    tags: ["Java", "OOP", "Data Structures", "SQL / RDBMS", "Web Development", "Software Engineering"],
    link: null,
    linkText: null
  },
  {
    id: "mca",
    period: "2024 – 2026",
    statusBadge: "Final Year · Graduating 2026",
    statusType: "active",
    title: "Master of Computer Applications (MCA)",
    organization: "B.S. Abdur Rahman Crescent Institute of Science & Technology",
    place: "Vandalur, Chennai",
    kind: "degree",
    icon: GraduationCap,
    accentGradient: "from-violet-500 to-purple-600",
    glowColor: "rgba(139, 92, 246, 0.55)",
    summary: "Specializing in enterprise Java full-stack engineering, Spring Boot ecosystem, microservices, ORM mapping, and distributed backend design.",
    details: [
      "Architected backend enterprise services and RESTful APIs with Spring Boot, Spring Data JPA, and Hibernate ORM.",
      "Integrated secure, stateless JWT authentication and Role-Based Access Control (RBAC) with BCrypt password hashing.",
      "Engineered responsive, component-driven client applications with React.js, Tailwind CSS, and Axios.",
      "Applied modern software engineering practices: API contract design, unit testing, Git workflows, and cloud releases."
    ],
    tags: ["Spring Boot", "Enterprise Java", "React.js", "Spring Security", "Hibernate ORM", "REST APIs", "Microservices"],
    link: null,
    linkText: null
  },
  {
    id: "icetema",
    period: "March 2026",
    statusBadge: "Published & Honored Presenter",
    statusType: "award",
    title: "Research Paper Presenter · ICETEMA-2K26",
    organization: "PET Engineering College · International Conference",
    place: "Tirunelveli, India",
    date_text: "27 March 2026",
    kind: "achievement",
    icon: Award,
    accentGradient: "from-amber-400 to-emerald-500",
    glowColor: "rgba(245, 158, 11, 0.55)",
    summary: "Presented research on “Energy Efficient Blockchain System for Logistics and Transportation Management” and honored with a Certificate of Appreciation.",
    details: [
      "Presented peer-reviewed research paper at the International Conference on Emerging Trends in Engineering, Management and Applications (ICETEMA-2K26) on 27 March 2026.",
      "Designed an energy-efficient blockchain architecture optimizing cryptographic consensus overhead for real-time logistics tracking and shipment lifecycle integrity.",
      "Awarded a prestigious Certificate of Appreciation recognizing research contribution, scholarly methodology, and technical depth.",
      "Permanently published and indexed with official Zenodo DOI for global academic reference."
    ],
    tags: ["Research Paper", "Blockchain", "Energy Efficiency", "Logistics & Supply Chain", "Conference Award", "Zenodo DOI"],
    link: "https://doi.org/10.5281/zenodo.19549975",
    linkText: "View Paper & DOI (Zenodo)"
  }
];

function Education({ light }) {
  const [timelineItems, setTimelineItems] = useState(journeyMilestones);
  const [expandedIds, setExpandedIds] = useState(new Set(["icetema", "mca"]));

  useEffect(() => {
    fetch("/api/education")
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(data => {
        if (!Array.isArray(data) || data.length === 0) return;
        const mapped = data.map((d, index) => {
          const match = journeyMilestones.find(m =>
            m.title.toLowerCase().includes(d.title.toLowerCase()) ||
            d.title.toLowerCase().includes(m.title.toLowerCase())
          );
          const descLines = (d.description || "").split("\n").map(s => s.trim().replace(/^[-*•]\s*/, "")).filter(Boolean);
          const summary = match?.summary || descLines[0] || d.description || "";
          const details = descLines.length > 1 ? descLines : (match?.details || (descLines.length === 1 ? [descLines[0]] : [d.description || d.title]));
          const isAward = d.kind === "achievement";
          const isDegree = d.kind === "degree";

          return {
            id: String(d.id || index),
            period: d.date_text || match?.period || "Present",
            statusBadge: match?.statusBadge || (isAward ? "Award & Recognition" : isDegree ? "Degree Program" : "Certification"),
            statusType: match?.statusType || (isAward ? "award" : isDegree ? "completed" : "active"),
            title: d.title,
            organization: d.organization || match?.organization || "",
            place: d.place || match?.place || "",
            kind: d.kind,
            icon: match?.icon || (isAward ? Award : GraduationCap),
            accentGradient: match?.accentGradient || (isAward ? "from-amber-400 to-emerald-500" : isDegree ? "from-violet-500 to-purple-600" : "from-blue-500 to-indigo-600"),
            glowColor: match?.glowColor || (isAward ? "rgba(245, 158, 11, 0.55)" : "rgba(139, 92, 246, 0.55)"),
            summary,
            details,
            tags: match?.tags || [d.kind.toUpperCase(), ...(d.organization ? [d.organization] : [])],
            link: d.link || null,
            linkText: match?.linkText || (d.link ? "View Details" : null),
          };
        });
        setTimelineItems(mapped);
        if (mapped.length > 0) {
          setExpandedIds(new Set(mapped.slice(0, 2).map(m => m.id)));
        }
      })
      .catch(() => {});
  }, []);

  const toggleExpand = (id) => {
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => {
    if (expandedIds.size === timelineItems.length) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(timelineItems.map(m => m.id)));
    }
  };

  return (
    <section id="education" className="section-pad border-y border-white/5 page-bg page-bg-education relative overflow-hidden">
      <div className="container-width relative">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker mb-3">Academic Journey & Research</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Education & Research Timeline
            </h2>
            <p className="muted mt-4 max-w-2xl leading-7 text-slate-400">
              A chronological journey connecting my computer science degrees and peer-reviewed international conference research. Click any milestone to expand details.
            </p>
          </div>

          <button
            type="button"
            onClick={expandAll}
            className="inline-flex items-center gap-2 self-start rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-300 transition hover:bg-violet-500/20 sm:self-end"
          >
            <Sparkles size={14} />
            {expandedIds.size === timelineItems.length ? "Collapse All" : "Expand All"}
          </button>
        </div>

        {/* Vertical Glowing Timeline */}
        <div className="relative pl-8 sm:pl-12 md:pl-16">
          {/* Vertical Glowing Rail */}
          <div className="timeline-glowing-line absolute left-[15px] sm:left-[23px] md:left-[31px] top-6 bottom-8 w-[3px] rounded-full bg-gradient-to-b from-blue-500 via-violet-500 to-amber-400 shadow-[0_0_15px_rgba(139,92,246,0.6)]">
            {/* Animated glowing pulse beam travelling along the line */}
            <div className="timeline-pulse-beam absolute inset-x-0 h-24 rounded-full bg-gradient-to-b from-transparent via-white to-transparent opacity-80" />
          </div>

          <div className="space-y-8">
            {timelineItems.map((item, index) => {
              const isExpanded = expandedIds.has(item.id);
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  {/* Glowing Milestone Node */}
                  <button
                    type="button"
                    onClick={() => toggleExpand(item.id)}
                    className={`timeline-milestone-node absolute -left-[29px] sm:-left-[37px] md:-left-[45px] top-4 z-10 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full transition-all duration-300 ${
                      isExpanded
                        ? "scale-110 ring-4 ring-violet-500/40 shadow-[0_0_22px_rgba(139,92,246,0.8)]"
                        : "ring-2 ring-white/20 hover:scale-105 shadow-[0_0_12px_rgba(139,92,246,0.4)]"
                    } bg-gradient-to-br ${item.accentGradient} text-white`}
                    aria-label={`Toggle details for ${item.title}`}
                  >
                    <Icon size={16} className="shrink-0" />
                  </button>

                  {/* Milestone Card */}
                  <div
                    onClick={() => toggleExpand(item.id)}
                    className={`glass card-hover cursor-pointer rounded-3xl p-6 sm:p-8 transition-all duration-300 border ${
                      isExpanded
                        ? "border-violet-500/50 bg-[#141a2e] light-mode:bg-white shadow-[0_12px_36px_rgba(15,23,42,0.35)]"
                        : "border-slate-800 light-mode:border-slate-200 hover:border-violet-400/40"
                    }`}
                  >
                    {/* Header Row: Date badge, status, toggle chevron */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 font-mono text-xs font-bold text-violet-300">
                          <Calendar size={13} /> {item.period}
                        </span>

                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            item.statusType === "award"
                              ? "bg-amber-400/15 text-amber-300 border border-amber-400/30"
                              : item.statusType === "active"
                              ? "bg-emerald-400/15 text-emerald-300 border border-emerald-400/30"
                              : "bg-blue-400/15 text-blue-300 border border-blue-400/30"
                          }`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${
                            item.statusType === "award" ? "bg-amber-400" : item.statusType === "active" ? "bg-emerald-400" : "bg-blue-400"
                          }`} />
                          {item.statusBadge}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 light-mode:text-slate-600 group-hover:text-violet-300 transition">
                        <span>{isExpanded ? "Collapse" : "Details"}</span>
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-300 ${isExpanded ? "rotate-180 text-violet-400" : ""}`}
                        />
                      </div>
                    </div>

                    {/* Title & Institution */}
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white light-mode:text-slate-900 group-hover:text-violet-200 transition">
                      {item.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300">
                      <span className="font-semibold text-slate-200 light-mode:text-slate-800">{item.organization}</span>
                      {item.place && (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400 light-mode:text-slate-600">
                          <MapPin size={12} /> {item.place}
                        </span>
                      )}
                    </div>

                    {/* Summary */}
                    <p className="mt-4 text-sm leading-relaxed text-slate-200 light-mode:text-slate-700">
                      {item.summary}
                    </p>

                    {/* Expandable Details Container */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="mt-6 border-t border-white/10 pt-5 space-y-5">
                            {/* Detailed Bullet Points */}
                            <div>
                              <h4 className="text-xs font-bold uppercase tracking-wider text-violet-300 light-mode:text-violet-700 mb-3">
                                {item.kind === "achievement" ? "Key Contributions & Recognition" : "Curriculum & Key Competencies"}
                              </h4>
                              <ul className="space-y-2.5">
                                {item.details.map((detail, dIdx) => (
                                  <li key={dIdx} className="flex items-start gap-2.5 text-sm leading-6 text-slate-200 light-mode:text-slate-800 font-medium">
                                    <Check className="mt-1 h-4 w-4 shrink-0 text-violet-400" />
                                    <span>{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Skills & Concept Tags */}
                            <div>
                              <h4 className="text-xs font-bold uppercase tracking-wider text-violet-300 light-mode:text-violet-700 mb-2.5">
                                Technologies & Domain Knowledge
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {item.tags.map(t => (
                                  <span key={t} className="skill-chip">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* External Links / DOI CTA if present */}
                            {item.link && (
                              <div className="pt-2 flex flex-wrap items-center gap-3">
                                <a
                                  href={item.link}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="primary-button !text-xs !py-2.5 !px-5 inline-flex items-center gap-2"
                                >
                                  <BookOpen size={14} />
                                  {item.linkText || "View Publication"}
                                  <ExternalLink size={14} />
                                </a>

                                <span className="text-xs font-mono text-slate-500">
                                  DOI: 10.5281/zenodo.19549975
                                </span>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Notes({ notes, light }) {
  const swapRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState("stack");
  const [openId, setOpenId] = useState(null);

  const swapItems = useMemo(() => {
    const defaultDeck = [
      {
        id: "d1",
        title: "Java Full Stack & DSA",
        category: "Core Engineering",
        body: "Mastering data structures and algorithmic efficiency:\n* Arrays, Two-Pointers & Sliding Window techniques\n* Stack & Queue implementations for task scheduling\n* Singly, Doubly Linked Lists & Graph traversals\n* Time & space complexity optimization (O(1) & O(n log n))",
        tags: ["DSA", "Java", "Algorithms"],
        learning_now: true,
      },
      {
        id: "d2",
        title: "Spring Boot & Microservices",
        category: "Enterprise Backend",
        body: "Building scalable RESTful backend services:\n* Clean Controller-Service-Repository architecture\n* Spring Data JPA & Hibernate relational mapping\n* Secure stateless JWT authentication & RBAC filters\n* Exception handling with custom ControllerAdvice",
        tags: ["Spring Boot", "REST API", "Security"],
        learning_now: true,
      },
      {
        id: "d3",
        title: "Modern React & Frontend",
        category: "Web Interfaces",
        body: "Crafting responsive, high-performance web applications:\n* React 19 hooks: useMemo, useCallback & useId\n* Tailwind CSS styling & Framer Motion physics\n* GSAP timeline choreographies & smooth micro-interactions\n* Component modularity & clean state lifecycle management",
        tags: ["React", "Tailwind", "JavaScript"],
        learning_now: false,
      },
      {
        id: "d4",
        title: "Database Architecture & SQL",
        category: "Persistence & Storage",
        body: "Robust data modeling and query performance:\n* Normalized schema design with foreign key constraints\n* Index optimization and EXPLAIN query plan analysis\n* High-throughput connection pooling with mysql2\n* Transactional integrity (ACID) & automated recovery",
        tags: ["MySQL", "SQL", "Database"],
        learning_now: false,
      }
    ];

    if (!notes || notes.length === 0) return defaultDeck;

    const formatted = notes.map(n => ({
      id: n.id,
      title: n.title,
      category: n.learning_now ? "Currently Learning" : "Knowledge Base",
      body: n.body,
      tags: Array.isArray(n.tags) ? n.tags : [],
      learning_now: Boolean(n.learning_now),
      date: n.created_at ? new Date(n.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : undefined
    }));

    if (formatted.length < 4) {
      const existing = new Set(formatted.map(f => f.title.toLowerCase()));
      const fillers = defaultDeck.filter(d => !existing.has(d.title.toLowerCase()));
      return [...formatted, ...fillers].slice(0, 5);
    }
    return formatted;
  }, [notes]);

  const learning = swapItems.filter(n => n.learning_now);

  return (
    <section id="notes" className="section-pad page-bg page-bg-notes relative overflow-hidden">
      <div className="container-width">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 gap-4">
          <SectionHeading
            eyebrow="Learning notes"
            title="What I'm learning"
            description="Interactive 3D note cards covering topics I study, build, and engineer with."
          />
          <div className="flex items-center gap-2 self-start sm:self-auto mb-6 sm:mb-12">
            <button
              type="button"
              onClick={() => setViewMode("stack")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition flex items-center gap-1.5 ${viewMode === "stack" ? "bg-violet-600 text-white shadow-lg shadow-violet-500/30" : "bg-white/5 text-slate-400 hover:text-white"}`}
            >
              <Sparkles size={13} /> 3D Stack
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition flex items-center gap-1.5 ${viewMode === "grid" ? "bg-violet-600 text-white shadow-lg shadow-violet-500/30" : "bg-white/5 text-slate-400 hover:text-white"}`}
            >
              <LayoutGrid size={13} /> Grid View
            </button>
          </div>
        </div>

        {learning.length > 0 && (
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <span className="muted text-sm flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Active Focus:
            </span>
            {learning.map((n, i) => (
              <span key={i} className="skill-chip font-medium">
                {n.title}
              </span>
            ))}
          </div>
        )}

        {viewMode === "stack" ? (
          <div className="relative mx-auto my-4 flex flex-col items-center justify-center">
            <div className="w-full max-w-[580px] h-[410px] sm:h-[440px] relative">
              <CardSwap
                ref={swapRef}
                items={swapItems}
                theme={light ? "light" : "dark"}
                width={500}
                height={350}
                cardDistance={55}
                verticalDistance={65}
                depth={85}
                skewAmount={5}
                visibleCards={4}
                delay={4200}
                autoplay={true}
                pauseOnHover={true}
                draggable={true}
                speed={1}
                bounce={0.35}
                onChange={idx => setActiveIdx(idx)}
              />
            </div>

            {/* Navigation and Interaction Hints */}
            <div className="card-swap-nav mt-8">
              <button
                type="button"
                onClick={() => swapRef.current?.prev()}
                className="card-swap-btn"
                aria-label="Previous note"
                title="Previous note"
              >
                <ChevronLeft size={20} />
              </button>

              <span className="card-swap-hint font-medium">
                <Sparkles size={14} className="text-violet-400" />
                <span>Card {activeIdx + 1} of {swapItems.length} · Swipe, drag or click to flip</span>
              </span>

              <button
                type="button"
                onClick={() => swapRef.current?.next()}
                className="card-swap-btn"
                aria-label="Next note"
                title="Next note"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {swapItems.map(n => {
              const open = openId === n.id;
              const long = (n.body || "").length > 240;
              return (
                <motion.article
                  key={n.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="glass card-hover rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs text-slate-400 light-mode:text-slate-600">{n.date || "Study Note"}</p>
                    {n.learning_now && (
                      <span className="skill-chip text-emerald-400 text-xs">Learning Now</span>
                    )}
                  </div>
                  <h3 className="font-display mt-2 text-xl font-semibold text-white light-mode:text-slate-900">
                    {n.title}
                  </h3>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-200 light-mode:text-slate-700 font-medium">
                    {open || !long ? n.body : `${(n.body || "").slice(0, 240).trimEnd()}...`}
                  </p>
                  {long && (
                    <button
                      type="button"
                      onClick={() => setOpenId(open ? null : n.id)}
                      className="mt-3 text-sm font-semibold text-violet-400 light-mode:text-violet-700 hover:underline"
                    >
                      {open ? "Show less" : "Read more"}
                    </button>
                  )}
                  {n.tags && n.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {n.tags.map(t => (
                        <span key={t} className="skill-chip">
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

const chatSuggestions = ["What projects has Marvin built?", "What are Marvin's skills?", "What is Marvin learning now?"];

function AskMarvin({ light }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([{ role: "bot", text: "Hi! I'm an AI assistant. Ask me about Marvin's projects, skills, education or what he is learning." }]);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [messages, busy, open]);

  async function send(preset) {
    const question = (preset ?? input).trim();
    if (!question || busy) return;
    setInput(""); setBusy(true);
    setMessages(m => [...m, { role: "user", text: question }]);
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question }) });
      const data = await res.json().catch(() => ({}));
      setMessages(m => [...m, { role: "bot", text: res.ok ? data.answer : data.error || "Something went wrong. Please try again." }]);
    } catch {
      setMessages(m => [...m, { role: "bot", text: "I could not reach the server. Please try again." }]);
    }
    setBusy(false);
  }

  return <>
    {!open && <button type="button" className="chat-fab" onClick={() => setOpen(true)}><MessageCircle size={18}/> Ask about Marvin</button>}
    {open && <div className="chat-wrap"><ElectricBorder color="#8b5cf6" glowColor="#06b6d4" chaos={0.45} glow={0.7} borderRadius={20} theme={light ? "light" : "dark"} style={{ height: "100%" }}><div className="chat-panel" role="dialog" aria-label="Ask about Marvin">
      <div className="chat-head"><strong>Ask about Marvin</strong><button type="button" onClick={() => setOpen(false)} aria-label="Close chat"><X size={18}/></button></div>
      <div className="chat-body" aria-live="polite">
        {messages.map((m, i) => <div key={i} className={`chat-msg ${m.role}`}>{m.text}</div>)}
        {messages.length === 1 && <div className="chat-chips">{chatSuggestions.map(q => <button key={q} type="button" onClick={() => send(q)}>{q}</button>)}</div>}
        {busy && <div className="chat-msg bot chat-typing" aria-label="Typing"><span/><span/><span/></div>}
        <div ref={endRef}/>
      </div>
      <form className="chat-input" onSubmit={e => { e.preventDefault(); send(); }}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type your question..." maxLength={300} aria-label="Your question"/>
        <button type="submit" disabled={busy || !input.trim()} aria-label="Send question"><Send size={16}/></button>
      </form>
      <p className="chat-note">AI answers may be inaccurate. Your question is sent to Google Gemini and is not stored on this site.</p>
    </div></ElectricBorder></div>}
  </>;
}

function Contact({ notify }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  function submit(e) {
    e.preventDefault();
    if (sending) return;
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Please write at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSending(true);
    fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) })
      .then(res => { if (!res.ok) throw new Error(); setForm({ name: "", email: "", message: "" }); notify("Thanks! Your message has been sent."); })
      .catch(() => notify("Could not send your message. Please try again or email me directly."))
      .finally(() => setSending(false));
  }
  return <section id="contact" className="section-pad page-bg page-bg-contact">
    <div className="container-width">
      <SectionHeading eyebrow="Get in touch" title="Let's build something meaningful." description="Have an opportunity or want to connect? Send me a message."/>
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="contact-leaves-card rounded-3xl p-7">
          <p className="font-display text-xl font-semibold text-white">Contact details</p>
          <p className="muted mt-3 text-sm leading-7">I'm interested in entry-level opportunities where I can contribute, learn and grow.</p>
          <div className="mt-8 space-y-5">
            <a href={`mailto:${profile.email}`} className="contact-line"><Mail/><span><small>Email</small>{profile.email}</span></a>
            <a href={`tel:${profile.phone.replaceAll(" ", "")}`} className="contact-line"><Phone/><span><small>Phone</small>{profile.phone}</span></a>
            <div className="contact-line"><MapPin/><span><small>Location</small>{profile.location}</span></div>
          </div>
          <div className="mt-8 flex gap-3"><a href={profile.linkedin} target="_blank" rel="noreferrer" className="social-link"><Linkedin size={19}/></a><a href={profile.github} target="_blank" rel="noreferrer" className="social-link"><Github size={19}/></a></div>
        </motion.div>
        <motion.form onSubmit={submit} noValidate variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="contact-leaves-card rounded-3xl p-7">
          <p className="font-display text-xl font-semibold text-white">Send a message</p>
          <p className="muted mt-2 text-xs">Your message is saved and I will get back to you.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="form-label">Your name<input className="form-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Enter your name"/>{errors.name && <small className="text-rose-300">{errors.name}</small>}</label>
            <label className="form-label">Email address<input className="form-input" type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@example.com"/>{errors.email && <small className="text-rose-300">{errors.email}</small>}</label>
          </div>
          <label className="form-label mt-4">Message<textarea className="form-input min-h-36 resize-y" value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Tell me about the opportunity or just say hello..."/>{errors.message && <small className="text-rose-300">{errors.message}</small>}</label>
          <button type="submit" className="primary-button mt-5" disabled={sending} aria-busy={sending}>{sending ? <>Sending... <span className="btn-spinner" aria-hidden="true"/></> : <>Send message <Send className="ml-2" size={16}/></>}</button>
          <AnimatePresence>{sending && <motion.div role="progressbar" aria-label="Sending your message" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 6 }} exit={{ opacity: 0, height: 0 }} className="send-bar"><motion.span initial={{ width: "0%" }} animate={{ width: "92%" }} transition={{ duration: 4, ease: "easeOut" }}/></motion.div>}</AnimatePresence>
        </motion.form>
      </div>
    </div>
  </section>;
}

function Footer() {
  return <footer className="border-t border-white/5 py-7"><div className="container-width flex flex-col justify-between gap-3 text-xs text-slate-500 sm:flex-row"><span>© {new Date().getFullYear()} Marvin R. Built with React.</span><span>Designed with curiosity and care.</span><a href="#home" className="hover:text-violet-300">Back to top ↑</a></div></footer>;
}

export default function App() {
  const [light, setLight] = useState(false);
  const [active, setActive] = useState("home");
  const [toast, setToast] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [progress, setProgress] = useState(0);
  const [notes, setNotes] = useState([]);
  const [skillsList, setSkillsList] = useState(skills);

  useEffect(() => {
    fetch("/api/skills")
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(data => {
        if (!Array.isArray(data) || data.length === 0) return;
        const icons = Object.fromEntries(skills.map(x => [x.title, x.icon]));
        setSkillsList(data.map(x => ({ ...x, icon: icons[x.title] || Code2, items: Array.isArray(x.items) ? x.items : [] })));
      })
      .catch(() => {});
  }, []);

  useEffect(() => { fetch("/api/posts").then(r => (r.ok ? r.json() : Promise.reject())).then(setNotes).catch(() => {}); }, []);
  const links = [...navLinks.slice(0, -1), ["Notes", "#notes"], navLinks[navLinks.length - 1]];
  useEffect(() => {
    const move = e => {
      const el = e.target.closest?.(".card-hover");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  function notify(message) {
    setToast(message);
    window.clearTimeout(window.__portfolioToastTimer);
    window.__portfolioToastTimer = window.setTimeout(() => setToast(""), 2800);
  }

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
      setShowTop(window.scrollY > 500);
      const sections = ["home", "about", "skills", "projects", "education", "notes", "contact"];
      const current = sections.reverse().find(id => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= 150;
      });
      if (current) setActive(current);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", !light);
    document.documentElement.classList.toggle("light", light);
    document.documentElement.classList.toggle("light-theme", light);
    document.documentElement.classList.toggle("light-mode", light);
  }, [light]);

  return <div className={light ? "site-shell light-mode" : "site-shell"}>
    <div className="scroll-progress" style={{ width: `${progress}%` }}/>
    <Navbar active={active} setActive={setActive} light={light} setLight={setLight} links={links}/>
    <main><Hero notify={notify} light={light}/><Marquee skills={skillsList}/><About light={light}/><Skills light={light} skills={skillsList}/><Projects light={light}/><Education light={light}/><Notes notes={notes} light={light}/><Contact notify={notify}/></main>
    <AskMarvin light={light}/>
    <Footer/>
    <AnimatePresence>{toast && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="toast"><Check size={17}/>{toast}</motion.div>}</AnimatePresence>
    <AnimatePresence>{showTop && <motion.button initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .8 }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="back-top" aria-label="Back to top"><ChevronUp/></motion.button>}</AnimatePresence>
  </div>;
}
