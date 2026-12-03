import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import {
  Menu,
  X,
  Phone,
  MapPin,
  ArrowUpRight,
  ChevronDown,
  Briefcase,
  GraduationCap,
  Award,
  Star,
  Code2,
  Layers,
  Server,
  Database,
  ShieldCheck,
  Wrench,
  Cloud,
} from 'lucide-react'
import { FaAws, FaGithub, FaLinkedin } from 'react-icons/fa'
import {
  SiGmail,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiReact,
  SiRedux,
  SiAngular,
  SiTailwindcss,
  SiBootstrap,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiMongodb,
  SiMysql,
  SiSupabase,
  SiCloudinary,
  SiGit,
  SiPostman,
  SiSwagger,
  SiVercel,
  SiRender,
  SiNetlify,
  SiRazorpay,
} from 'react-icons/si'

/* ---------------------------------------------------------------
   DATA: edit your content here
---------------------------------------------------------------- */

const PERSONAL = {
  name: 'Suraj Nyavanandi',
  initials: 'SN',
  role: 'Full Stack Developer',
  location: 'Hyderabad, Telangana, India',
  email: 'kanusuraj15@gmail.com',
  phone: '+91 96666 35009',
  phoneHref: 'tel:+919666635009',
  github: 'https://github.com/SurajNyavanandi',
  linkedin: 'https://www.linkedin.com/in/suraj-nyavanandi-305962286',
  heroImage:
    'https://res.cloudinary.com/dfr0zghtc/image/upload/v1796293856/Professional_Portrait_with_Soft_Blue_Glow_mpkgbs.jpg',
  about:
    'Full Stack Developer with hands-on experience building production web applications using React, Node.js, Express, and MongoDB. Experienced in JWT authentication, role-based access control, payment integration, and deploying full-stack apps to Vercel and Render.',
}

// Order matches the order of sections on the page
const NAV_LINKS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const EXPERIENCE = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Prosync Consulting Advisory Pvt. Ltd.',
    period: 'Jul 2026 – Nov 2026',
    location: 'Hyderabad, India',
    type: 'Internship · 4 months',
    points: [
      'Designed RESTful APIs with JWT authentication, role-based access control, and secure data handling.',
      'Contributed to prosyncindia.com, a financial advisory platform covering debt syndication and transaction advisory.',
      'Deployed full-stack projects to production: frontends on Vercel, backends on Render.',
    ],
  },
  {
    role: 'Full Stack Development Training',
    company: 'Sharpner Online Platform',
    period: 'Jun 2025 – May 2026',
    location: 'Remote',
    type: 'Training · 1 year',
    points: [
      'Built full-stack applications with React and Express.js.',
      'Implemented JWT authentication with bcrypt hashing and secure sessions.',
      'Built RESTful CRUD endpoints with role-based access control.',
      'Integrated Razorpay payments and AWS S3 file storage.',
      'Optimized MongoDB queries with Mongoose to improve API response times.',
    ],
  },
]

// `image` (optional) shows a screenshot instead of the live iframe.
// `featured` makes the project the large hero card.
const PROJECTS = [
  {
    title: 'Mana Drivers',
    description:
      'Connects car owners with background-verified private drivers across Hyderabad. Hourly, outstation, and monthly bookings, two-factor admin login, Razorpay driver subscriptions, and a shared pricing engine.',
    tech: ['React 19', 'Vite', 'Tailwind', 'Express 5', 'MongoDB', 'Razorpay'],
    link: 'https://manadrivers.com',
    image:
      'https://res.cloudinary.com/dfr0zghtc/image/upload/v1796294874/Screenshot_2026-12-03_161631_tdfdyb.jpg',
    featured: true,
  },
  {
    title: 'Inisio',
    description:
      'Debt syndication platform helping industrial promoters assess project bankability, with a 6-step assessment wizard and DSCR estimation.',
    tech: ['React', 'TypeScript', 'Express 4', 'MongoDB'],
    link: 'https://inisio.in',
  },
  {
    title: 'Prosync',
    description:
      'Corporate website for a financial advisory firm, with a DPR enquiry form, WhatsApp handoff, and an admin dashboard for leads.',
    tech: ['React', 'Tailwind', 'Express 5', 'MongoDB'],
    link: 'https://prosyncindia.com',
  },
  {
    title: 'RVM Carry Bags',
    description: 'Ordering site for custom-printed, eco-friendly carry bags at factory prices.',
    tech: ['Web'],
    link: 'https://rvmcarrybags.com',
  },
  {
    title: 'Urbanico',
    description: 'Mobile app for construction materials and services.',
    tech: ['Mobile'],
    link: 'https://urbanico.vercel.app',
  },
]

