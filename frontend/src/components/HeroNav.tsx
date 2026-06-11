import { useEffect, useState } from "react";

/* =========================================================
   Survey Logo SVG
   ========================================================= */
function SurveyLogo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FF8C42" />
        </linearGradient>
        <linearGradient id="coreGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="44" stroke="url(#ringGrad)" strokeWidth="2.5" fill="none" />
      <circle cx="50" cy="50" r="34" stroke="#0EA5E9" strokeWidth="1" strokeDasharray="3 3" fill="none" opacity="0.5" />
      <circle cx="50" cy="50" r="8" fill="url(#coreGrad)" stroke="white" strokeWidth="1.5" />
      <path d="M50 10 L50 30 M50 70 L50 90 M10 50 L30 50 M70 50 L90 50" stroke="url(#ringGrad)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M32 32 L44 44 M56 56 L68 68 M68 32 L56 44 M44 56 L32 68" stroke="#0EA5E9" strokeWidth="2" opacity="0.9" />
      <polygon points="50,20 55,35 45,35" fill="#FBBF24" />
      <polygon points="50,80 55,65 45,65" fill="#FBBF24" opacity="0.7" />
    </svg>
  );
}

/* =========================================================
   Reveal on scroll hook
   ========================================================= */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* =========================================================
   NAVBAR
   ========================================================= */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#courses", label: "Courses" },
    { href: "#equipment", label: "Equipment" },
    { href: "#projects", label: "Projects" },
    { href: "#timeline", label: "Curriculum" },
    { href: "#testimonials", label: "Reviews" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-[#0A192F]/95 backdrop-blur-xl shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)]"
          : "bg-[#0A192F]/70 backdrop-blur-md"
      } border-b border-sky-500/20`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between h-16 lg:h-[72px]">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative">
            <SurveyLogo className="w-10 h-10 lg:w-12 lg:h-12 drop-shadow-[0_4px_10px_rgba(14,165,233,0.4)]" />
            <span className="absolute -inset-1 rounded-full bg-sky-500/20 blur-lg -z-10 group-hover:bg-amber-400/30 transition" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-extrabold text-white text-lg lg:text-xl tracking-tight">
              SURVEY<span className="text-amber-400">MASTER</span>
            </div>
            <div className="hidden lg:block text-[10px] uppercase tracking-[0.25em] text-sky-300/80">
              Civil Engineering • 3D Training
            </div>
          </div>
        </a>

        <ul className="hidden xl:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-slate-200 hover:text-amber-400 font-medium text-sm transition relative group"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-sky-400 rounded-full group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-bold px-5 py-2.5 rounded-full shadow-[0_10px_25px_-8px_rgba(245,158,11,0.6)] hover:scale-105 hover:shadow-[0_15px_35px_-8px_rgba(245,158,11,0.8)] transition"
          >
            <i className="fas fa-graduation-cap text-sm" /> Enroll
          </a>
          <button
            className="xl:hidden text-white text-2xl p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <i className={`fas ${open ? "fa-times" : "fa-bars"}`} />
          </button>
        </div>
      </div>

      {/* Mobile */}
      <div
        className={`xl:hidden overflow-hidden transition-[max-height] duration-500 ${
          open ? "max-h-[600px]" : "max-h-0"
        }`}
      >
        <ul className="px-6 pb-6 pt-2 bg-[#0A192F]/98 backdrop-blur-xl flex flex-col gap-1 border-t border-sky-500/20">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 rounded-xl text-slate-200 hover:bg-sky-500/10 hover:text-amber-400 font-medium"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block text-center mt-2 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-bold px-5 py-3 rounded-full"
            >
              <i className="fas fa-graduation-cap mr-2" /> Enroll Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

/* =========================================================
   HERO
   ========================================================= */
function Hero() {
  return (
    <section
      id="home"
      className="relative pt-32 lg:pt-40 pb-24 lg:pb-32 overflow-hidden bg-[radial-gradient(ellipse_at_top_left,#0B2545_0%,#071426_60%,#040D1A_100%)] noise-overlay"
    >
      {/* grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-40" />
      {/* radial glows */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-sky-500/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-amber-500/15 blur-[140px]" />
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-rose-500/10 blur-[100px]" />

      {/* Floating 3D survey instrument */}
      <div className="hidden lg:block absolute right-[6%] top-1/2 -translate-y-1/2 perspective-1500">
        <div className="relative float-slow">
          {/* Rotating outer ring */}
          <div className="absolute inset-0 spin-slow">
            <div className="w-[420px] h-[420px] rounded-full border border-sky-400/30" />
          </div>
          <div className="absolute inset-0 spin-reverse">
            <div className="w-[420px] h-[420px] rounded-full border border-dashed border-amber-400/30" style={{ transform: "rotate(25deg)" }} />
          </div>
          {/* Total station illustration */}
          <div className="relative w-[420px] h-[420px] flex items-center justify-center">
            <div className="relative" style={{ transform: "rotateX(10deg) rotateY(-15deg)" }}>
              {/* Tripod */}
              <div className="relative mx-auto" style={{ width: "220px", height: "300px" }}>
                {/* legs */}
                <div className="absolute left-1/2 top-16 w-2 h-52 bg-gradient-to-b from-amber-300 to-amber-700 rounded-full -translate-x-1/2 rotate-[8deg] origin-top shadow-xl" />
                <div className="absolute left-1/2 top-16 w-2 h-52 bg-gradient-to-b from-amber-300 to-amber-700 rounded-full -translate-x-1/2 -rotate-[8deg] origin-top shadow-xl" />
                <div className="absolute left-1/2 top-16 w-2 h-52 bg-gradient-to-b from-amber-300 to-amber-700 rounded-full -translate-x-1/2 shadow-xl" />
                {/* top plate */}
                <div className="absolute left-1/2 top-10 -translate-x-1/2 w-40 h-6 bg-gradient-to-b from-slate-300 to-slate-500 rounded-lg shadow-2xl" />
                {/* main body */}
                <div className="absolute left-1/2 top-[-10px] -translate-x-1/2 w-36 h-28 bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600 rounded-2xl shadow-[0_20px_50px_rgba(245,158,11,0.5)] border-2 border-amber-300/50">
                  {/* telescope */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-44 h-10 bg-gradient-to-r from-slate-700 via-slate-500 to-slate-700 rounded-full shadow-lg">
                    <div className="absolute left-1 top-1 bottom-1 w-8 bg-gradient-to-r from-sky-300 to-sky-500 rounded-full shadow-inner" />
                    <div className="absolute right-1 top-1 bottom-1 w-6 bg-slate-900 rounded-full" />
                  </div>
                  {/* display */}
                  <div className="absolute bottom-2 left-2 right-2 h-6 bg-slate-900 rounded-md flex items-center justify-center text-[8px] font-mono text-emerald-400">
                    ▸ 125.473m • 18.42°
                  </div>
                </div>
                {/* glowing plumb */}
                <div className="absolute left-1/2 top-44 -translate-x-1/2 w-2 h-24 bg-gradient-to-b from-sky-400/60 to-transparent" />
                <div className="absolute left-1/2 top-[260px] -translate-x-1/2 w-4 h-4 rounded-full bg-sky-400 shadow-[0_0_20px_#0EA5E9] blink" />
              </div>
            </div>
          </div>
          {/* Floating chips */}
          <div className="absolute -top-6 -left-6 glass px-4 py-2 rounded-2xl text-xs font-semibold text-slate-800 shadow-xl float-med">
            <i className="fas fa-laser text-sky-500 mr-1" /> EDM • 1mm accuracy
          </div>
          <div className="absolute -bottom-4 right-0 glass px-4 py-2 rounded-2xl text-xs font-semibold text-slate-800 shadow-xl float-fast">
            <i className="fas fa-satellite-dish text-amber-500 mr-1" /> RTK GNSS
          </div>
          <div className="absolute top-20 -right-10 glass px-4 py-2 rounded-2xl text-xs font-semibold text-slate-800 shadow-xl float-slow">
            <i className="fas fa-cubes text-rose-500 mr-1" /> 3D Point Cloud
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-200 text-sm font-medium backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
            </span>
            New Batch Starting • 3D Reality Capture Lab
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-7xl leading-[1.05] mt-5 text-shadow-lg">
            <span className="animated-gradient-text">Civil Engineering</span>
            <br />
            <span className="text-white">Survey Masterclass</span>
          </h1>

          <p className="mt-6 text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Next-generation surveying mastery — <span className="text-amber-300 font-semibold">Total Station • LiDAR • GPS/GNSS • GIS • AutoCAD Civil 3D</span>. Industry-designed curriculum with 150+ hours of live field training.
          </p>

          {/* Stat chips */}
          <div className="mt-8 grid grid-cols-3 gap-3 max-w-xl mx-auto lg:mx-0">
            {[
              { n: "150+", l: "Hrs Field Practice", i: "fa-hard-hat" },
              { n: "25+", l: "Expert Instructors", i: "fa-user-graduate" },
              { n: "98%", l: "Placement Record", i: "fa-briefcase" },
            ].map((s) => (
              <div key={s.l} className="glass-dark rounded-2xl px-3 py-4 text-center">
                <i className={`fas ${s.i} text-amber-400 text-lg`} />
                <div className="font-display font-extrabold text-2xl text-white mt-1">{s.n}</div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400">{s.l}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 text-slate-900 font-extrabold px-8 py-4 rounded-full shadow-[0_20px_40px_-10px_rgba(245,158,11,0.6)] hover:scale-105 hover:-translate-y-1 transition-all duration-300"
            >
              <i className="fas fa-graduation-cap" /> Enroll Now — Limited Seats
              <i className="fas fa-arrow-right group-hover:translate-x-1 transition" />
            </a>
            <a
              href="#courses"
              className="inline-flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold px-7 py-4 rounded-full backdrop-blur-sm transition"
            >
              <i className="fas fa-play-circle text-amber-400" /> View Course Brochure
            </a>
          </div>

          {/* Trusted by */}
          <div className="mt-10 text-slate-400 text-sm">
            <div className="uppercase tracking-[0.25em] text-xs text-slate-500 mb-3">Trusted by trainees from</div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-300 font-semibold">
              <span>L&T</span><span className="text-slate-600">•</span>
              <span>GMR</span><span className="text-slate-600">•</span>
              <span>DMRC</span><span className="text-slate-600">•</span>
              <span>NHAI</span><span className="text-slate-600">•</span>
              <span>CPWD</span><span className="text-slate-600">•</span>
              <span>ISRO</span>
            </div>
          </div>
        </div>

        {/* Right side — smaller card for mobile */}
        <div className="lg:col-span-5 lg:hidden">
          <div className="relative mx-auto w-72 h-72">
            <div className="absolute inset-0 spin-slow rounded-full border border-sky-400/30" />
            <div className="absolute inset-6 spin-reverse rounded-full border border-dashed border-amber-400/30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <SurveyLogo className="w-40 h-40 drop-shadow-[0_10px_30px_rgba(14,165,233,0.5)]" />
            </div>
          </div>
        </div>
      </div>

      {/* Marquee equipment */}
      <div className="relative mt-20 border-y border-white/10 bg-black/20 backdrop-blur-sm overflow-hidden">
        <div className="flex gap-16 py-5 marquee-track whitespace-nowrap">
          {[...Array(2)].flatMap((_, k) =>
            ["Trimble Total Station", "Leica TS60", "Sokkia GRX2", "GPS RTK Receiver", "Digital Level", "3D Laser Scanner", "UAV Drone Mapping", "AutoCAD Civil 3D", "QGIS • ArcGIS", "STAAD • Revit", "Point Cloud BIM"].map((t, i) => (
              <span key={`${k}-${i}`} className="inline-flex items-center gap-3 text-slate-300 font-semibold text-sm">
                <i className="fas fa-circle text-[6px] text-amber-400" />
                {t}
              </span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default Navbar;
export { Hero, SurveyLogo, useReveal };
