"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Linkedin, Mail, Phone, Award, Trophy, BarChart3, ShieldCheck, Globe2, Calendar, Newspaper, Building2, Sun, Moon } from "lucide-react";

const stats = [
  { label: "LinkedIn Impressions YoY", value: "+154%" },
  { label: "LinkedIn Followers (2024)", value: "+3,400" },
  { label: "Newsletter Subscribers", value: "10,900+" },
  { label: "FB Interactions", value: "+159%" },
  { label: "IG Interactions", value: "+265%" },
  { label: "Qualified Leads / Year", value: "20,000+" },
];

const experiences = [
  {
    company: "Nexus Insurance Brokers LLC",
    title: "Group Marketing Manager",
    period: "Sep 2023 – Present",
    location: "Dubai, UAE",
    bullets: [
      "Growth marketing strategy across paid, owned, earned.",
      "SEO uplift driving high‑quality inbound.",
      "Launched ‘The Legacy Campaign’ for HNW life leads.",
      "CRO & A/B testing for funnels and landing pages.",
    ],
  },
  {
    company: "Nexus Wealth Management Ltd",
    title: "Marketing Manager",
    period: "Sep 2023 – Present",
    location: "Dubai, UAE",
    bullets: [
      "Marketing enablement for wealth advisory and corporate propositions.",
    ],
  },
  {
    company: "SALAMA – Islamic Arab Insurance Co.",
    title: "Senior Marketing Specialist (Digital/Brand/eCom)",
    period: "Apr 2021 – Mar 2023",
    location: "Dubai, UAE",
    bullets: [
      "Brand refresh increasing recognition by ~30% across MENA.",
      "50% boost in online sales via performance marketing.",
      "WhatsApp sales engine → +25% conversions.",
      "Redesigned web/app journeys; +20% CSAT.",
    ],
  },
  {
    company: "SALAMA – Islamic Arab Insurance Co.",
    title: "Marketing Specialist (Digital Journey/Comms)",
    period: "May 2016 – Mar 2021",
    location: "Dubai, UAE",
    bullets: [
      "Lifecycle automation (SMS, email, notifications).",
      "SEO/UX/CRO for sites & landing pages.",
      "Event & content marketing across channels.",
    ],
  },
  {
    company: "Gulf General Investment Co PSC",
    title: "Management Trainee (Sergent Major, IKKS, Manoukian)",
    period: "Oct 2015 – Mar 2016",
    location: "Dubai, UAE",
    bullets: [
      "Campaign planning and social operations.",
      "In‑mall branding and store activations across GCC.",
    ],
  },
  {
    company: "Infosys",
    title: "System Engineer",
    period: "Jun 2011 – Mar 2013",
    location: "Pune, India",
    bullets: [
      "Delivered CRM customizations (Oracle Siebel).",
      "Cross‑team technical lead; SDLC and client comms.",
    ],
  },
];

const awards = [
  { icon: <Trophy className="h-5 w-5" />, title: "Best Digital & New Media Campaign", org: "SALAMA • Kind Beings of Dubai" },
  { icon: <Award className="h-5 w-5" />, title: "Chair — Marketing/Media/Social Awards", org: "Stevie® Awards (2024–2025)" },
  { icon: <ShieldCheck className="h-5 w-5" />, title: "Employee of the Month", org: "Multiple times" },
];

const skills = [
  "Growth Marketing",
  "Performance Marketing (SEO/SEM/Paid Social)",
  "Conversion Rate Optimization (CRO) & A/B Testing",
  "Marketing Automation & Analytics",
  "Customer Experience (CX) & Journeys",
  "Brand Strategy & Content",
  "B2B/B2C Lead Gen",
  "E‑Commerce",
  "AI‑assisted Marketing Workflows",
];

const articles = [
  { title: "Scaling Insurance Growth with AI‑Native Marketing", tag: "LinkedIn", href: "#" },
  { title: "Designing High‑Converting Lead Funnels in Financial Services", tag: "Essay", href: "#" },
  { title: "From Brand to Demand: A Practical Playbook", tag: "Talk", href: "#" },
];

const contact = {
  phone: "+971 56 695 1976",
  email: "hitesh.bhogal@gmail.com",
  linkedin: "https://www.linkedin.com/in/hitesh-bhogal",
};

const brands = [
  { name: "Nexus", logo: "/logos/nexus.svg" },
  { name: "NWM", logo: "/logos/nwm.svg" },
  { name: "SALAMA", logo: "/logos/salama.svg" },
  { name: "Infosys", logo: "/logos/infosys.svg" },
];

