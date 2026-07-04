import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

import "swiper/css";
import {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
  useParams,
} from "react-router";
import { useState, useEffect, useRef } from "react";
import {
  Menu, X, ArrowRight, Phone, Mail, MapPin, Star, Users, Award,
  Briefcase, BookOpen, Code2, Brain, Shield, Database, Globe,
  Play, CheckCircle, Clock, TrendingUp, Building2, GraduationCap,
  Target, Zap, MessageCircle, ChevronRight, ChevronLeft,
  Instagram, Linkedin, Youtube, Twitter, Facebook, BarChart3,
  Cpu, Server, Layers, Calendar, Tag, ChevronDown, ArrowUpRight,
  BookOpenCheck, Rocket, Trophy, Handshake, MonitorPlay, FileText,
  Search, Send, ExternalLink, Quote
} from "lucide-react";

/* ═══════════════════════════════════════════════
   BRAND COLORS
   Navy:   #0D1B3E
   Orange: #F97316
   White:  #FFFFFF
   Light:  #F4F6FB
═══════════════════════════════════════════════ */

const NAV = "#ffffff";
const NAVY = "#0D1B3E";
const NAVY2 = "#162650";
const ORANGE = "#F97316";
const LIGHT = "#F4F6FB";

/* ═══════════════════════════════════════════════
   LOGO
═══════════════════════════════════════════════ */
function VibrantLogo({ collapsed = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 select-none shrink-0">
      {/* V-mark icon */}
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
        <rect width="42" height="42" rx="9" fill={NAVY} />
        {/* left arm – orange */}
        <path d="M7 9 L21 33" stroke={ORANGE} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* right arm – white */}
        <path d="M21 33 L35 9" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* dot at the V bottom */}
        <circle cx="21" cy="33" r="2.8" fill={ORANGE} />
      </svg>
      {!collapsed && (
        <div className="flex flex-col leading-none">
          <span className="font-black text-[18px] tracking-tight" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>
            Vibrant <span style={{ color: ORANGE }}>Infosystem</span>
          </span>
          <span className="text-[10.5px] text-gray-400 mt-0.5" style={{ fontFamily: "Inter, sans-serif" }}>
            a company of VSpireInnovations
          </span>
        </div>
      )}
    </Link>
  );
}

/* ═══════════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════════ */
const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/courses", label: "Courses" },
  { to: "/internship-projects", label: "Internship & Projects" },
  { to: "/placements-training", label: "Placements & Training" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact Us" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [elevated, setElevated] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const fn = () => setElevated(window.scrollY > 16);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => setMobileOpen(false), [loc.pathname]);

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50 transition-shadow duration-300"
        style={{
          background: NAV,
          boxShadow: elevated ? "0 2px 24px rgba(13,27,62,0.13)" : "0 1px 0 rgba(13,27,62,0.07)",
        }}
      >
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8 flex items-center h-[68px] gap-6">
          <VibrantLogo />

          {/* Desktop links */}
          <nav className="hidden xl:flex items-center gap-0.5 ml-2 flex-1">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  [
                    "px-3 py-1.5 rounded-md text-[13.5px] font-medium transition-colors whitespace-nowrap",
                    isActive ? "text-orange-500" : "text-slate-600 hover:text-orange-500",
                  ].join(" ")
                }
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden xl:flex items-center ml-auto shrink-0">
            <Link
              to="/contact"
              className="flex items-center gap-1.5 px-[18px] py-[9px] rounded-lg text-[13.5px] font-semibold text-white transition-all hover:brightness-110 active:scale-95"
              style={{
                background: ORANGE,
                fontFamily: "Inter, sans-serif",
                boxShadow: "0 2px 12px rgba(249,115,22,0.38)",
              }}
            >
              Enroll Now <ArrowRight size={14} />
            </Link>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(v => !v)}
            className="xl:hidden ml-auto p-2 rounded-md text-slate-600"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-gray-100 px-5 py-3 space-y-0.5">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `block py-3 text-sm font-medium border-b border-gray-50 last:border-0 ${isActive ? "text-orange-500" : "text-slate-700"}`
                }
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {label}
              </NavLink>
            ))}
            <div className="pt-3 pb-1">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white"
                style={{ background: ORANGE, fontFamily: "Inter, sans-serif" }}
              >
                Enroll Now <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Spacer so content doesn't hide under fixed navbar */}
      <div style={{ height: 68 }} />
    </>
  );
}

/* ═══════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{ background: NAVY }}>
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <svg width="38" height="38" viewBox="0 0 42 42" fill="none">
                <rect width="42" height="42" rx="9" fill="#162650" />
                <path d="M7 9 L21 33" stroke={ORANGE} strokeWidth="5.5" strokeLinecap="round" />
                <path d="M21 33 L35 9" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
                <circle cx="21" cy="33" r="2.8" fill={ORANGE} />
              </svg>
              <div>
                <div className="font-black text-[16px] text-white" style={{ fontFamily: "Poppins, sans-serif" }}>
                  Vibrant <span style={{ color: ORANGE }}>Infosystem</span>
                </div>
                <div className="text-[10px] text-gray-500" style={{ fontFamily: "Inter, sans-serif" }}>
                  a company of VSpireInnovations
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5" style={{ fontFamily: "Inter, sans-serif" }}>
              Empowering careers through industry-oriented IT training with 100% practical learning and placement assistance.
            </p>
            <div className="flex gap-2.5">
              {[
                { I: Facebook, c: "#1877F2" },
                { I: Instagram, c: "#E4405F" },
                { I: Linkedin, c: "#0A66C2" },
                { I: Youtube, c: "#FF0000" },
                { I: Twitter, c: "#1DA1F2" },
              ].map(({ I, c }, i) => (
                <a key={i} href="#"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-110"
                  style={{ background: `${c}22` }}>
                  <I size={14} style={{ color: c }} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm tracking-wide" style={{ fontFamily: "Poppins, sans-serif" }}>Quick Links</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}
                    className="flex items-center gap-1.5 text-gray-400 text-sm hover:text-orange-400 transition-colors"
                    style={{ fontFamily: "Inter, sans-serif" }}>
                    <ChevronRight size={12} style={{ color: ORANGE }} />{label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm tracking-wide" style={{ fontFamily: "Poppins, sans-serif" }}>Top Courses</h4>
            <ul className="space-y-2.5">
              {["Data Science", "Artificial Intelligence", "Full Stack Development", "DevOps", "Cyber Security", "Cloud Computing", "Machine Learning", "Python Programming"].map(c => (
                <li key={c}>
                  <Link to="/courses"
                    className="flex items-center gap-1.5 text-gray-400 text-sm hover:text-orange-400 transition-colors"
                    style={{ fontFamily: "Inter, sans-serif" }}>
                    <ChevronRight size={12} style={{ color: ORANGE }} />{c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm tracking-wide" style={{ fontFamily: "Poppins, sans-serif" }}>Contact Us</h4>
            <ul className="space-y-4">
              {[
                { I: MapPin, text: "123 Tech Park, IT Hub,\nPune, Maharashtra 411001" },
                { I: Phone, text: "+91 98765 43210" },
                { I: Mail, text: "info@vibrantinfosystem.com" },
                { I: Clock, text: "Mon–Sat: 9 AM – 7 PM" },
              ].map(({ I, text }, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-0.5 shrink-0 w-7 h-7 rounded-md flex items-center justify-center"
                    style={{ background: "rgba(249,115,22,0.12)" }}>
                    <I size={13} style={{ color: ORANGE }} />
                  </div>
                  <span className="text-gray-400 text-sm leading-snug" style={{ fontFamily: "Inter, sans-serif" }}>
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderColor: "rgba(255,255,255,0.07)" }}>
          <p className="text-gray-500 text-xs" style={{ fontFamily: "Inter, sans-serif" }}>
            © 2025 Vibrant Infosystem. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((t: any) => (
              <a key={t} href="#" className="text-gray-500 text-xs hover:text-gray-300 transition-colors"
                style={{ fontFamily: "Inter, sans-serif" }}>{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════
   WHATSAPP BUTTON
═══════════════════════════════════════════════ */
function WAButton() {
  return (
    <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-[54px] h-[54px] rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
      style={{ background: "#25D366" }}>
      <MessageCircle size={26} fill="white" color="white" />
    </a>
  );
}