// Official brand colors. A darker shade is used where the brand color is too
// light on white. Edit a value here to change that tool's color everywhere.
const TOOL_COLORS = {
  React: '#1A9CC4',
  'Node.js': '#339933',
  MongoDB: '#47A248',
  TypeScript: '#3178C6',
  Tailwind: '#06B6D4',
  Vite: '#646CFF',
  Express: '#404D59',
  Git: '#F05032',
  Postman: '#FF6C37',
  Vercel: '#111111',
  Render: '#0E9F7A',
  Netlify: '#00AD9F',
  Razorpay: '#3395FF',
  'AWS S3': '#FF9900',
  Cloudinary: '#3448C5',
  Supabase: '#1F9D6B',
  MySQL: '#4479A1',
  Angular: '#DD0031',
  Redux: '#764ABC',
  Bootstrap: '#7952B3',
  HTML5: '#E34F26',
  CSS3: '#1572B6',
  JavaScript: '#E0B000',
  NestJS: '#E0234E',
  Swagger: '#5BA30A',
}

// Tools shown in the carousel. Names must match TOOL_COLORS keys.
const TOOLS = [
  { name: 'React', icon: SiReact },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Tailwind', icon: SiTailwindcss },
  { name: 'Vite', icon: SiVite },
  { name: 'Express', icon: SiExpress },
  { name: 'Git', icon: SiGit },
  { name: 'Postman', icon: SiPostman },
  { name: 'Vercel', icon: SiVercel },
  { name: 'Render', icon: SiRender },
  { name: 'Netlify', icon: SiNetlify },
  { name: 'Razorpay', icon: SiRazorpay },
  { name: 'AWS S3', icon: FaAws },
  { name: 'Cloudinary', icon: SiCloudinary },
  { name: 'Supabase', icon: SiSupabase },
  { name: 'MySQL', icon: SiMysql },
  { name: 'Angular', icon: SiAngular },
  { name: 'Redux', icon: SiRedux },
  { name: 'Bootstrap', icon: SiBootstrap },
  { name: 'HTML5', icon: SiHtml5 },
  { name: 'CSS3', icon: SiCss },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'NestJS', icon: SiNestjs },
  { name: 'Swagger', icon: SiSwagger },
]

const TOOL_BY_NAME = Object.fromEntries(TOOLS.map((t) => [t.name, t]))

// Skill groups are text only, since the logos already appear in the carousel
const SKILLS = [
  {
    category: 'Languages',
    icon: Code2,
    items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Data Structures & Algorithms'],
  },
  {
    category: 'Frontend',
    icon: Layers,
    items: ['React', 'Redux', 'Hooks', 'Angular', 'NgRx', 'Tailwind', 'Bootstrap', 'Vite'],
  },
  { category: 'Backend', icon: Server, items: ['Node.js', 'Express', 'NestJS', 'REST APIs'] },
  { category: 'Databases', icon: Database, items: ['MongoDB', 'MySQL', 'Supabase'] },
  { category: 'Security', icon: ShieldCheck, items: ['JWT', 'RBAC', 'bcrypt', 'Email OTP'] },
  {
    category: 'Tools',
    icon: Wrench,
    items: ['AWS S3', 'Cloudinary', 'Git', 'Postman', 'Swagger', 'Resend', 'Nodemailer'],
  },
  { category: 'Deployment', icon: Cloud, items: ['Vercel', 'Render', 'Netlify'] },
]

const EDUCATION = [
  {
    degree: 'B.Tech. Electrical & Electronics Engineering',
    school: 'VIGNAN Institute of Technology & Science, Hyderabad',
    detail: '2022 · CGPA 7.32 / 10',
  },
  {
    degree: 'Intermediate (MPC)',
    school: 'SR Junior College, Nizamabad',
    detail: '2018 · 93%',
  },
]

const CERTIFICATION = 'Wipro Certification in Java / J2EE (2022)'

const CONTACT_COLORS = {
  email: '#EA4335',
  phone: '#0071E3',
  linkedin: '#0A66C2',
  github: '#181717',
}

// Shared surface styles
const CARD = 'rounded-3xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.06)]'
const CARD_HOVER =
  'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(0,0,0,0.05),0_16px_40px_rgba(0,0,0,0.10)]'
const EDGE_FADE = {
  maskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
  WebkitMaskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
}