export default function Page() {
  const [darkMode, setDarkMode] = React.useState(true);

  const theme = darkMode
    ? {
        bg: "bg-[#081016]",
        text: "text-white",
        border: "border-emerald-200/10",
        borderSoft: "border-emerald-200/10",
        card: "bg-emerald-50/[0.02]",
        chip: "bg-emerald-200/[0.08] border-emerald-200/20 text-emerald-50",
        cta: "bg-emerald-400 text-neutral-900 hover:bg-emerald-300",
        accentGrad: "from-emerald-400/20 via-teal-300/10 to-lime-300/20",
      }
    : {
        bg: "bg-white",
        text: "text-neutral-900",
        border: "border-emerald-600/20",
        borderSoft: "border-emerald-600/20",
        card: "bg-emerald-50/60",
        chip: "bg-emerald-100 border-emerald-200 text-emerald-900",
        cta: "bg-emerald-600 text-white hover:bg-emerald-500",
        accentGrad: "from-emerald-400/30 via-teal-400/20 to-lime-400/20",
      };

  const fadeUp = {
    initial: { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    viewport: { once: true, margin: "-80px" },
  };

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} selection:bg-emerald-300/20`}>
      {/* Nav */}
      <header className={`sticky top-0 z-40 backdrop-blur bg-black/40 border-b ${theme.borderSoft}`}>
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5" />
            <span className="font-semibold tracking-wide">HB • Growth Marketing</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {[
              { href: "#about", label: "About" },
              { href: "#work", label: "Experience" },
              { href: "#results", label: "Results" },
              { href: "#awards", label: "Awards" },
              { href: "#skills", label: "Expertise" },
              { href: "#media", label: "Media" },
              { href: "#contact", label: "Contact" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-white/80 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-emerald-400 after:transition-all after:duration-150 hover:after:w-full hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="rounded-full p-2 border border-emerald-400/30 hover:bg-emerald-400/20"
              aria-pressed={darkMode}
              title="Toggle light/dark"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a href="#contact" className={`inline-flex items-center gap-2 rounded-full ${theme.cta} px-4 py-2 text-sm font-medium`}>
              Let’s Connect <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_10%,rgba(80,80,80,0.35),rgba(0,0,0,0))]" />
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">Dubai • Marketing Leader</p>
              <h1 className="mt-3 text-4xl md:text-6xl font-semibold leading-[1.05]">
                Driving Growth with <span className="text-white/90">Digital Strategy</span>, CX & AI
              </h1>
              <p className="mt-5 text-white/70 md:text-lg max-w-xl">
                Marketing leader with 10+ years building award‑winning campaigns, scaling performance engines,
                and optimizing journeys across insurance and financial services.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#" className={`inline-flex items-center gap-2 rounded-full ${theme.cta} px-4 py-2 text-sm font-medium`}>
                  <Download className="h-4 w-4" /> Download CV
                </a>
                <a href={contact.linkedin} target="_blank" className={`inline-flex items-center gap-2 rounded-full border ${theme.border} px-4 py-2 text-sm font-medium hover:bg-white/5`}>
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
                <a href="#contact" className={`inline-flex items-center gap-2 rounded-full border ${theme.border} px-4 py-2 text-sm font-medium hover:bg-white/5`}>
                  <Globe2 className="h-4 w-4" /> Get in touch
                </a>
              </div>
            </div>
            <div className="relative">
              <div className={`absolute -inset-6 bg-gradient-to-tr ${theme.accentGrad} blur-2xl`} />
              <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
                <img src="/images/hitesh-portrait.jpg" alt="Hitesh Bhogal" className="h-full w-full object-cover" />
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="mt-16 opacity-80">
            <p className="text-xs uppercase tracking-[0.25em] text-white/50">Worked with</p>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
              {brands.map((b) => (
                <div key={b.name} className="h-10 opacity-70 hover:opacity-100 transition-opacity">
                  <img src={b.logo} alt={b.name} className="h-full object-contain" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className={`border-t ${theme.borderSoft}`}>
        <div className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-12 gap-10">
          <motion.div {...fadeUp} className="md:col-span-5">
            <h2 className="text-2xl md:text-3xl font-semibold">About Hitesh</h2>
            <p className="mt-4 text-white/70">
              AI‑native, full‑stack marketing strategist across offline & digital, online sales, communications, website management, and content.
              I build systems that connect brand → demand, turning analytics, experimentation, and automation into sustained revenue growth.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm text-white/80">
              <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4" /> {contact.email}</span>
              <span className="inline-flex items-center gap-2"><Phone className="h-4 w-4" /> {contact.phone}</span>
              <a href={contact.linkedin} target="_blank" className="inline-flex items-center gap-2 hover:underline"><Linkedin className="h-4 w-4" /> LinkedIn</a>
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="md:col-span-7">
            <div className="grid sm:grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className={`rounded-2xl border ${theme.border} p-5 ${theme.card}`}>
                  <p className="text-2xl font-semibold">{s.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-white/60">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience */}
      <section id="work" className={`border-t ${theme.borderSoft}`}>
        <div className="mx-auto max-w-6xl px-6 py-20">
          <motion.h2 {...fadeUp} className="text-2xl md:text-3xl font-semibold flex items-center gap-3">
            <Building2 className="h-6 w-6" /> Experience
          </motion.h2>
          <div className="mt-10 grid gap-6">
            {experiences.map((exp, idx) => (
              <motion.div key={idx} {...fadeUp} className={`rounded-2xl border ${theme.border} p-6 ${theme.card}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">{exp.title} • <span className="text-white/80">{exp.company}</span></h3>
                    <p className="text-white/60 text-sm">{exp.location}</p>
                  </div>
                  <p className="text-white/60 text-sm"><Calendar className="inline h-4 w-4 mr-1" />{exp.period}</p>
                </div>
                <ul className="mt-4 grid md:grid-cols-2 gap-2 text-white/80 text-sm list-disc pl-5">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className={`border-t ${theme.borderSoft}`}>
        <div className="mx-auto max-w-6xl px-6 py-20">
          <motion.h2 {...fadeUp} className="text-2xl md:text-3xl font-semibold flex items-center gap-3">
            <BarChart3 className="h-6 w-6" /> Measurable Impact
          </motion.h2>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {stats.slice(0, 6).map((s) => (
              <motion.div key={s.label} {...fadeUp} className={`rounded-2xl border ${theme.border} p-6 bg-gradient-to-b from-emerald-50/[0.06] to-transparent`}>
                <p className="text-3xl font-semibold">{s.value}</p>
                <p className="mt-1 text-sm text-white/70">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section id="awards" className={`border-t ${theme.borderSoft}`}>
        <div className="mx-auto max-w-6xl px-6 py-20">
          <motion.h2 {...fadeUp} className="text-2xl md:text-3xl font-semibold flex items-center gap-3">
            <Trophy className="h-6 w-6" /> Awards & Recognition
          </motion.h2>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {awards.map((a, i) => (
              <motion.div key={i} {...fadeUp} className={`rounded-2xl border ${theme.border} p-6 ${theme.card}`}>
                <div className="flex items-center gap-3">
                  {a.icon}
                  <h3 className="font-semibold">{a.title}</h3>
                </div>
                <p className="mt-2 text-white/60 text-sm">{a.org}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className={`border-t ${theme.borderSoft}`}>
        <div className="mx-auto max-w-6xl px-6 py-20">
          <motion.h2 {...fadeUp} className="text-2xl md:text-3xl font-semibold">Expertise</motion.h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {skills.map((s) => (
              <span key={s} className={`rounded-full border ${theme.border} ${theme.chip} px-4 py-2 text-sm`}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Media/Articles */}
      <section id="media" className={`border-t ${theme.borderSoft}`}>
        <div className="mx-auto max-w-6xl px-6 py-20">
          <motion.h2 {...fadeUp} className="text-2xl md:text-3xl font-semibold flex items-center gap-3">
            <Newspaper className="h-6 w-6" /> Writing & Media
          </motion.h2>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {articles.map((art) => (
              <motion.a key={art.title} {...fadeUp} href={art.href} className={`group rounded-2xl border ${theme.border} p-6 ${theme.card} hover:bg-white/[0.05] transition`}>
                <p className="text-xs uppercase tracking-widest text-white/60">{art.tag}</p>
                <h3 className="mt-2 text-lg font-semibold group-hover:underline">{art.title}</h3>
                <p className="mt-3 text-sm text-white/60">Read more</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={`border-t ${theme.borderSoft}`}>
        <div className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-2 gap-12 items-start">
          <motion.div {...fadeUp}>
            <h2 className="text-2xl md:text-3xl font-semibold">Let’s Build Something</h2>
            <p className="mt-4 text-white/70 max-w-prose">
              Open to advisory, collaborations, and speaking. For quick chats, ping me on LinkedIn;
              for briefs and opportunities, email works best.
            </p>
            <div className="mt-6 space-y-2 text-white/80 text-sm">
              <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> {contact.email}</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> {contact.phone}</p>
              <a href={contact.linkedin} target="_blank" className="flex items-center gap-2 hover:underline"><Linkedin className="h-4 w-4" /> {contact.linkedin}</a>
            </div>
          </motion.div>
          <motion.form {...fadeUp} onSubmit={(e)=>e.preventDefault()} className={`rounded-3xl border ${theme.border} p-6 ${theme.card}`}>
            <div className="grid gap-4">
              <input className="w-full rounded-xl bg-neutral-900/60 border border-white/10 px-4 py-3 outline-none focus:border-white/30" placeholder="Name" />
              <input type="email" className="w-full rounded-xl bg-neutral-900/60 border border-white/10 px-4 py-3 outline-none focus:border-white/30" placeholder="Email" />
              <textarea rows={5} className="w-full rounded-xl bg-neutral-900/60 border border-white/10 px-4 py-3 outline-none focus:border-white/30" placeholder="Your message" />
              <button className={`inline-flex justify-center items-center gap-2 rounded-xl ${theme.cta} px-5 py-3 font-medium`}>
                Send <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-xs text-white/50">This demo form doesn’t submit anywhere yet.</p>
          </motion.form>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t ${theme.borderSoft}`}>
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-white/60 flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Hitesh Bhogal. All rights reserved.</p>
          <p>Built with Next.js + Tailwind • Deployed on Vercel</p>
        </div>
      </footer>
    </div>
  );
}