/* ═══════════════════════════════════════════════
   SHARED: SECTION BADGE + TITLE
═══════════════════════════════════════════════ */
type SectionHeadProps = {
  badge?: string;
  title: string;
  sub?: string;
  light?: boolean;
  center?: boolean;
};

function SectionHead({
  badge,
  title,
  sub,
  light = false,
  center = true,
}: SectionHeadProps) {
  return (
    <div className={`mb-14 ${center ? "text-center" : ""}`}>
      {badge && (
        <span className="inline-block text-[11px] font-bold tracking-[2px] uppercase px-3 py-1 rounded-full mb-3"
          style={{ background: "rgba(249,115,22,0.12)", color: ORANGE, fontFamily: "Inter, sans-serif" }}>
          {badge}
        </span>
      )}
      <h2 className={`text-3xl md:text-[38px] font-extrabold leading-tight mb-3`}
        style={{ fontFamily: "Poppins, sans-serif", color: light ? "#fff" : NAVY }}>
        {title}
      </h2>
      {sub && (
        <p className={`text-base max-w-2xl ${center ? "mx-auto" : ""} leading-relaxed`}
          style={{ fontFamily: "Inter, sans-serif", color: light ? "rgba(255,255,255,0.6)" : "#64748B" }}>
          {sub}
        </p>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   SHARED: PAGE HERO BANNER
═══════════════════════════════════════════════ */
type PageBannerProps = {
  title: string;
  sub?: string;
  crumb: string;
};

function PageBanner({ title, sub, crumb }: PageBannerProps) {
  return (
    <section className="relative py-28 overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY2} 50%, #0f2060 100%)` }}>
      {/* grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)",
          backgroundSize: "56px 56px",
        }} />
      {/* glow */}
      <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)" }} />

      <div className="relative max-w-[1280px] mx-auto px-5 lg:px-8 text-center">
        <nav className="flex items-center justify-center gap-2 mb-5 text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
          <Link to="/" className="text-gray-400 hover:text-orange-400 transition-colors">Home</Link>
          <ChevronRight size={13} className="text-gray-600" />
          <span style={{ color: ORANGE }}>{crumb}</span>
        </nav>
        <h1 className="text-4xl md:text-5xl lg:text-[52px] font-extrabold text-white leading-tight mb-5"
          style={{ fontFamily: "Poppins, sans-serif" }}>
          {title}
        </h1>
        {sub && (
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            {sub}
          </p>
        )}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   SHARED: STATS BAR
═══════════════════════════════════════════════ */
function StatsBar() {
  const stats = [
    { I: Users, val: "1500+", label: "Students Trained" },
    { I: Building2, val: "100+", label: "Hiring Partners" },
    { I: GraduationCap, val: "50+", label: "Expert Trainers" },
    { I: TrendingUp, val: "95%", label: "Placement Rate" },
  ];
  return (
    <section style={{ background: NAVY }} className="py-14">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map(({ I, val, label }) => (
          <div
  key={label}
  className="rounded-2xl border p-8 flex flex-col items-center text-center gap-4 transition-all hover:-translate-y-1 hover:border-orange-500/30"
  style={{
    background: "rgba(255,255,255,0.04)",
    borderColor: "rgba(255,255,255,0.08)",
  }}
>
            <div
  className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ background: "rgba(249,115,22,0.15)" }}>
              <I size={22} style={{ color: ORANGE }} />
            </div>
            <div className="text-[34px] font-extrabold text-white leading-none"
              style={{ fontFamily: "Poppins, sans-serif" }}>{val}</div>
              <div
  className="w-10 h-1 rounded-full"
  style={{ background: ORANGE }}
></div>
            <div className="text-gray-400 text-sm" style={{ fontFamily: "Inter, sans-serif" }}>{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   SHARED: COURSE DATA + CARD
═══════════════════════════════════════════════ */
const COURSES = [
  { I: BarChart3, title: "Data Science", desc: "Python, Statistics, Machine Learning, Deep Learning, Tableau.", dur: "6 months", level: "Beginner–Advanced", color: "#3B82F6", tags: ["Python", "ML", "TensorFlow"], cat: "Data" },
  { I: Brain, title: "Artificial Intelligence", desc: "AI, NLP, Computer Vision, Generative AI and model deployment.", dur: "6 months", level: "Intermediate", color: "#8B5CF6", tags: ["AI", "NLP", "OpenCV"], cat: "Data" },
  { I: Code2, title: "Full Stack Development", desc: "React, Node.js, MongoDB, REST APIs and deployment pipelines.", dur: "8 months", level: "Beginner–Advanced", color: ORANGE, tags: ["React", "Node.js", "MongoDB"], cat: "Dev" },
  { I: Server, title: "DevOps", desc: "CI/CD, Docker, Kubernetes, AWS and infrastructure automation.", dur: "4 months", level: "Intermediate", color: "#10B981", tags: ["Docker", "AWS", "Jenkins"], cat: "Cloud" },
  { I: Shield, title: "Cyber Security", desc: "Ethical hacking, penetration testing, network & cloud security.", dur: "5 months", level: "Beginner–Advanced", color: "#EF4444", tags: ["Kali Linux", "OWASP", "Firewall"], cat: "Security" },
  { I: Globe, title: "Cloud Computing", desc: "AWS, Azure, GCP — architecture, services and certifications.", dur: "4 months", level: "Intermediate", color: "#06B6D4", tags: ["AWS", "Azure", "GCP"], cat: "Cloud" },
  { I: Database, title: "Data Analytics", desc: "Power BI, SQL, Excel and business intelligence dashboards.", dur: "3 months", level: "Beginner", color: "#F59E0B", tags: ["Power BI", "SQL", "Excel"], cat: "Data" },
  { I: Cpu, title: "Machine Learning", desc: "Advanced ML algorithms, model building, MLOps and deployment.", dur: "5 months", level: "Advanced", color: "#EC4899", tags: ["Scikit-learn", "Keras", "MLflow"], cat: "Data" },
  { I: Layers, title: "Python Programming", desc: "Fundamentals to advanced Python — OOP, APIs and automation.", dur: "3 months", level: "Beginner", color: "#14B8A6", tags: ["Python", "OOP", "Flask"], cat: "Dev" },
];

function CourseCard({ c }: { c: any }) {
  const Icon = c.I;
  return (
    <div className="bg-white rounded-2xl border flex flex-col overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
      style={{ borderColor: "rgba(13,27,62,0.08)" }}>
      <div className="p-6 flex-1">
      <div
  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
          style={{ background: `${c.color}18` }}>
          <Icon size={22} style={{ color: c.color }} />
        </div>
        <h3 className="font-bold text-base mb-2" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>{c.title}</h3>
        <p className="text-gray-500 text-sm mb-4 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>{c.desc}</p>
        <div className="flex gap-3 text-xs text-gray-400 mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          <span className="flex items-center gap-1"><Clock size={11} />{c.dur}</span>
          <span className="flex items-center gap-1"><Target size={11} />{c.level}</span>
        </div>
<div className="flex flex-wrap gap-1.5">
  {c.tags.map((t: string) => (
    <span
      key={t}
      className="text-[11px] px-2 py-0.5 rounded-full font-medium"
      style={{
        background: `${c.color}14`,
        color: c.color,
        fontFamily: "Inter, sans-serif",
      }}
    >
      {t}
    </span>
  ))}
</div>
      </div>
      <div className="px-6 pb-5 pt-2 border-t" style={{ borderColor: "rgba(13,27,62,0.06)" }}>
        <Link to="/courses"
          className="inline-flex items-center gap-1 text-sm font-semibold transition-colors hover:gap-2"
          style={{ color: ORANGE, fontFamily: "Inter, sans-serif" }}>
          Learn More <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   SHARED: CTA BANNER
═══════════════════════════════════════════════ */
function CTABanner() {
  return (
    <section style={{ background: LIGHT }} className="py-16">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY2} 100%)` }}>
          {/* bg decoration */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)", transform: "translate(-30%, 30%)" }} />

          <div className="relative p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-5">
              {/* rocket icon */}
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(249,115,22,0.18)" }}>
                <Rocket size={32} style={{ color: ORANGE }} />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white" style={{ fontFamily: "Poppins, sans-serif" }}>
                  Ready to Start Your <span style={{ color: ORANGE }}>IT Career?</span>
                </h2>
                <p className="text-gray-300 mt-1 text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
                  Join Vibrant Infosystem today and take the first step towards a successful future.
                </p>
                {/* avatar row */}
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex -space-x-2">
                    {["RS", "PM", "AK", "VR"].map((s, i) => (
                      <div key={i}
                        className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[9px] font-bold text-white"
                        style={{ background: [ORANGE, "#3B82F6", "#10B981", "#8B5CF6"][i] }}>
                        {s}
                      </div>
                    ))}
                  </div>
                  <span className="text-gray-400 text-xs" style={{ fontFamily: "Inter, sans-serif" }}>
                    Trusted by 1500+ Students
                  </span>
                </div>
              </div>
            </div>
            <Link to="/contact"
              className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white text-sm shrink-0 hover:brightness-110 transition-all active:scale-95"
              style={{ background: ORANGE, fontFamily: "Inter, sans-serif", boxShadow: "0 4px 20px rgba(249,115,22,0.45)" }}>
              Enroll Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   LAYOUT WRAPPER
═══════════════════════════════════════════════ */
import { ReactNode } from "react";

function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#fff" }}>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WAButton />
    </div>
  );
}

/* ╔═══════════════════════════════════════════╗
   ║            PAGE: HOME                     ║
   ╚═══════════════════════════════════════════╝ */
function HomePage() {
  const features = [
    { I: GraduationCap, title: "Industry-Oriented Training", desc: "Learn from industry experts with real-world projects and practical curriculum designed for the job market." },
    { I: Code2, title: "Hands-On Experience", desc: "Work on live projects and gain practical skills that employers actively look for in new hires." },
    { I: Award, title: "Certification", desc: "Earn recognized industry certifications to validate your skills and boost your career prospects." },
    { I: Briefcase, title: "Placement Assistance", desc: "We help you get placed in top IT companies with dedicated career support from day one." },
    { I: Users, title: "Small Batch Size", desc: "Personalised attention and better learning outcomes with our limited-seat batches." },
  ];

  const journey = [
    { n: "01", I: BookOpenCheck, t: "Enroll", d: "Choose your course and register online or at our centre." },
    { n: "02", I: MonitorPlay, t: "Learn", d: "Instructor-led live classes with hands-on coding practice." },
    { n: "03", I: Code2, t: "Build Projects", d: "Develop 5+ real-world projects for your portfolio." },
    { n: "04", I: Trophy, t: "Get Certified", d: "Earn industry-recognised certificates upon completion." },
    { n: "05", I: Target, t: "Interview Prep", d: "Mock interviews, resume building and aptitude training." },
    { n: "06", I: Rocket, t: "Get Placed", d: "Land your dream job through our 100+ hiring partner network." },
  ];

  const testimonials = [
    { name: "Rahul Kumar", role: "Data Analyst @ TCS", text: "The practical training and placement support helped me land my dream job at TCS within just 2 months of completing the course. Life-changing experience!" },
    { name: "Anjali Singh", role: "Full Stack Dev @ Infosys", text: "I went from zero coding knowledge to a full-time developer role. The hands-on projects and mentor sessions were exactly what I needed to succeed." },
    { name: "Vikram Patel", role: "DevOps Engineer @ Wipro", text: "Top-notch DevOps curriculum with real-world scenarios and expert instructors. The placement support was exceptional. Highly recommended!" },
  ];

  const [tIdx, setTIdx] = useState(0);

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[calc(100vh-68px)] flex items-center overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY2} 55%, #0e245c 100%)` }}>
        {/* grid bg */}
        <div className="absolute inset-0"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px)",
            backgroundSize: "64px 64px",
          }} />
        {/* orange glow */}
        <div className="absolute top-10 right-0 w-[600px] h-[600px] pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.09) 0%, transparent 65%)" }} />
        <div className="absolute -bottom-20 left-0 w-[400px] h-[400px] pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.06) 0%, transparent 70%)" }} />

        <div className="relative max-w-[1280px] mx-auto px-5 lg:px-8 w-full py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* LEFT COPY */}
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-[1.5px] uppercase mb-7"
                style={{ background: "rgba(249,115,22,0.14)", color: ORANGE, border: `1px solid rgba(249,115,22,0.28)`, fontFamily: "Inter, sans-serif" }}>
                <Zap size={11} /> LEARN · BUILD · INNOVATE
              </div>

              <h1 className="text-[48px] md:text-[58px] lg:text-[54px] xl:text-[62px] font-black text-white leading-[1.08] mb-6"
                style={{ fontFamily: "Poppins, sans-serif" }}>
                Build Your Career<br />in{" "}
                <span style={{ color: ORANGE }}>IT Industry</span>
              </h1>

              <p className="text-gray-300 text-lg leading-relaxed mb-9 max-w-[500px]" style={{ fontFamily: "Inter, sans-serif" }}>
                Industry-oriented training in Data Science, AI, Full Stack, DevOps and more with 100% practical learning and placement assistance.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link to="/courses"
                  className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white text-[15px] hover:brightness-110 transition-all active:scale-95"
                  style={{ background: ORANGE, fontFamily: "Inter, sans-serif", boxShadow: "0 4px 22px rgba(249,115,22,0.42)" }}>
                  Explore Courses <ArrowRight size={17} />
                </Link>
                <button
                  className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white text-[15px] hover:bg-white/10 transition-colors"
                  style={{ border: "2px solid rgba(255,255,255,0.22)", fontFamily: "Inter, sans-serif" }}>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "rgba(249,115,22,0.2)" }}>
                    <Play size={13} style={{ color: ORANGE }} fill={ORANGE} />
                  </div>
                  Watch Video
                </button>
              </div>

              {/* Trust row */}
              <div className="flex items-center gap-7">
                {[["1500+", "Students"], ["95%", "Placed"], ["50+", "Trainers"]].map(([v, l]) => (
                  <div key={l}>
                    <div className="text-2xl font-extrabold text-white" style={{ fontFamily: "Poppins, sans-serif" }}>{v}</div>
                    <div className="text-xs text-gray-400" style={{ fontFamily: "Inter, sans-serif" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT – code editor */}
            <div className="hidden lg:flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[480px]">
                {/* Editor card */}
                <div className="rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.5)]"
                  style={{ background: "#0f1e3d", border: "1px solid rgba(255,255,255,0.08)" }}>
                  {/* Titlebar */}
                  <div className="flex items-center gap-1.5 px-4 py-3.5" style={{ background: "#071123", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <span className="w-3 h-3 rounded-full" style={{ background: "#FF5F57" }} />
                    <span className="w-3 h-3 rounded-full" style={{ background: "#FFBD2E" }} />
                    <span className="w-3 h-3 rounded-full" style={{ background: "#28CA41" }} />
                    <span className="ml-3 text-[12px] text-gray-400 font-mono">career_builder.py</span>
                  </div>
                  {/* Code */}
                  <div className="p-6 font-mono text-[13px] space-y-1.5 leading-relaxed">
                    <div><span style={{ color: "#C678DD" }}>import</span> <span style={{ color: "#61AFEF" }}>vibrant_infosystem</span> <span style={{ color: "#C678DD" }}>as</span> <span style={{ color: "#98C379" }}>vi</span></div>
                    <div className="mt-3"><span style={{ color: "#E5C07B" }}>career</span> <span style={{ color: "#ABB2BF" }}>=</span> <span style={{ color: "#61AFEF" }}>vi</span><span style={{ color: "#ABB2BF" }}>.</span><span style={{ color: "#98C379" }}>start_learning</span><span style={{ color: "#ABB2BF" }}>(</span></div>
                    <div className="pl-5"><span style={{ color: ORANGE }}>course</span><span style={{ color: "#ABB2BF" }}>=</span><span style={{ color: "#98C379" }}>"Data Science"</span><span style={{ color: "#ABB2BF" }}>,</span></div>
                    <div className="pl-5"><span style={{ color: ORANGE }}>mode</span><span style={{ color: "#ABB2BF" }}>=</span><span style={{ color: "#98C379" }}>"hands_on"</span><span style={{ color: "#ABB2BF" }}>,</span></div>
                    <div className="pl-5"><span style={{ color: ORANGE }}>placement</span><span style={{ color: "#ABB2BF" }}>=</span><span style={{ color: "#61AFEF" }}>True</span></div>
                    <div><span style={{ color: "#ABB2BF" }}>)</span></div>
                    <div className="mt-3 mb-1"><span style={{ color: "#5C6370", fontStyle: "italic" }}># Output</span></div>
                    <div><span style={{ color: "#ABB2BF" }}>print</span><span style={{ color: "#ABB2BF" }}>(career.</span><span style={{ color: "#98C379" }}>result</span><span style={{ color: "#ABB2BF" }}>)</span></div>
                    <div className="mt-3 px-3 py-2 rounded-lg" style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)" }}>
                      <span style={{ color: "#98C379" }}>✓ </span>
                      <span style={{ color: ORANGE }}>"Dream IT Job Achieved! 🚀"</span>
                    </div>
                  </div>
                </div>

                {/* Floating tech badges */}
                {[
                  { t: "Python", c: "#3776AB", style: { top: "8%", right: "-14%" } },
                  { t: "AI / ML", c: "#8B5CF6", style: { top: "44%", right: "-18%" } },
                  { t: "AWS", c: ORANGE, style: { bottom: "22%", right: "-10%" } },
                  { t: "React.js", c: "#61DAFB", style: { top: "3%", left: "-12%" } },
                  { t: "DevOps", c: "#10B981", style: { bottom: "16%", left: "-16%" } },
                ].map(({ t, c, style }) => (
                  <div key={t}
                    className="absolute text-white text-[12px] font-bold px-3 py-1.5 rounded-lg shadow-lg"
                    style={{ background: c, fontFamily: "Inter, sans-serif", ...style }}>
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* wave */}
        <div className="absolute bottom-0 inset-x-0">
          <svg viewBox="0 0 1440 72" fill="none" className="w-full block">
            <path d="M0 36 C360 72 1080 0 1440 36 L1440 72 L0 72Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <SectionHead badge="Why Choose Us" title="What Makes Vibrant Infosystem Different?"
            sub="We combine deep industry expertise with practical, project-based training to deliver measurable career outcomes." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {features.map(({ I, title, desc }) => (
              <div key={title}
                className="p-6 rounded-2xl border text-center group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                style={{ borderColor: "rgba(13,27,62,0.08)" }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"
                  style={{ background: "rgba(249,115,22,0.1)" }}>
                  <I size={28} style={{ color: ORANGE }} />
                </div>
                <h3 className="font-bold text-[13.5px] mb-2" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <StatsBar />

      {/* ── COURSES ── */}
      <section className="py-24" style={{ background: LIGHT }}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <SectionHead badge="Our Courses" title="Explore Our Top Courses"
            sub="Comprehensive, industry-aligned programs taught by working professionals with live project experience." />
          <Swiper
  modules={[Autoplay, FreeMode]}
  spaceBetween={24}
  slidesPerView={3}
  loop={true}
  freeMode={true}
  speed={6000}
  autoplay={{
    delay: 1,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  }}
  breakpoints={{
    320: {
      slidesPerView: 1,
    },
    640: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  }}
>
  {[...COURSES, ...COURSES].map((c, index) => (
    <SwiperSlide key={index}>
      <CourseCard c={c} />
    </SwiperSlide>
  ))}
</Swiper>
          <div className="text-center mt-12">
            <Link to="/courses"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white hover:brightness-110 transition-all active:scale-95"
              style={{ background: NAVY, fontFamily: "Inter, sans-serif" }}>
              View All Courses <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── LEARNING JOURNEY ── */}
      <section className="py-24" style={{ background: NAVY }}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <SectionHead badge="Your Path" title="The Journey to Your Dream Job"
            sub="A structured, outcome-focused roadmap that takes you from enrollment to employment." light />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {journey.map(({n, I, t, d }) => (
              <div key={n}
                className="relative p-7 rounded-2xl border group hover:border-orange-500/30 transition-all"
                style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}>
                <div
  key={t}
  className="p-7 rounded-2xl border group hover:border-orange-500/30 transition-all text-center"
  style={{
    background: "rgba(255,255,255,0.04)",
    borderColor: "rgba(255,255,255,0.08)",
  }}
>
  <div
    className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
    style={{ background: "rgba(249,115,22,0.15)" }}
  >
    <I size={26} style={{ color: ORANGE }} />
  </div>

  <h3
    className="font-bold text-white mb-2"
    style={{ fontFamily: "Poppins, sans-serif" }}
  >
    {t}
  </h3>

  <p
    className="text-gray-400 text-sm leading-relaxed"
    style={{ fontFamily: "Inter, sans-serif" }}
  >
    {d}
  </p>
</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <SectionHead badge="Success Stories" title="What Our Students Say"
            sub="Real stories from students who transformed their careers with Vibrant Infosystem." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, text }) => (
              <div key={name} className="p-7 rounded-2xl border hover:shadow-lg transition-shadow"
                style={{ borderColor: "rgba(13,27,62,0.08)" }}>
                <Quote size={24} style={{ color: ORANGE }} className="mb-4 opacity-60" />
                <p className="text-gray-600 text-sm leading-relaxed mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
                  "{text}"
                </p>
                <div className="flex gap-0.5 mb-4">
                  {[0,1,2,3,4].map(i => <Star key={i} size={13} fill={ORANGE} style={{ color: ORANGE }} />)}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-xs shrink-0"
                    style={{ background: NAVY, fontFamily: "Poppins, sans-serif" }}>
                    {name.split(" ").map(x => x[0]).join("")}
                  </div>
                  <div>
                    <div className="font-bold text-sm" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>{name}</div>
                    <div className="text-xs" style={{ color: ORANGE, fontFamily: "Inter, sans-serif" }}>{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <CTABanner />
    </>
  );
}

/* ╔═══════════════════════════════════════════╗
   ║            PAGE: ABOUT                    ║
   ╚═══════════════════════════════════════════╝ */
function AboutPage() {
  const values = [
    { I: Target, t: "Excellence", d: "We maintain the highest standards in curriculum design, teaching quality and student support." },
    { I: Users, t: "Community", d: "Building a strong network of learners, mentors and industry professionals." },
    { I: Zap, t: "Innovation", d: "Continuously evolving curriculum to stay ahead of rapidly changing industry demands." },
    { I: Award, t: "Integrity", d: "Transparent, ethical practices in pricing, placement claims and all operations." },
  ];
  const team = [
    { n: "Dr. Rajesh Sharma", r: "Founder & CEO", e: "15+ yrs in IT & EdTech", init: "RS" },
    { n: "Priya Mehta", r: "Head of Training", e: "12+ yrs in Corporate Training", init: "PM" },
    { n: "Amit Verma", r: "Lead Data Science Trainer", e: "10+ yrs in DS / ML at MNCs", init: "AV" },
    { n: "Sneha Patil", r: "Placement Head", e: "8+ yrs in HR & Talent Acquisition", init: "SP" },
    { n: "Rohan Desai", r: "Full Stack Lead Trainer", e: "9+ yrs in Product Engineering", init: "RD" },
    { n: "Kavita Joshi", r: "DevOps & Cloud Trainer", e: "7+ yrs at Cloud-Native Companies", init: "KJ" },
  ];

  return (
    <>
      <PageBanner title="About Vibrant Infosystem" sub="Empowering careers through industry-oriented IT education since 2018 — bridging the gap between campus and corporate." crumb="About Us" />

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHead badge="Our Story" title="Building India's Next Generation of IT Professionals" center={false} />
            <p className="text-gray-600 text-[15px] leading-relaxed mb-5" style={{ fontFamily: "Inter, sans-serif" }}>
              Vibrant Infosystem was founded with a singular vision: to bridge the gap between academic education and industry requirements. We believe every student deserves access to quality, practical IT training that leads to real employment.
            </p>
            <p className="text-gray-600 text-[15px] leading-relaxed mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
              Since 2018, we have trained over 1,500+ students across Data Science, AI, Full Stack Development, DevOps and Cyber Security. Our 95% placement rate is a testament to our unwavering commitment to student success.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[["2018", "Founded"], ["1500+", "Alumni"], ["100+", "Companies"], ["50+", "Trainers"]].map(([v, l]) => (
                <div key={l} className="p-4 rounded-xl text-center border" style={{ borderColor: "rgba(13,27,62,0.09)" }}>
                  <div className="text-2xl font-extrabold mb-0.5" style={{ color: ORANGE, fontFamily: "Poppins, sans-serif" }}>{v}</div>
                  <div className="text-xs text-gray-500" style={{ fontFamily: "Inter, sans-serif" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { I: Target, t: "Our Mission", d: "Provide world-class IT education that is affordable, practical and placement-focused — making quality learning accessible to every student." },
              { I: Globe, t: "Our Vision", d: "Become India's most trusted IT training institute with a global network of successful tech professionals." },
              { I: Layers, t: "Our Approach", d: "Project-based learning, live industry sessions and mentorship from working professionals for maximum career impact." },
              { I: Award, t: "Our Promise", d: "100% placement assistance, ongoing career support and lifetime alumni community access for every enrolled student." },
            ].map(({ I, t, d }) => (
              <div key={t} className="p-5 rounded-2xl border hover:shadow-md transition-shadow" style={{ borderColor: "rgba(13,27,62,0.08)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: "rgba(249,115,22,0.1)" }}>
                  <I size={20} style={{ color: ORANGE }} />
                </div>
                <h4 className="font-bold text-sm mb-1.5" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>{t}</h4>
                <p className="text-xs text-gray-500 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ background: LIGHT }}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <SectionHead badge="Core Values" title="What We Stand For" sub="Our values are the foundation of every decision we make — from curriculum design to student support." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ I, t, d }) => (
              <div key={t} className="bg-white p-8 rounded-2xl border text-center hover:shadow-lg transition-shadow" style={{ borderColor: "rgba(13,27,62,0.08)" }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: "rgba(249,115,22,0.1)" }}>
                  <I size={28} style={{ color: ORANGE }} />
                </div>
                <h3 className="font-bold mb-2" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>{t}</h3>
                <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <SectionHead badge="Our Team" title="Meet the Experts Behind Your Success" sub="Experienced industry professionals dedicated to your career growth." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map(({ n, r, e, init }) => (
              <div key={n} className="rounded-2xl border overflow-hidden hover:shadow-xl transition-all group" style={{ borderColor: "rgba(13,27,62,0.08)" }}>
                <div className="h-44 flex items-center justify-center relative"
                  style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY2} 100%)` }}>
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center font-black text-2xl text-white"
                    style={{ background: "rgba(249,115,22,0.2)", fontFamily: "Poppins, sans-serif" }}>
                    {init}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>{n}</h3>
                  <p className="text-sm font-semibold mt-0.5 mb-1" style={{ color: ORANGE, fontFamily: "Inter, sans-serif" }}>{r}</p>
                  <p className="text-xs text-gray-500" style={{ fontFamily: "Inter, sans-serif" }}>{e}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsBar />
      <CTABanner />
    </>
  );
}

/* ╔═══════════════════════════════════════════╗
   ║            PAGE: COURSES                  ║
   ╚═══════════════════════════════════════════╝ */
function CoursesPage() {
  const cats = ["All", "Data", "Dev", "Cloud", "Security"];
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? COURSES : COURSES.filter(c => c.cat === active);

  return (
    <>
      <PageBanner title="Our Courses" sub="Comprehensive, industry-aligned programs designed by professionals to launch your IT career." crumb="Courses" />

      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          {/* Filter pills */}
          <div className="flex flex-wrap gap-3 justify-center mb-14">
            {cats.map(c => (
              <button key={c} onClick={() => setActive(c)}
                className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all"
                style={{
                  fontFamily: "Inter, sans-serif",
                  background: active === c ? ORANGE : "#F1F5F9",
                  color: active === c ? "#fff" : "#475569",
                  boxShadow: active === c ? "0 3px 12px rgba(249,115,22,0.35)" : "none",
                }}>
                {c === "All" ? "All Courses" : c === "Dev" ? "Development" : c === "Cloud" ? "Cloud & DevOps" : c}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(c => <CourseCard key={c.title} c={c} />)}
          </div>
        </div>
      </section>

      {/* Curriculum highlights */}
      <section className="py-20" style={{ background: NAVY }}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <SectionHead badge="Curriculum" title="What You Will Learn" sub="Every course is designed around real industry requirements and job-readiness." light />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { I: Code2, t: "5+ Real-World Projects", d: "Build production-grade projects that go straight into your portfolio and impress recruiters." },
              { I: MonitorPlay, t: "Live Doubt Sessions", d: "Weekly live sessions with expert trainers to clear concepts, review code and get mentored." },
              { I: Briefcase, t: "Career Readiness", d: "Resume building, LinkedIn optimisation, mock interviews and aptitude preparation included." },
            ].map(({ I, t, d }) => (
              <div key={t} className="p-8 rounded-2xl border text-center" style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(249,115,22,0.15)" }}>
                  <I size={24} style={{ color: ORANGE }} />
                </div>
                <h3 className="font-bold text-white mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>{t}</h3>
                <p className="text-gray-400 text-sm" style={{ fontFamily: "Inter, sans-serif" }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsBar />
      <CTABanner />
    </>
  );
}

/* ╔═══════════════════════════════════════════╗
   ║     PAGE: INTERNSHIP & PROJECTS           ║
   ╚═══════════════════════════════════════════╝ */
function InternshipProjectsPage() {
  const programs = [
    { I: GraduationCap, t: "Summer Internship", dur: "2 months", pay: "Certificate + Experience", feats: ["Live project work", "Industry mentor", "Completion certificate", "Portfolio project"] },
    { I: Briefcase, t: "6-Month Industry Internship", dur: "6 months", pay: "Paid stipend", feats: ["Full-time project role", "Real business exposure", "Recommendation letter", "Job opportunity"] },
    { I: Brain, t: "Research Internship", dur: "3 months", pay: "Scholarship available", feats: ["AI / Data research", "Publication support", "Expert guidance", "Verified certificate"] },
    { I: Globe, t: "Remote Internship", dur: "Flexible", pay: "Performance-based", feats: ["Work from home", "Flexible timing", "Multiple tech stacks", "Global exposure"] },
  ];

  const projects = [
    { t: "Customer Churn Prediction", cat: "Data Science", tech: ["Python", "Scikit-learn", "Flask"], d: "ML model to predict telecom customer churn with 91% accuracy and a live Streamlit dashboard." },
    { t: "AI-Powered E-Commerce Chatbot", cat: "AI", tech: ["NLP", "TensorFlow", "React"], d: "Intelligent chatbot handling customer queries and product recommendations using transformer models." },
    { t: "Hospital Management System", cat: "Full Stack", tech: ["React", "Node.js", "MongoDB"], d: "Complete CRUD web application for managing hospital patients, staff and appointments." },
    { t: "CI/CD Pipeline Automation", cat: "DevOps", tech: ["Docker", "Jenkins", "AWS"], d: "Automated deployment pipeline reducing release cycles by 70% with zero-downtime deployments." },
    { t: "Stock Price Forecasting App", cat: "Data Science", tech: ["LSTM", "Pandas", "Streamlit"], d: "Deep learning model for stock price forecasting with a live interactive dashboard." },
    { t: "Network Threat Detector", cat: "Security", tech: ["Python", "ML", "Wireshark"], d: "Real-time network anomaly detection system using unsupervised machine learning algorithms." },
  ];

  const projCats = ["All", "Data Science", "AI", "Full Stack", "DevOps", "Security"];
  const [pf, setPf] = useState("All");
  const fp = pf === "All" ? projects : projects.filter(p => p.cat === pf);

  return (
    <>
      <PageBanner title="Internship & Projects" sub="Gain real-world experience through structured internship programs and hands-on industry-grade project work." crumb="Internship & Projects" />

      {/* Internship Programs */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <SectionHead badge="Internship Programs" title="Launch Your Career with Real Experience" sub="Our structured programs connect you to real projects, mentors and companies." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map(({ I, t, dur, pay, feats }) => (
              <div key={t} className="rounded-2xl border overflow-hidden hover:shadow-xl transition-all group" style={{ borderColor: "rgba(13,27,62,0.08)" }}>
                <div className="p-6 text-center" style={{ background: `linear-gradient(135deg, ${NAVY}, ${NAVY2})` }}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3" style={{ background: "rgba(249,115,22,0.2)" }}>
                    <I size={28} style={{ color: ORANGE }} />
                  </div>
                  <h3 className="font-bold text-white text-[15px]" style={{ fontFamily: "Poppins, sans-serif" }}>{t}</h3>
                  <p className="text-gray-400 text-xs mt-1.5" style={{ fontFamily: "Inter, sans-serif" }}>{dur} · {pay}</p>
                </div>
                <div className="p-5">
                  <ul className="space-y-2 mb-5">
                    {feats.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600" style={{ fontFamily: "Inter, sans-serif" }}>
                        <CheckCircle size={13} style={{ color: ORANGE }} /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact"
                    className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-sm font-semibold text-white"
                    style={{ background: ORANGE, fontFamily: "Inter, sans-serif" }}>
                    Apply Now <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="py-24" style={{ background: LIGHT }}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <SectionHead badge="Student Projects" title="Real Projects Built by Our Students" sub="Every course includes portfolio-ready project work that impresses recruiters and hiring managers." />
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {projCats.map(c => (
              <button key={c} onClick={() => setPf(c)}
                className="px-5 py-2 rounded-full text-sm font-semibold transition-all"
                style={{ fontFamily: "Inter, sans-serif", background: pf === c ? ORANGE : "#E2E8F0", color: pf === c ? "#fff" : "#475569" }}>
                {c}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fp.map(({ t, cat, tech, d }) => (
              <div key={t} className="bg-white rounded-2xl p-6 border hover:shadow-lg transition-shadow" style={{ borderColor: "rgba(13,27,62,0.08)" }}>
                <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3" style={{ background: "rgba(249,115,22,0.1)", color: ORANGE, fontFamily: "Inter, sans-serif" }}>{cat}</span>
                <h3 className="font-bold mb-2" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>{t}</h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>{d}</p>
                <div className="flex flex-wrap gap-1.5">
                  {tech.map(x => <span key={x} className="text-xs px-2 py-0.5 rounded font-medium" style={{ background: "#F1F5F9", color: "#475569", fontFamily: "Inter, sans-serif" }}>{x}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsBar />
      <CTABanner />
    </>
  );
}

/* ╔═══════════════════════════════════════════╗
   ║    PAGE: PLACEMENTS & TRAINING            ║
   ╚═══════════════════════════════════════════╝ */
function PlacementsTrainingPage() {
  const services = [
    { I: FileText, t: "Resume Building", d: "ATS-friendly, recruiter-approved resumes tailored to your target role and company." },
    { I: Users, t: "Mock Interviews", d: "Practice rounds with industry professionals to sharpen your responses and build confidence." },
    { I: Globe, t: "Exclusive Job Portal", d: "Access to curated job listings from 100+ partner companies not listed publicly." },
    { I: TrendingUp, t: "Aptitude Training", d: "Intensive aptitude, reasoning and verbal sessions for campus and off-campus drives." },
    { I: Star, t: "Soft Skills Training", d: "Communication, presentation, professional etiquette and leadership workshops." },
    { I: Handshake, t: "Placement Drives", d: "Regular on-campus and virtual placement drives with our network of hiring partners." },
  ];

  const partners = ["TCS", "Infosys", "Wipro", "HCL", "Cognizant", "Tech Mahindra", "Accenture", "Capgemini", "IBM", "Oracle", "Microsoft", "Amazon"];

  const corpServices = [
    { I: Layers, t: "Custom Training Programs", d: "Tailored modules aligned with your company's tech stack, business goals and team skill gaps." },
    { I: Users, t: "Team Upskilling", d: "Batch training sessions for entire teams in emerging technologies and modern frameworks." },
    { I: BarChart3, t: "Skill Assessment & ROI", d: "Pre and post-training assessments with detailed analytics to measure skill improvement and ROI." },
    { I: MonitorPlay, t: "Online & On-site Delivery", d: "Flexible formats — fully online, on-site at your premises, or hybrid blended delivery." },
    { I: Briefcase, t: "Industry Certifications", d: "Prepare your team for globally recognised certifications in AWS, Azure, GCP, and more." },
    { I: Globe, t: "Dedicated Account Manager", d: "A single point of contact to manage scheduling, content, progress and reporting end to end." },
  ];

  const testimonials = [
    { n: "Rahul Kumar", r: "Data Analyst @ TCS", t: "Vibrant's placement team was exceptional. They prepped me for every interview round and I got placed in 2 months!" },
    { n: "Anjali Singh", r: "Full Stack Dev @ Infosys", t: "From zero experience to a full-time developer role — the placement support made all the difference." },
    { n: "Vikram Patel", r: "DevOps Engineer @ Wipro", t: "Three mock interviews, resume revamp and salary negotiation coaching. Got my offer letter in 6 weeks!" },
  ];

  return (
    <>
      <PageBanner title="Placements & Corporate Training" sub="End-to-end placement support for students and enterprise training solutions for organisations." crumb="Placements & Training" />

      {/* Placement Services */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <SectionHead badge="Placement Services" title="Your Dream Job is Our Goal" sub="Comprehensive placement support from day one — resume to offer letter." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ I, t, d }) => (
             <div
  key={t}
  className="p-7 rounded-2xl border hover:shadow-lg transition-all group text-center" style={{ borderColor: "rgba(13,27,62,0.08)" }}>
  <div
  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform" style={{ background: "rgba(249,115,22,0.1)" }}>
                  <I size={22} style={{ color: ORANGE }} />
                </div>
               <h3 className="font-bold text-xl mb-3" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>{t}</h3>
               <p className="text-gray-500 text-sm leading-7 max-w-[270px] mx-auto"style={{ fontFamily: "Inter, sans-serif" }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Partners */}
      <section className="py-16" style={{ background: LIGHT }}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <SectionHead badge="Our Network" title="Companies That Hire Our Students" sub="We have active placement relationships with 100+ top IT companies." />
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {partners.map(p => (
              <div key={p}
                className="h-16 bg-white rounded-xl border flex items-center justify-center font-bold text-sm shadow-sm hover:shadow-md hover:border-orange-200 transition-all"
                style={{ borderColor: "rgba(13,27,62,0.1)", fontFamily: "Poppins, sans-serif", color: NAVY }}>
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsBar />

      {/* Corporate Training */}
      <section className="py-24" style={{ background: NAVY }}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <SectionHead badge="Corporate Training" title="Enterprise Upskilling Solutions" sub="Partner with us to future-proof your workforce with cutting-edge technology training." light />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {corpServices.map(({ I, t, d }) => (
             <div
  key={t}
  className="p-7 rounded-2xl border text-center" style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}>
                <div
  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
  style={{ background: "rgba(249,115,22,0.15)" }}
>
                  <I size={22} style={{ color: ORANGE }} />
                </div>
              <h3 className="font-bold text-white text-xl mb-3"style={{ fontFamily: "Poppins, sans-serif" }}>{t}</h3>
               <p className="text-gray-400 text-sm leading-7 max-w-[270px] mx-auto"style={{ fontFamily: "Inter, sans-serif" }}>{d}</p>
              </div>
            ))}
          </div>
       <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t pt-12" style={{ borderColor: "rgba(255,255,255,0.07)" }}>   
            {[["200+", "Corporates Trained"], ["5000+", "Employees Upskilled"], ["40+", "Tech Domains Covered"], ["4.8 / 5", "Client Satisfaction"]].map(([v, l]) => (
  <div
  key={l}
  className="text-center rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-orange-500/40 cursor-pointer"
  style={{
    background: "rgba(255,255,255,0.04)",
    borderColor: "rgba(255,255,255,0.08)",
  }}
>
                <div className="text-3xl font-extrabold" style={{ color: ORANGE, fontFamily: "Poppins, sans-serif" }}>{v}</div>
                <div className="text-gray-400 text-sm mt-1" style={{ fontFamily: "Inter, sans-serif" }}>{l}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white hover:brightness-110 transition-all"
              style={{ background: ORANGE, fontFamily: "Inter, sans-serif" }}>
              Request a Proposal <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <SectionHead badge="Success Stories" title="Students Who Got Placed" sub="Real results from students who trusted Vibrant Infosystem for their career." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ n, r, t }) => (
              <div key={n} className="p-7 rounded-2xl border hover:shadow-lg transition-shadow" style={{ borderColor: "rgba(13,27,62,0.08)" }}>
                <Quote size={22} style={{ color: ORANGE }} className="mb-4 opacity-60" />
                <p className="text-gray-600 text-sm leading-relaxed mb-5" style={{ fontFamily: "Inter, sans-serif" }}>"{t}"</p>
                <div className="flex gap-0.5 mb-4">{[0,1,2,3,4].map(i => <Star key={i} size={13} fill={ORANGE} style={{ color: ORANGE }} />)}</div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: NAVY, fontFamily: "Poppins, sans-serif" }}>
                    {n.split(" ").map(x => x[0]).join("")}
                  </div>
                  <div>
                    <div className="font-bold text-sm" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>{n}</div>
                    <div className="text-xs" style={{ color: ORANGE, fontFamily: "Inter, sans-serif" }}>{r}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

/* ╔═══════════════════════════════════════════╗
   ║            PAGE: BLOG                     ║
   ╚═══════════════════════════════════════════╝ */
function BlogPage() {
const posts = [
  {
    slug: "data-science-skills",
    t: "Top 10 Data Science Skills Employers Look For in 2025",
    cat: "Data Science",
    date: "Jun 15, 2025",
    read: "5 min read",
    e: "Discover the must-have data science skills that top companies are actively seeking in new hires this year.",
    c: "#3B82F6"
  },
  {
    slug: "first-devops-job",
    t: "How to Land Your First DevOps Job Without Prior Experience",
    cat: "DevOps",
    date: "Jun 10, 2025",
    read: "7 min read",
    e: "A step-by-step guide to breaking into DevOps — from the right tools to building a compelling portfolio.",
    c: "#10B981"
  },
  {
    slug: "ai-vs-machine-learning",
    t: "AI vs Machine Learning: What Is the Actual Difference?",
    cat: "AI",
    date: "Jun 5, 2025",
    read: "4 min read",
    e: "We clarify the often-confused terms AI and Machine Learning with real examples and career guidance.",
    c: "#8B5CF6"
  },
  {
    slug: "full-stack-development",
    t: "Why Full Stack Development Is the Most In-Demand Skill of 2025",
    cat: "Full Stack",
    date: "May 28, 2025",
    read: "6 min read",
    e: "Full stack developers are in high demand. Here is why and how you can become one in just 8 months.",
    c: ORANGE
  },
  {
    slug: "cyber-security-career",
    t: "Cybersecurity Career Guide: Paths, Certifications and Salaries",
    cat: "Cyber Security",
    date: "May 20, 2025",
    read: "8 min read",
    e: "Everything you need to know about building a cybersecurity career from scratch including top certifications.",
    c: "#EF4444"
  },
  {
    slug: "aws-cloud-roadmap",
    t: "Cloud Computing with AWS: The Complete Beginner Roadmap",
    cat: "Cloud",
    date: "May 12, 2025",
    read: "6 min read",
    e: "Start your cloud journey with our comprehensive guide to AWS services, pricing and career paths.",
    c: "#06B6D4"
  },
];

  return (
    <>
      <PageBanner title="Blog & Resources" sub="Insights, career guides and tech articles from our expert training team and industry contributors." crumb="Blog" />

      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {posts.map(({ slug, t, cat, date, read, e, c }) => (
              <article key={t} className="rounded-2xl border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group" style={{ borderColor: "rgba(13,27,62,0.08)" }}>
                {/* Thumbnail */}
                <div className="h-48 relative overflow-hidden flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY2} 100%)` }}>
                  <div className="absolute inset-0"
                    style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)", backgroundSize: "28px 28px" }} />
                  <span className="text-[64px] font-black opacity-10 text-white select-none" style={{ fontFamily: "Poppins, sans-serif" }}>{cat[0]}</span>
                  <div className="absolute bottom-4 left-4">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: c, color: "#fff", fontFamily: "Inter, sans-serif" }}>{cat}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-3" style={{ fontFamily: "Inter, sans-serif" }}>
                    <span className="flex items-center gap-1"><Calendar size={11} />{date}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{read}</span>
                  </div>
                  <h3 className="font-bold text-[15px] leading-snug mb-3 group-hover:text-orange-500 transition-colors" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>{t}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5" style={{ fontFamily: "Inter, sans-serif" }}>{e}</p>
                  <Link
to={`/blog/${slug}`}
  className="flex items-center gap-1.5 text-sm font-semibold hover:gap-2.5 transition-all"
  style={{ color: ORANGE, fontFamily: "Inter, sans-serif" }}
>
  Read Article <ArrowRight size={13} />
</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20" style={{ background: LIGHT }}>
        <div className="max-w-xl mx-auto px-5 text-center">
          <h2 className="text-3xl font-extrabold mb-3" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>Stay in the Loop</h2>
          <p className="text-gray-500 mb-8" style={{ fontFamily: "Inter, sans-serif" }}>Weekly tech articles, career tips and course updates delivered to your inbox.</p>
          <div className="flex gap-3 bg-white rounded-xl p-2 border shadow-sm" style={{ borderColor: "rgba(13,27,62,0.1)" }}>
            <input type="email" placeholder="Enter your email address"
              className="flex-1 px-4 py-2.5 text-sm rounded-lg outline-none bg-transparent"
              style={{ fontFamily: "Inter, sans-serif" }} />
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-white text-sm font-semibold shrink-0"
              style={{ background: ORANGE, fontFamily: "Inter, sans-serif" }}>
              <Send size={14} /> Subscribe
            </button>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

function BlogArticlePage() {
  const { slug } = useParams();

  return (
    <>
      <PageBanner
        title="Top 10 Data Science Skills Employers Look For in 2025"
        sub="Everything you need to know before starting your Data Science career."
        crumb="Blog Article"
      />

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-5">

          <div
            className="h-[420px] rounded-2xl mb-10 flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY2} 100%)`,
            }}
          >
            <span
              className="text-8xl font-black text-white opacity-10"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              DS
            </span>
          </div>

          <h1
            className="text-4xl font-extrabold mb-6"
            style={{
              color: NAVY,
              fontFamily: "Poppins, sans-serif",
            }}
          >
            Top 10 Data Science Skills Employers Look For in 2025
          </h1>

          <div
            className="flex gap-5 text-sm text-gray-500 mb-8"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            <span>📅 June 15, 2025</span>
            <span>⏱️ 5 min read</span>
          </div>

          <p className="text-gray-600 leading-8 mb-6">
            Data Science continues to be one of the highest-paying careers in
            the technology industry. Companies are actively hiring candidates
            with practical skills in Python, SQL, Machine Learning, Statistics,
            Data Visualization and Artificial Intelligence.
          </p>

          <h2
            className="text-2xl font-bold mt-10 mb-5"
            style={{
              color: NAVY,
              fontFamily: "Poppins, sans-serif",
            }}
          >
            Top Skills Every Data Scientist Needs
          </h2>

          <ul className="list-disc pl-6 space-y-3 text-gray-600 leading-7">
            <li>Python Programming</li>
            <li>SQL & Database Management</li>
            <li>Machine Learning</li>
            <li>Deep Learning</li>
            <li>Statistics & Mathematics</li>
            <li>Power BI / Tableau</li>
            <li>Data Cleaning</li>
            <li>Communication Skills</li>
          </ul>

          <p className="mt-8 text-gray-600 leading-8">
            Building real-world projects and maintaining a strong portfolio will
            significantly improve your chances of getting hired by top IT
            companies.
          </p>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 mt-10 px-7 py-3 rounded-xl text-white font-bold"
            style={{
              background: ORANGE,
              fontFamily: "Inter, sans-serif",
            }}
          >
            ← Back to Blog
          </Link>

        </div>
      </section>
    </>
  );
}

/* ╔═══════════════════════════════════════════╗
   ║            PAGE: CONTACT                  ║
   ╚═══════════════════════════════════════════╝ */
function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", course: "", message: "" });
  const [done, setDone] = useState(false);

 function onChange(
  e: React.ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >
) {
  setForm((p: any) => ({
    ...p,
    [e.target.name]: e.target.value,
  }));
}

function onSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  setDone(true);
}

  return (
    <>
      <PageBanner title="Contact Us" sub="Get in touch for course counseling, internship queries, corporate training or any other information." crumb="Contact Us" />

      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="rounded-3xl p-8 md:p-10 shadow-xl border" style={{ borderColor: "rgba(13,27,62,0.08)" }}>
              <h2 className="text-2xl font-extrabold mb-1.5" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>Send Us a Message</h2>
              <p className="text-gray-500 text-sm mb-7" style={{ fontFamily: "Inter, sans-serif" }}>Our counselors will get back to you within 24 hours.</p>

              {done ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5" style={{ background: "rgba(16,185,129,0.1)" }}>
                    <CheckCircle size={40} style={{ color: "#10B981" }} />
                  </div>
                  <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>Message Sent!</h3>
                  <p className="text-gray-500 text-sm" style={{ fontFamily: "Inter, sans-serif" }}>We will get back to you within 24 hours.</p>
                  <button onClick={() => setDone(false)} className="mt-5 text-sm font-semibold" style={{ color: ORANGE, fontFamily: "Inter, sans-serif" }}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>Full Name *</label>
                      <input name="name" required value={form.name} onChange={onChange} placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all"
                        style={{ fontFamily: "Inter, sans-serif", borderColor: "rgba(13,27,62,0.14)" }}
                        onFocus={e => (e.target.style.borderColor = ORANGE)}
                        onBlur={e => (e.target.style.borderColor = "rgba(13,27,62,0.14)")} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>Phone Number *</label>
                      <input name="phone" required value={form.phone} onChange={onChange} placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all"
                        style={{ fontFamily: "Inter, sans-serif", borderColor: "rgba(13,27,62,0.14)" }}
                        onFocus={e => (e.target.style.borderColor = ORANGE)}
                        onBlur={e => (e.target.style.borderColor = "rgba(13,27,62,0.14)")} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>Email Address *</label>
                    <input name="email" type="email" required value={form.email} onChange={onChange} placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all"
                      style={{ fontFamily: "Inter, sans-serif", borderColor: "rgba(13,27,62,0.14)" }}
                      onFocus={e => (e.target.style.borderColor = ORANGE)}
                      onBlur={e => (e.target.style.borderColor = "rgba(13,27,62,0.14)")} />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>Course Interested In</label>
                    <select name="course" value={form.course} onChange={onChange}
                      className="w-full px-4 py-3 rounded-xl border text-sm outline-none bg-white transition-all"
                      style={{ fontFamily: "Inter, sans-serif", borderColor: "rgba(13,27,62,0.14)", color: form.course ? NAVY : "#94A3B8" }}
                      onFocus={e => (e.target.style.borderColor = ORANGE)}
                      onBlur={e => (e.target.style.borderColor = "rgba(13,27,62,0.14)")}>
                      <option value="">Select a course</option>
                      {COURSES.map(c => <option key={c.title} value={c.title}>{c.title}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: "Inter, sans-serif" }}>Your Message</label>
                    <textarea name="message" rows={4} value={form.message} onChange={onChange}
                      placeholder="Tell us about your goals or any questions you have..."
                      className="w-full px-4 py-3 rounded-xl border text-sm outline-none resize-none transition-all"
                      style={{ fontFamily: "Inter, sans-serif", borderColor: "rgba(13,27,62,0.14)" }}
                      onFocus={e => (e.target.style.borderColor = ORANGE)}
                      onBlur={e => (e.target.style.borderColor = "rgba(13,27,62,0.14)")} />
                  </div>

                  <button type="submit"
                    className="w-full py-4 rounded-xl text-white font-bold text-[15px] hover:brightness-110 transition-all active:scale-[0.99]"
                    style={{ background: ORANGE, fontFamily: "Inter, sans-serif", boxShadow: "0 4px 18px rgba(249,115,22,0.38)" }}>
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold mb-2" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>Get in Touch</h2>
                <p className="text-gray-500 text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
                  We are here to help you choose the right course and start your IT career journey.
                </p>
              </div>

              {[
                { I: MapPin, l: "Office Address", v: "123 Tech Park, IT Hub,\nPune, Maharashtra 411001, India" },
                { I: Phone, l: "Call Us", v: "+91 98765 43210" },
                { I: Mail, l: "Email Us", v: "info@vibrantinfosystem.com" },
                { I: Clock, l: "Working Hours", v: "Monday – Saturday: 9:00 AM – 7:00 PM" },
              ].map(({ I, l, v }) => (
                <div key={l} className="flex items-start gap-4 p-5 rounded-2xl border hover:shadow-md transition-shadow" style={{ borderColor: "rgba(13,27,62,0.08)" }}>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(249,115,22,0.1)" }}>
                    <I size={19} style={{ color: ORANGE }} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-400 mb-0.5" style={{ fontFamily: "Inter, sans-serif" }}>{l}</div>
                    <div className="text-sm font-medium whitespace-pre-line" style={{ fontFamily: "Inter, sans-serif", color: NAVY }}>{v}</div>
                  </div>
                </div>
              ))}

              {/* Social */}
              <div className="p-5 rounded-2xl border" style={{ borderColor: "rgba(13,27,62,0.08)" }}>
                <h4 className="font-bold text-sm mb-4" style={{ fontFamily: "Poppins, sans-serif", color: NAVY }}>Follow Us on Social Media</h4>
                <div className="flex gap-3">
                  {[
                    { I: Facebook, c: "#1877F2", n: "Facebook" },
                    { I: Instagram, c: "#E4405F", n: "Instagram" },
                    { I: Linkedin, c: "#0A66C2", n: "LinkedIn" },
                    { I: Youtube, c: "#FF0000", n: "YouTube" },
                    { I: Twitter, c: "#1DA1F2", n: "Twitter" },
                  ].map(({ I, c, n }) => (
                    <a key={n} href="#" title={n}
                      className="w-11 h-11 rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
                      style={{ background: `${c}14` }}>
                      <I size={18} style={{ color: c }} />
                    </a>
                  ))}
                </div>
              </div>

       {/* Google Map */}
<div className="rounded-2xl overflow-hidden shadow-lg">
  <iframe
    src="https://www.google.com/maps?q=Pune,Maharashtra&output=embed"
    width="100%"
    height="200"
    style={{ border: 0 }}
    loading="lazy"
    allowFullScreen
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ╔═══════════════════════════════════════════╗
   ║              APP ROOT                     ║
   ╚═══════════════════════════════════════════╝ */
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/about" element={<Layout><AboutPage /></Layout>} />
        <Route path="/courses" element={<Layout><CoursesPage /></Layout>} />
        <Route path="/internship-projects" element={<Layout><InternshipProjectsPage /></Layout>} />
        <Route path="/placements-training" element={<Layout><PlacementsTrainingPage /></Layout>} />
        <Route path="/blog" element={<Layout><BlogPage /></Layout>} />
        <Route
  path="/blog/:slug"
  element={
    <Layout>
      <BlogArticlePage />
    </Layout>
  }
/>
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
      <Route
  path="/blog/:slug"
  element={<Layout><BlogArticlePage /></Layout>}
/>
      </Routes>
    </HashRouter>
  );
}