/* ---------------------------------------------------------------
   SHARED PIECES
---------------------------------------------------------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', delay },
  }),
}

// Fades and rises once, when it scrolls into view
function Reveal({ as = 'div', delay = 0, className = '', children }) {
  const Comp = motion[as]
  return (
    <Comp
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </Comp>
  )
}

// Standard section with eyebrow label and heading
function Section({ id, eyebrow, title, tone = 'white', children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-16 px-5 py-20 md:py-28 ${tone === 'light' ? 'bg-apple-light' : 'bg-white'}`}
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="text-sm font-semibold text-apple-blue">{eyebrow}</p>
          <h2
            id={`${id}-title`}
            className="mt-2 text-4xl font-semibold tracking-tight text-apple-dark md:text-6xl"
          >
            {title}
          </h2>
        </Reveal>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  )
}

// Logo + name chip. Unknown names render as plain text.
function TechChip({ name }) {
  const tool = TOOL_BY_NAME[name]
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full bg-apple-light px-3 py-1.5 text-xs font-medium text-apple-dark">
      {tool && <tool.icon size={14} style={{ color: TOOL_COLORS[name] }} aria-hidden="true" />}
      {name}
    </li>
  )
}

/* ---------------------------------------------------------------
   PROJECT FRAME
   Uses project.image when provided, otherwise a live <iframe>.
   Images use object-contain so the full screenshot fits exactly.
   The "Visit site" button always opens the real site.
---------------------------------------------------------------- */

function ProjectFrame({ project, heightClass }) {
  return (
    <div className={`overflow-hidden ring-1 ring-black/5 ${CARD} ${CARD_HOVER}`}>
      {/* Browser title bar */}
      <div className="flex items-center gap-3 bg-apple-light px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
        </div>
        <div className="mx-auto flex min-w-0 max-w-xs flex-1 items-center justify-center rounded-full bg-white px-3 py-1">
          <span className="truncate text-xs text-apple-gray">
            {project.link.replace(/^https?:\/\//, '')}
          </span>
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} in a new tab`}
          className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-white px-3 text-xs font-medium text-apple-blue transition-colors hover:text-apple-blue-hover"
        >
          Visit site <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      {/* Content */}
      {project.image ? (
        <div className="flex w-full items-center justify-center bg-white">
          <img
            src={project.image}
            alt={`${project.title} website screenshot`}
            loading="lazy"
            className="block h-auto w-full object-contain"
          />
        </div>
      ) : (
        <div className={`relative w-full bg-white ${heightClass}`}>
          <iframe
            src={project.link}
            title={`${project.title} live site`}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      )}
    </div>
  )
}

/* ---------------------------------------------------------------
   NAVBAR
---------------------------------------------------------------- */

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock background scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          open ? 'bg-white' : scrolled ? 'bg-white/80 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <nav aria-label="Main" className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
          <a href="#top" onClick={close} className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-apple-blue text-xs font-semibold text-white">
              {PERSONAL.initials}
            </span>
            <span className="text-sm font-semibold text-apple-dark">{PERSONAL.name}</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="text-sm text-apple-dark/70 transition-colors hover:text-apple-dark">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-full text-apple-dark md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 bottom-0 top-14 z-40 bg-white md:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
              className="flex flex-col px-5 pt-4"
            >
              {NAV_LINKS.map((link) => (
                <motion.li
                  key={link.id}
                  variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                  className="border-b border-apple-line"
                >
                  <a
                    href={`#${link.id}`}
                    onClick={close}
                    className="flex min-h-14 items-center justify-between py-4 text-2xl font-semibold tracking-tight text-apple-dark"
                  >
                    {link.label}
                    <ArrowUpRight size={20} className="text-apple-gray" aria-hidden="true" />
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ---------------------------------------------------------------
   HERO
   Mobile: portrait on top, text below.
   Desktop: text on the left, portrait fading in from the right.
---------------------------------------------------------------- */

const heroStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col overflow-hidden bg-white px-5 pt-20 pb-16 md:justify-center md:pt-14 md:pb-0"
    >
      {/* Mobile portrait: its own block, not behind the text */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative mx-auto aspect-[4/5] w-full max-w-xs md:hidden"
      >
        <img
          src={PERSONAL.heroImage}
          alt={`Portrait of ${PERSONAL.name}`}
          fetchPriority="high"
          className="h-full w-full rounded-3xl object-cover object-top"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 rounded-b-3xl bg-linear-to-t from-white to-transparent" />
      </motion.div>

      {/* Desktop portrait: right half, fades from the left */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-3/5 md:block">
        <img
          src={PERSONAL.heroImage}
          alt=""
          className="h-full w-full object-cover object-[60%_20%]"
        />
        <div className="absolute inset-0 bg-linear-to-r from-white via-white/60 to-transparent" />
      </div>

      <motion.div
        variants={heroStagger}
        initial="hidden"
        animate="show"
        className="relative z-10 mt-8 flex flex-col items-center text-center md:mt-0 md:items-start md:pl-16 md:text-left"
      >
        <motion.p variants={fadeUp} className="text-base font-medium text-apple-blue md:text-lg">
          Hi, I'm
        </motion.p>
        <motion.h1
          variants={fadeUp}
          className="mt-2 text-5xl font-semibold leading-tight tracking-tight text-apple-dark sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {PERSONAL.name}
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-4 text-xl font-medium text-apple-gray md:text-3xl">
          {PERSONAL.role}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex w-full max-w-xs flex-col items-center gap-3 sm:max-w-none sm:flex-row md:justify-start"
        >
          <a
            href="#projects"
            className="rounded-full bg-apple-blue px-7 py-3.5 text-base font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:bg-apple-blue-hover"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center px-4 text-base font-medium text-apple-blue transition-colors hover:text-apple-blue-hover"
          >
            Contact me
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to next section"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center text-apple-gray md:left-auto md:right-8 md:translate-x-0"
      >
        <ChevronDown size={22} aria-hidden="true" />
      </motion.a>
    </section>
  )
}

/* ---------------------------------------------------------------
   ABOUT
---------------------------------------------------------------- */

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 bg-apple-light px-5 py-20 md:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="text-sm font-semibold text-apple-blue">About</p>
          <h2 id="about-title" className="mt-2 text-4xl font-semibold tracking-tight text-apple-dark md:text-6xl">
            Simple code. Solid systems.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 text-xl leading-relaxed text-apple-dark/80 md:mt-10 md:text-2xl">{PERSONAL.about}</p>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------
   EXPERIENCE
---------------------------------------------------------------- */

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked.">
      <ol className="relative ml-2 border-l border-apple-line md:ml-4">
        {EXPERIENCE.map((item, i) => (
          <Reveal key={item.role} as="li" delay={i * 0.1} className="relative mb-10 pl-7 last:mb-0 md:pl-12">
            <span
              aria-hidden="true"
              className="absolute -left-1.25 top-7 h-2.5 w-2.5 rounded-full bg-apple-blue ring-4 ring-white"
            />
            <div className={`p-6 md:p-10 ${CARD} ${CARD_HOVER}`}>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-apple-light px-3 py-1 text-xs font-medium text-apple-dark">
                <Briefcase size={12} aria-hidden="true" />
                {item.type}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-apple-dark md:text-2xl">{item.role}</h3>
              <p className="mt-1 text-apple-blue">{item.company}</p>
              <p className="mt-1 text-sm text-apple-gray">
                {item.period} · {item.location}
              </p>
              <ul className="mt-6 space-y-3">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 text-base leading-relaxed text-apple-dark/80">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-apple-blue" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

/* ---------------------------------------------------------------
   PROJECTS
---------------------------------------------------------------- */

function Projects() {
  const featured = PROJECTS.find((p) => p.featured)
  const others = PROJECTS.filter((p) => !p.featured)

  return (
    <Section id="projects" eyebrow="Projects" title="Selected work.">
      {featured && (
        <Reveal className="mb-12 md:mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-apple-blue px-3 py-1 text-xs font-semibold text-white">
            <Star size={12} fill="currentColor" aria-hidden="true" />
            Featured
          </span>
          <h3 className="mt-5 text-4xl font-semibold tracking-tight text-apple-dark md:text-6xl">
            {featured.title}
          </h3>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-apple-dark/75 md:text-xl">
            {featured.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {featured.tech.map((t) => (
              <TechChip key={t} name={t} />
            ))}
          </ul>
          <div className="mt-8">
            <ProjectFrame project={featured} heightClass="h-[480px] sm:h-[560px] md:h-[680px]" />
          </div>
        </Reveal>
      )}

      <div className="grid gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-12">
        {others.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.05} className="flex flex-col">
            <h3 className="text-2xl font-semibold tracking-tight text-apple-dark">{project.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-apple-gray">{project.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <TechChip key={t} name={t} />
              ))}
            </ul>
            <div className="mt-5">
              <ProjectFrame project={project} heightClass="h-[380px] md:h-[400px]" />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ---------------------------------------------------------------
   SKILLS & TOOLS
---------------------------------------------------------------- */

function CarouselItem({ tool }) {
  return (
    <div className={`mr-4 flex shrink-0 items-center gap-3 rounded-full bg-white px-5 py-3 ${CARD}`}>
      <tool.icon size={22} style={{ color: TOOL_COLORS[tool.name] }} aria-hidden="true" />
      <span className="whitespace-nowrap text-sm font-medium text-apple-dark">{tool.name}</span>
    </div>
  )
}

// Infinite loop: the second track is a visual duplicate and hidden from screen readers
function ToolCarousel() {
  return (
    <div className="group overflow-hidden py-2" style={EDGE_FADE} role="region" aria-label="Technologies I use">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <div className="flex">
          {TOOLS.map((tool) => (
            <CarouselItem key={tool.name} tool={tool} />
          ))}
        </div>
        <div className="flex" aria-hidden="true">
          {TOOLS.map((tool) => (
            <CarouselItem key={`copy-${tool.name}`} tool={tool} />
          ))}
        </div>
      </div>
    </div>
  )
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with." tone="light">
      <Reveal>
        <ToolCarousel />
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 md:gap-6">
        {SKILLS.map((group, i) => {
          const CategoryIcon = group.icon
          return (
            <Reveal key={group.category} delay={i * 0.05} className={`p-6 md:p-8 ${CARD}`}>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-apple-blue-soft text-apple-blue">
                  <CategoryIcon size={18} aria-hidden="true" />
                </span>
                <h3 className="font-semibold text-apple-dark">{group.category}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-apple-light px-3 py-1.5 text-sm text-apple-dark transition-colors duration-300 hover:text-apple-blue"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

/* ---------------------------------------------------------------
   EDUCATION & CERTIFICATION
---------------------------------------------------------------- */

function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Learning & credentials.">
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {EDUCATION.map((item, i) => (
          <Reveal key={item.degree} delay={i * 0.1} className={`bg-apple-light p-6 md:p-8 ${CARD_HOVER} ${CARD}`}>
            <GraduationCap className="text-apple-blue" size={24} aria-hidden="true" />
            <h3 className="mt-5 text-lg font-semibold text-apple-dark">{item.degree}</h3>
            <p className="mt-1 text-apple-dark/70">{item.school}</p>
            <p className="mt-3 text-sm text-apple-gray">{item.detail}</p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="mt-4 flex items-center gap-3 rounded-3xl bg-apple-light p-6 md:mt-6 md:p-8">
        <Award className="shrink-0 text-apple-blue" size={24} aria-hidden="true" />
        <p className="text-apple-dark/80">{CERTIFICATION}</p>
      </Reveal>
    </Section>
  )
}

/* ---------------------------------------------------------------
   CONTACT
---------------------------------------------------------------- */

function Contact() {
  const links = [
    { label: 'Email', href: `mailto:${PERSONAL.email}`, icon: SiGmail, color: CONTACT_COLORS.email },
    { label: 'Phone', href: PERSONAL.phoneHref, icon: Phone, color: CONTACT_COLORS.phone },
    { label: 'LinkedIn', href: PERSONAL.linkedin, icon: FaLinkedin, color: CONTACT_COLORS.linkedin },
    { label: 'GitHub', href: PERSONAL.github, icon: FaGithub, color: CONTACT_COLORS.github },
  ]

  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk." tone="light">
      <Reveal className="flex flex-col items-center">
        <ul className="flex items-center justify-center gap-4 md:gap-6">
          {links.map((link) => {
            const external = link.href.startsWith('http')
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={link.label}
                  title={link.label}
                  className={`flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(0,0,0,0.05),0_16px_40px_rgba(0,0,0,0.10)] md:h-16 md:w-16`}
                >
                  <link.icon size={24} style={{ color: link.color }} aria-hidden="true" />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="mt-8 flex flex-col items-center gap-2 text-sm text-apple-gray sm:flex-row sm:gap-6">
          <a href={`mailto:${PERSONAL.email}`} className="transition-colors hover:text-apple-blue">
            {PERSONAL.email}
          </a>
          <span className="hidden text-apple-line sm:inline" aria-hidden="true">·</span>
          <a href={PERSONAL.phoneHref} className="transition-colors hover:text-apple-blue">
            {PERSONAL.phone}
          </a>
        </div>
      </Reveal>
    </Section>
  )
}

/* ---------------------------------------------------------------
   FOOTER
---------------------------------------------------------------- */

function Footer() {
  return (
    <footer className="bg-white px-5 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 text-center text-sm text-apple-gray md:flex-row md:text-left">
        <p>© {new Date().getFullYear()} {PERSONAL.name}</p>
        <p className="flex items-center gap-1.5">
          <MapPin size={14} aria-hidden="true" /> {PERSONAL.location}
        </p>
      </div>
    </footer>
  )
}

/* ---------------------------------------------------------------
   APP: sections in display order
---------------------------------------------------------------- */

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-svh bg-white">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}