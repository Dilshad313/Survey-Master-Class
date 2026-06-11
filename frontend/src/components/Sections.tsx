import { useEffect, useState } from "react";
import { SurveyLogo } from "./HeroNav";

/* =========================================================
   SECTION TITLE
   ========================================================= */
export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-14 reveal">
      <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] uppercase ${dark ? "bg-amber-400/10 text-amber-300 border border-amber-400/30" : "bg-sky-50 text-sky-700 border border-sky-200"}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> {eyebrow}
      </div>
      <h2 className={`font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl mt-4 leading-tight ${dark ? "text-white" : "text-slate-900"}`}>
        {title.split("•").map((part, i, arr) => (
          <span key={i}>
            {i % 2 === 1 ? (
              <span className="bg-gradient-to-r from-sky-500 via-cyan-400 to-amber-400 bg-clip-text text-transparent"> {part.trim()} </span>
            ) : (
              part
            )}
            {i < arr.length - 1 && ""}
          </span>
        ))}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-base lg:text-lg ${dark ? "text-slate-300" : "text-slate-600"}`}>{subtitle}</p>
      )}
    </div>
  );
}

/* =========================================================
   ABOUT
   ========================================================= */
export function About() {
  const features = [
    { icon: "fa-clock", title: "3 Months Intensive", text: "Theory + Practical — 7 days/week immersive training" },
    { icon: "fa-tools", title: "Modern Equipment", text: "Leica, Trimble, Sokkia, GPS RTK, UAV mapping drones" },
    { icon: "fa-briefcase", title: "100% Job Oriented", text: "Industry projects, interview prep & placement assistance" },
    { icon: "fa-laptop-code", title: "Software Suite", text: "AutoCAD Civil 3D, QGIS, ArcGIS, STAAD.Pro, Revit basics" },
  ];
  return (
    <section id="about" className="relative py-24 bg-gradient-to-b from-white to-sky-50 overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-40" />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <SectionTitle
          eyebrow="About the Masterclass"
          title="Precision • Technology • Expertise"
          subtitle="Hands-on training designed by industry veterans — shaping the next generation of geospatial and survey engineers."
        />

        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          {/* Left big 3D card */}
          <div className="perspective-1500 reveal">
            <div className="relative h-full rounded-[36px] p-8 lg:p-10 bg-gradient-to-br from-[#0A192F] via-[#0F2744] to-[#0B3B5C] text-white shadow-[0_30px_60px_-20px_rgba(10,25,47,0.5)] overflow-hidden group" style={{ transform: "rotateY(-3deg) rotateX(3deg)", transition: "transform 0.6s" }}>
              <div className="absolute inset-0 grid-pattern opacity-20" />
              <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-amber-400/20 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-sky-400/20 blur-3xl" />

              <div className="relative">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200 text-xs font-bold tracking-wider uppercase">
                  <i className="fas fa-award text-amber-400" /> ISO Certified Training
                </div>
                <h3 className="font-display font-extrabold text-3xl lg:text-4xl mt-5 leading-tight">
                  Immersive <span className="text-amber-400">3D Survey Lab</span>
                </h3>
                <p className="mt-4 text-slate-300 leading-relaxed">
                  Gain real-world experience with Trimble Total Stations, GNSS receivers, digital levels, and industry-grade drone surveying. Our 3D simulation environment accelerates your practical skills.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4">
                  {[
                    { n: "150+", l: "Hrs Field" },
                    { n: "2500+", l: "Alumni" },
                    { n: "4.9/5", l: "Rating" },
                  ].map((s) => (
                    <div key={s.l} className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center backdrop-blur-sm">
                      <div className="font-display font-extrabold text-2xl lg:text-3xl text-amber-400">{s.n}</div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-400 mt-1">{s.l}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3 text-sm">
                  <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10"><i className="fas fa-check-circle text-emerald-400 mr-1.5" /> Placement Assistance</span>
                  <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10"><i className="fas fa-certificate text-sky-400 mr-1.5" /> Govt. Approved Certificate</span>
                  <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10"><i className="fas fa-file-contract text-amber-400 mr-1.5" /> Written Course Material</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right feature grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`reveal group relative bg-white rounded-3xl p-6 border border-slate-200 shadow-[0_15px_35px_-15px_rgba(15,23,42,0.15)] hover:shadow-[0_25px_50px_-15px_rgba(14,165,233,0.35)] hover:-translate-y-2 hover:border-sky-300 transition-all duration-500 ${i % 2 === 0 ? "sm:translate-y-6" : ""}`}
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-100 to-cyan-50 flex items-center justify-center text-sky-600 text-2xl shadow-inner group-hover:scale-110 group-hover:rotate-6 transition">
                  <i className={`fas ${f.icon}`} />
                </div>
                <h4 className="font-display font-bold text-xl mt-4 text-slate-900">{f.title}</h4>
                <p className="mt-2 text-slate-600 text-sm leading-relaxed">{f.text}</p>
                <div className="mt-4 text-sky-600 text-sm font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                  Learn more <i className="fas fa-arrow-right text-xs" />
                </div>
              </div>
            ))}

            {/* CTA mini */}
            <div className="reveal sm:col-span-2 rounded-3xl p-6 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 text-slate-900 shadow-[0_20px_40px_-10px_rgba(245,158,11,0.5)] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="font-display font-extrabold text-xl">Free Demo Class — Every Saturday</div>
                <div className="text-sm font-medium opacity-80 mt-1">Experience our 3D survey lab before you enroll. No obligations.</div>
              </div>
              <a href="#contact" className="inline-flex items-center gap-2 bg-slate-900 text-white font-bold px-6 py-3 rounded-full hover:scale-105 transition">
                <i className="fas fa-calendar-check" /> Book Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   COURSES (SERVICES)
   ========================================================= */
export function Courses() {
  const courses = [
    { icon: "fa-drafting-compass", title: "Land & Boundary Survey", tag: "Core Module", duration: "4 Weeks", desc: "Topographic surveys, cadastral mapping, legal boundary demarcation with high-precision GNSS and total station traversing.", points: ["Traverse & triangulation", "Cadastral map preparation", "Area / volume computation", "Error adjustments"] },
    { icon: "fa-city", title: "Construction Layout", tag: "Industry Focus", duration: "4 Weeks", desc: "Building footprint, column positioning, grid-line marking, elevation control for high-rise, roads and infrastructure projects.", points: ["Grid line marking", "Column / footing layout", "Grade & slope staking", "As-built survey"] },
    { icon: "fa-satellite-dish", title: "GPS / GNSS Survey", tag: "Advanced", duration: "3 Weeks", desc: "RTK, PPK, static surveys, geodetic control networks, coordinate systems (WGS84/UTM) and data post-processing.", points: ["RTK / PPK workflow", "Base + Rover setup", "Static GNSS processing", "Datum transformation"] },
    { icon: "fa-microchip", title: "Total Station Expert", tag: "Flagship", duration: "5 Weeks", desc: "Detailed angle/distance measurement, traversing, resection, setting-out, data transfer to CAD and field-to-finish workflow.", points: ["Leica / Trimble / Sokkia", "Traversing & resection", "COGO calculations", "Data transfer to CAD"] },
    { icon: "fa-ruler-vertical", title: "Auto Level & Theodolite", tag: "Foundation", duration: "2 Weeks", desc: "Differential / profile leveling, contouring, fly leveling, angular measurements with vernier and electronic theodolites.", points: ["Differential leveling", "Profile & cross-section", "Contour plotting", "Theodolite angles"] },
    { icon: "fa-cubes", title: "3D Scanning & BIM", tag: "Future Tech", duration: "4 Weeks", desc: "LiDAR point cloud processing, drone photogrammetry, digital terrain modeling, mesh generation and BIM integration.", points: ["LiDAR / TLS workflow", "Drone photogrammetry", "Point cloud to BIM", "DTM / DSM creation"] },
    { icon: "fa-map-location-dot", title: "GIS & Remote Sensing", tag: "Digital", duration: "3 Weeks", desc: "Spatial data management, vector/raster analysis, satellite imagery interpretation and LIS (Land Information System) design.", points: ["QGIS / ArcGIS hands-on", "Spatial analysis", "Satellite imagery", "LIS development"] },
    { icon: "fa-laptop-code", title: "AutoCAD Civil 3D", tag: "Software", duration: "4 Weeks", desc: "Production drafting, surfaces, alignments, profiles, sections, quantity takeoff, sheet creation and plotting standards.", points: ["Civil 3D surfaces", "Alignment & profile", "Corridor modeling", "Quantity reports"] },
    { icon: "fa-helmet-safety", title: "Industrial Safety & QC", tag: "Add-on", duration: "1 Week", desc: "Site safety protocols, quality control, report writing, ISO documentation and soft skills for construction industry.", points: ["PPE & site safety", "QC / QA procedures", "Technical report writing", "Communication skills"] },
  ];

  return (
    <section id="courses" className="relative py-24 bg-gradient-to-b from-sky-50 via-white to-amber-50/50 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <SectionTitle
          eyebrow="Course Curriculum"
          title="Master Modern Survey Technology"
          subtitle="From conventional methods to futuristic 3D laser scanning — every module is taught on industry-grade equipment."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((c, i) => (
            <div
              key={c.title}
              className="reveal group relative bg-white rounded-3xl p-7 border border-slate-200 shadow-[0_15px_35px_-15px_rgba(15,23,42,0.15)] hover:shadow-[0_30px_60px_-20px_rgba(14,165,233,0.35)] hover:-translate-y-3 hover:border-sky-300 transition-all duration-500 card-hover-glow"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white text-3xl flex items-center justify-center shadow-[0_10px_25px_-5px_rgba(14,165,233,0.5)] group-hover:rotate-6 group-hover:scale-110 transition">
                  <i className={`fas ${c.icon}`} />
                </div>
                <div className="text-right">
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-[11px] font-bold uppercase tracking-wider border border-amber-200">{c.tag}</span>
                  <div className="mt-2 text-xs font-semibold text-slate-500"><i className="far fa-clock mr-1 text-sky-500" />{c.duration}</div>
                </div>
              </div>
              <h3 className="font-display font-bold text-xl mt-5 text-slate-900 group-hover:text-sky-700 transition">{c.title}</h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">{c.desc}</p>
              <ul className="mt-4 space-y-1.5">
                {c.points.map((p) => (
                  <li key={p} className="text-sm text-slate-700 flex items-start gap-2">
                    <i className="fas fa-check-circle text-emerald-500 mt-1 text-xs flex-shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                <div className="text-sm font-bold text-slate-900">Certified Module ✓</div>
                <a href="#contact" className="text-sky-600 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Enroll <i className="fas fa-arrow-right text-xs" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   EQUIPMENT SHOWCASE (3D 4K-style)
   ========================================================= */
export function Equipment() {
  const items = [
    { name: "Trimble Total Station", model: "S5 / S9", range: "5,000m", accuracy: "1mm + 1ppm", icon: "fa-crosshairs", color: "from-amber-400 to-orange-500" },
    { name: "Leica Laser Scanner", model: "ScanStation P50", range: "1 km", accuracy: "3mm @ 50m", icon: "fa-cube", color: "from-sky-500 to-cyan-400" },
    { name: "GNSS RTK Receiver", model: "Trimble R12i", range: "Global", accuracy: "8mm horizontal", icon: "fa-satellite-dish", color: "from-emerald-500 to-teal-400" },
    { name: "Digital Auto Level", model: "Sokkia SDL50", range: "100m", accuracy: "0.7mm/km", icon: "fa-ruler-combined", color: "from-rose-500 to-pink-400" },
    { name: "UAV Mapping Drone", model: "DJI Phantom 4 RTK", range: "30 min flight", accuracy: "1cm GCP", icon: "fa-helicopter", color: "from-violet-500 to-indigo-400" },
    { name: "GIS Workstation", model: "Civil 3D + ArcGIS", range: "Enterprise", accuracy: "Sub-meter", icon: "fa-map", color: "from-fuchsia-500 to-purple-400" },
  ];
  return (
    <section id="equipment" className="relative py-24 bg-[#0A192F] text-white overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-sky-500/20 blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/15 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <SectionTitle
          dark
          eyebrow="State-of-the-Art Lab"
          title="Our 4K Survey Equipment"
          subtitle="Every trainee works individually on premium instruments — no sharing, no waiting."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <div
              key={it.name}
              className="reveal group relative rounded-3xl p-8 bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm hover:border-sky-400/40 hover:bg-white/[0.07] transition-all duration-500 overflow-hidden"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {/* 3D equipment visual */}
              <div className="relative h-44 mb-6 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/80 border border-white/5 overflow-hidden flex items-center justify-center perspective-1000">
                <div className="absolute inset-0 dot-pattern opacity-30" />
                <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gradient-to-br ${it.color} opacity-30 blur-2xl`} />
                <div className={`relative w-24 h-24 rounded-3xl bg-gradient-to-br ${it.color} flex items-center justify-center text-white text-4xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] group-hover:rotate-y-12 group-hover:rotate-x-[-12deg] group-hover:scale-110 transition-transform duration-700`} style={{ transformStyle: "preserve-3d" }}>
                  <i className={`fas ${it.icon}`} />
                </div>
                {/* corner specs */}
                <div className="absolute top-3 left-3 text-[10px] font-mono text-emerald-400/80 bg-black/30 px-2 py-1 rounded-md border border-emerald-400/20">
                  ▸ LIVE
                </div>
                <div className="absolute bottom-3 right-3 text-[10px] font-mono text-sky-300/80 bg-black/30 px-2 py-1 rounded-md border border-sky-400/20">
                  4K • LAB
                </div>
              </div>

              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display font-bold text-xl text-white">{it.name}</h3>
                  <div className="text-sm text-sky-300 mt-0.5 font-semibold">{it.model}</div>
                </div>
                <span className="text-xs font-bold text-amber-400 bg-amber-400/10 border border-amber-400/30 px-2.5 py-1 rounded-full">PRO</span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Range</div>
                  <div className="font-bold text-white mt-1">{it.range}</div>
                </div>
                <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Accuracy</div>
                  <div className="font-bold text-emerald-400 mt-1">{it.accuracy}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Big comparison strip */}
        <div className="reveal mt-16 rounded-[36px] p-8 lg:p-12 bg-gradient-to-r from-amber-400/10 via-sky-500/10 to-rose-400/10 border border-white/10 backdrop-blur-sm">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { n: "₹ 2 Cr+", l: "Investment in Equipment" },
              { n: "6,000 sq.ft", l: "Dedicated Survey Ground" },
              { n: "24/7", l: "Lab Access & E-Library" },
              { n: "1:4", l: "Instructor to Student Ratio" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display font-extrabold text-3xl lg:text-4xl bg-gradient-to-r from-amber-300 to-sky-300 bg-clip-text text-transparent">{s.n}</div>
                <div className="mt-2 text-sm text-slate-300 font-medium">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   PROJECTS
   ========================================================= */
export function Projects() {
  const projects = [
    { title: "Smart City Corridor", location: "12km Arterial Road", type: "Topographic", icon: "fa-draw-polygon", color: "from-sky-500 to-cyan-400", stats: "12km • 400+ benchmarks" },
    { title: "Highrise Foundation Layout", location: "Kochi Twin Towers", type: "Construction", icon: "fa-building", color: "from-amber-500 to-orange-400", stats: "48+ columns • ±2mm" },
    { title: "River Bridge Alignment", location: "Periyar River Crossing", type: "Hydrographic", icon: "fa-water", color: "from-blue-500 to-indigo-400", stats: "320m span • X-section" },
    { title: "Landslide Monitoring", location: "Munnar Hill Station", type: "Deformation", icon: "fa-mountain", color: "from-emerald-500 to-teal-400", stats: "Real-time GNSS" },
    { title: "Metro Tunnel Survey", location: "Kochi Metro Phase-II", type: "Underground", icon: "fa-train-subway", color: "from-violet-500 to-fuchsia-400", stats: "7km alignment" },
    { title: "GIS Cadastral Mapping", location: "Municipal Corporation", type: "GIS / LIS", icon: "fa-globe-asia", color: "from-rose-500 to-pink-400", stats: "18,000+ parcels" },
    { title: "Airport Runway Resurfacing", location: "Trivandrum Intl.", type: "Grade Control", icon: "fa-plane-departure", color: "from-cyan-500 to-sky-400", stats: "3.4km • ±3mm" },
    { title: "Solar Plant Layout", location: "Pavagada Solar Park", type: "Utility Survey", icon: "fa-solar-panel", color: "from-yellow-500 to-amber-400", stats: "2,000 acres" },
  ];
  return (
    <section id="projects" className="relative py-24 bg-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <SectionTitle
          eyebrow="Live Field Projects"
          title="Real Infrastructure • Executed by Trainees"
          subtitle="Our students execute industry-grade live projects as part of their curriculum — under senior surveyor mentorship."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="reveal group relative rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-[0_15px_35px_-15px_rgba(15,23,42,0.15)] hover:shadow-[0_30px_60px_-20px_rgba(14,165,233,0.35)] hover:-translate-y-3 transition-all duration-500"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {/* Image area */}
              <div className={`relative h-48 bg-gradient-to-br ${p.color} overflow-hidden`}>
                <div className="absolute inset-0 grid-pattern opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-slate-900 text-[11px] font-bold uppercase tracking-wider">
                  {p.type}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <i className={`fas ${p.icon} text-white text-6xl drop-shadow-[0_8px_20px_rgba(0,0,0,0.4)] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-700`} />
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-semibold">
                  <span><i className="fas fa-location-dot mr-1" />{p.location}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-sky-700 transition">{p.title}</h3>
                <div className="mt-2 text-sm text-slate-500 flex items-center gap-2">
                  <i className="fas fa-chart-column text-amber-500" />
                  <span>{p.stats}</span>
                </div>
                <div className="mt-4 flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">✓ Student-led</span>
                  <a href="#contact" className="text-sky-600 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">Case study <i className="fas fa-arrow-right text-xs" /></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   CURRICULUM TIMELINE
   ========================================================= */
export function Timeline() {
  const weeks = [
    { w: "Week 1-2", title: "Foundation & Basics", items: ["Surveying fundamentals & units", "Chain survey & field book", "Compass & plane table", "Auto level practice"] },
    { w: "Week 3-5", title: "Total Station Mastery", items: ["Leica / Trimble / Sokkia", "Angle, distance, coordinates", "Traverse & resection", "Field-to-finish workflow"] },
    { w: "Week 6-8", title: "GPS / GNSS & GIS", items: ["RTK base + rover setup", "Static & PPK processing", "QGIS / ArcGIS hands-on", "Cadastral mapping projects"] },
    { w: "Week 9-10", title: "3D Scanning & BIM", items: ["LiDAR / TLS scanning", "Drone photogrammetry", "Point cloud processing", "DTM / DSM / Contours"] },
    { w: "Week 11-12", title: "Software & Placement", items: ["AutoCAD Civil 3D", "Quantity takeoff & reports", "Interview & soft skills", "Live project submission"] },
  ];
  return (
    <section id="timeline" className="relative py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <SectionTitle
          eyebrow="Curriculum Roadmap"
          title="12-Week Intensive Journey"
          subtitle="A carefully designed weekly progression — from fundamentals to industry-ready expertise."
        />

        <div className="relative">
          {/* center line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-400 via-amber-400 to-rose-400 -translate-x-1/2" />
          <div className="space-y-10">
            {weeks.map((wk, i) => (
              <div key={wk.w} className={`reveal relative md:grid md:grid-cols-2 md:gap-12 items-center ${i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"}`}>
                {/* dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-4 border-sky-500 items-center justify-center font-display font-extrabold text-sky-600 shadow-lg z-10">
                  {i + 1}
                </div>
                {/* content */}
                <div className={`${i % 2 === 0 ? "md:text-right" : "md:text-left md:pl-4"}`}>
                  <div className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">{wk.w}</div>
                  <h3 className="font-display font-extrabold text-2xl text-slate-900 mt-3">{wk.title}</h3>
                  <div className="mt-4 p-6 bg-white rounded-3xl border border-slate-200 shadow-[0_15px_35px_-15px_rgba(15,23,42,0.15)]">
                    <ul className="space-y-2 text-slate-700">
                      {wk.items.map((it) => (
                        <li key={it} className="flex items-start gap-2 text-sm">
                          <i className="fas fa-circle-check text-sky-500 mt-1 text-sm flex-shrink-0" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   TESTIMONIALS
   ========================================================= */
export function Testimonials() {
  const items = [
    { name: "Arjun Menon", role: "Site Engineer, L&T", rating: 5, text: "The 3-month total station training gave me confidence to handle live construction sites from day one. The equipment lab is world-class." },
    { name: "Sneha Krishnan", role: "GIS Analyst, ISRO", rating: 5, text: "From QGIS basics to ArcGIS enterprise — every module was practical. I cleared my first job interview on the first attempt." },
    { name: "Rahul Sharma", role: "Survey Manager, GMR", rating: 5, text: "The drone mapping and LiDAR module was futuristic. Our instructors had real industry experience, not just theory." },
    { name: "Nikhil Thomas", role: "Civil Engineer, DMRC", rating: 5, text: "Placement assistance was outstanding. Got placed in metro tunneling project — salary package 3x higher than my peers." },
    { name: "Anjali Nair", role: "CAD Engineer, CPWD", rating: 5, text: "AutoCAD Civil 3D training was production-grade. I now create corridor models and quantity reports independently." },
    { name: "Vikram Rao", role: "GNSS Specialist", rating: 5, text: "RTK and static GNSS sessions were deep. The hands-on on the survey ground made all the difference." },
  ];
  return (
    <section id="testimonials" className="relative py-24 bg-gradient-to-b from-white to-sky-50 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <SectionTitle
          eyebrow="Student Voices"
          title="2,500+ Success Stories"
          subtitle="Real experiences from engineers who transformed their careers with our masterclass."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <div
              key={t.name}
              className="reveal group relative bg-white rounded-3xl p-7 border border-slate-200 shadow-[0_15px_35px_-15px_rgba(15,23,42,0.15)] hover:shadow-[0_30px_60px_-20px_rgba(14,165,233,0.35)] hover:-translate-y-2 transition-all duration-500"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <i className="fas fa-quote-left text-4xl text-sky-200 absolute top-5 right-6 opacity-60" />
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <i key={j} className="fas fa-star" />
                ))}
              </div>
              <p className="mt-4 text-slate-700 leading-relaxed text-sm">"{t.text}"</p>
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-cyan-400 text-white font-bold flex items-center justify-center text-lg shadow-lg">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="font-bold text-slate-900">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   PRICING / FEES
   ========================================================= */
export function Pricing() {
  const plans = [
    {
      name: "Foundation",
      price: "₹ 28,999",
      period: "per module",
      tag: "Entry Level",
      features: ["Any 1 core module", "Classroom training", "Equipment access (shared)", "Course certificate", "E-library access"],
      cta: "Start Foundation",
      highlight: false,
    },
    {
      name: "Masterclass Pro",
      price: "₹ 79,999",
      period: "full course",
      tag: "Most Popular",
      features: ["All 9 modules (12 weeks)", "150+ hrs field practice", "Individual equipment", "Live industry project", "Placement assistance", "Interview & soft-skills", "Lifetime alumni access"],
      cta: "Enroll in Pro",
      highlight: true,
    },
    {
      name: "Corporate",
      price: "Custom",
      period: "team training",
      tag: "For Companies",
      features: ["On-site / in-campus training", "Custom curriculum design", "Team certification", "Project-based assessment", "Dedicated mentor", "Post-training support"],
      cta: "Talk to Sales",
      highlight: false,
    },
  ];
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <SectionTitle
          eyebrow="Course Fees"
          title="Simple, Transparent Pricing"
          subtitle="Flexible installment plans and scholarship options available for deserving candidates."
        />
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((p, i) => (
            <div
              key={p.name}
              className={`reveal relative rounded-[32px] p-8 border transition-all duration-500 ${
                p.highlight
                  ? "bg-gradient-to-br from-[#0A192F] via-[#0F2744] to-[#0B3B5C] text-white border-sky-400/30 shadow-[0_30px_60px_-20px_rgba(14,165,233,0.5)] lg:-translate-y-4"
                  : "bg-white text-slate-900 border-slate-200 shadow-[0_15px_35px_-15px_rgba(15,23,42,0.15)] hover:shadow-[0_30px_60px_-20px_rgba(14,165,233,0.25)] hover:-translate-y-2"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {p.highlight && (
                <>
                  <div className="absolute inset-0 rounded-[32px] shimmer-border pointer-events-none" />
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 text-xs font-extrabold uppercase tracking-wider shadow-lg">
                    ★ Best Value
                  </div>
                </>
              )}
              <div className="relative">
                <div className={`text-xs font-bold uppercase tracking-[0.2em] ${p.highlight ? "text-amber-300" : "text-sky-600"}`}>{p.tag}</div>
                <h3 className="font-display font-extrabold text-2xl mt-2">{p.name}</h3>
                <div className="mt-6 flex items-end gap-2">
                  <div className="font-display font-extrabold text-5xl">{p.price}</div>
                  <div className={`pb-2 text-sm ${p.highlight ? "text-slate-400" : "text-slate-500"}`}>/ {p.period}</div>
                </div>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-start gap-3 text-sm ${p.highlight ? "text-slate-200" : "text-slate-700"}`}>
                      <i className={`fas fa-circle-check mt-0.5 ${p.highlight ? "text-amber-400" : "text-emerald-500"}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-8 block text-center font-bold px-6 py-4 rounded-full transition-all hover:scale-[1.02] ${
                    p.highlight
                      ? "bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 shadow-[0_15px_35px_-10px_rgba(245,158,11,0.6)]"
                      : "bg-slate-900 text-white hover:bg-sky-600"
                  }`}
                >
                  {p.cta} <i className="fas fa-arrow-right ml-2 text-xs" />
                </a>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-8 text-sm text-slate-500">
          <i className="fas fa-shield-halved text-emerald-500 mr-1.5" /> 100% refund if not satisfied in first week • GST included • Easy EMI available
        </p>
      </div>
    </section>
  );
}

/* =========================================================
   FAQ
   ========================================================= */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const qs = [
    { q: "Who can join this survey masterclass?", a: "Civil engineering students, diploma holders, fresh graduates, and working professionals looking to upskill in modern surveying and geospatial technology." },
    { q: "Is there any prerequisite knowledge required?", a: "Basic understanding of civil engineering is helpful but not mandatory. We start from absolute fundamentals and progress to advanced level." },
    { q: "Do you provide placement assistance?", a: "Yes. Our Masterclass Pro plan includes dedicated placement assistance, interview preparation, resume building and connections with 75+ hiring companies." },
    { q: "Will I get hands-on time with the equipment?", a: "Absolutely. Every Pro student gets individual access to total stations, GNSS receivers, drones and 3D scanners — 150+ hours of field practice." },
    { q: "Is the certificate recognized by the industry?", a: "Yes. Our ISO 9001:2015 certified training center issues certificates accepted by major construction, infrastructure and geospatial companies across India." },
    { q: "Can I pay in installments?", a: "Yes, we offer 0-interest EMI options across 3-6 months. Scholarship up to 30% available for meritorious and financially deserving candidates." },
  ];
  return (
    <section className="relative py-24 bg-gradient-to-b from-sky-50 to-white overflow-hidden">
      <div className="relative max-w-4xl mx-auto px-5 lg:px-8">
        <SectionTitle
          eyebrow="Frequently Asked"
          title="Questions • Answered"
          subtitle="Still unsure? Our career advisors are just one call away."
        />
        <div className="space-y-3">
          {qs.map((item, i) => (
            <div key={i} className="reveal bg-white rounded-2xl border border-slate-200 shadow-[0_10px_25px_-12px_rgba(15,23,42,0.1)] overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 lg:p-6 text-left hover:bg-slate-50 transition"
              >
                <span className="font-display font-bold text-base lg:text-lg text-slate-900 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-cyan-400 text-white text-sm flex items-center justify-center flex-shrink-0">{i + 1}</span>
                  {item.q}
                </span>
                <i className={`fas fa-chevron-down text-sky-500 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              <div className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 pl-[5.25rem] text-slate-600 leading-relaxed">{item.a}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   CONTACT
   ========================================================= */
export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", course: "Total Station Masterclass", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", phone: "", email: "", course: "Total Station Masterclass", message: "" });
    }, 4500);
  };

  const info = [
    { icon: "fa-phone-alt", title: "Call / WhatsApp", lines: ["+91 8138040466", "+91 8129645054"], color: "from-emerald-500 to-teal-400" },
    { icon: "fa-envelope", title: "Email Us", lines: ["admissions@surveymasterclass.com", "info@surveylab.in"], color: "from-sky-500 to-cyan-400" },
    { icon: "fa-map-marker-alt", title: "Survey Training Hub", lines: ["Mannarkkad", "Kerala - 679513 • State-of-Art Ground"], color: "from-rose-500 to-pink-400" },
    { icon: "fa-clock", title: "Flexible Batches", lines: ["Weekdays & Weekend", "8:00 AM – 8:00 PM"], color: "from-amber-500 to-orange-400" },
  ];

  return (
    <section id="contact" className="relative py-24 bg-gradient-to-b from-white to-sky-50 overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-amber-400/10 blur-[120px]" />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <SectionTitle
          eyebrow="Get in Touch"
          title="Start Your Journey Today"
          subtitle="Reach us for course brochure, free demo class, career counselling or personalized training queries."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info */}
          <div className="lg:col-span-2 space-y-4">
            {info.map((it) => (
              <div key={it.title} className="reveal group flex items-start gap-4 p-5 bg-white rounded-3xl border border-slate-200 shadow-[0_15px_35px_-15px_rgba(15,23,42,0.1)] hover:shadow-[0_20px_40px_-15px_rgba(14,165,233,0.3)] hover:-translate-y-1 transition">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${it.color} text-white text-xl flex items-center justify-center shadow-lg flex-shrink-0 group-hover:rotate-6 group-hover:scale-110 transition`}>
                  <i className={`fas ${it.icon}`} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg text-slate-900">{it.title}</h4>
                  {it.lines.map((l) => (
                    <p key={l} className="text-sm text-slate-600 mt-0.5">{l}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* Social */}
            <div className="reveal p-5 rounded-3xl bg-gradient-to-br from-[#0A192F] to-[#0B3B5C] text-white">
              <div className="font-display font-bold text-lg">Follow our work</div>
              <p className="text-sm text-slate-300 mt-1">Live projects, student work & industry insights.</p>
              <div className="mt-4 flex gap-3">
                {[
                  { i: "fa-youtube", c: "hover:bg-red-500" },
                  { i: "fa-linkedin-in", c: "hover:bg-sky-500" },
                  { i: "fa-instagram", c: "hover:bg-pink-500" },
                  { i: "fa-facebook-f", c: "hover:bg-blue-500" },
                  { i: "fa-x-twitter", c: "hover:bg-slate-700" },
                ].map((s) => (
                  <a key={s.i} href="#" className={`w-11 h-11 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-white transition ${s.c}`}>
                    <i className={`fab ${s.i}`} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={submit} className="reveal relative bg-white rounded-[36px] p-8 lg:p-10 border border-slate-200 shadow-[0_30px_60px_-20px_rgba(15,23,42,0.15)] overflow-hidden">
              <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-400/10 blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white text-xl flex items-center justify-center shadow-lg">
                    <i className="fas fa-paper-plane" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-2xl text-slate-900">Enrollment Request</h3>
                    <p className="text-sm text-slate-500">Our advisor will call you within 2 hours.</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Mathew"
                      className="mt-1.5 w-full px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-sky-400 focus:ring-4 focus:ring-sky-100 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="mt-1.5 w-full px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-sky-400 focus:ring-4 focus:ring-sky-100 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="student@example.com"
                      className="mt-1.5 w-full px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-sky-400 focus:ring-4 focus:ring-sky-100 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Preferred Course</label>
                    <select
                      value={form.course}
                      onChange={(e) => setForm({ ...form, course: e.target.value })}
                      className="mt-1.5 w-full px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-sky-400 focus:ring-4 focus:ring-sky-100 outline-none transition"
                    >
                      <option>Total Station Masterclass</option>
                      <option>GPS / GNSS Survey</option>
                      <option>3D Scanning & BIM</option>
                      <option>GIS & Remote Sensing</option>
                      <option>AutoCAD Civil 3D</option>
                      <option>Masterclass Pro (Full 12 Weeks)</option>
                      <option>Corporate / Team Training</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Message / Query</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your background and goals..."
                    className="mt-1.5 w-full px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-sky-400 focus:ring-4 focus:ring-sky-100 outline-none transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sent}
                  className="mt-6 w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 text-slate-900 font-extrabold px-8 py-4 rounded-2xl shadow-[0_20px_40px_-10px_rgba(245,158,11,0.6)] hover:scale-[1.02] transition disabled:opacity-80"
                >
                  {sent ? (
                    <><i className="fas fa-circle-check" /> Request Sent! We'll call you shortly.</>
                  ) : (
                    <><i className="fas fa-paper-plane" /> Send Enrollment Request</>
                  )}
                </button>

                <p className="mt-4 text-xs text-slate-500 text-center">
                  <i className="fas fa-lock text-emerald-500 mr-1" /> Your information is 100% secure. We never share student data.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   FOOTER
   ========================================================= */
export function Footer() {
  return (
    <footer className="relative bg-[#040D1A] text-slate-300 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10" />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <SurveyLogo className="w-12 h-12" />
              <div>
                <div className="font-display font-extrabold text-xl text-white">SURVEY<span className="text-amber-400">MASTER</span></div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-sky-300/80">Civil • 3D • Training</div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed">Kerala's premier 3D survey training institute — empowering the next generation of geospatial engineers with industry-grade equipment and mentorship.</p>
            <div className="mt-6 flex gap-2">
              {["fa-youtube","fa-linkedin-in","fa-instagram","fa-facebook-f","fa-x-twitter"].map((i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-sky-500 hover:border-sky-400 transition">
                  <i className={`fab ${i} text-sm`} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-white text-lg">Courses</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {["Total Station Mastery","GPS / GNSS Survey","3D Scanning & BIM","GIS & Remote Sensing","AutoCAD Civil 3D","Construction Layout","Masterclass Pro"].map((l) => (
                <li key={l}><a href="#courses" className="hover:text-amber-400 transition">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white text-lg">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { l: "About Us", h: "#about" },
                { l: "Equipment Lab", h: "#equipment" },
                { l: "Live Projects", h: "#projects" },
                { l: "Curriculum", h: "#timeline" },
                { l: "Student Reviews", h: "#testimonials" },
                { l: "Course Fees", h: "#pricing-anchor" },
                { l: "FAQs", h: "#faq" },
                { l: "Contact", h: "#contact" },
              ].map((l) => (
                <li key={l.l}><a href={l.h} className="hover:text-amber-400 transition">{l.l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white text-lg">Newsletter</h4>
            <p className="mt-4 text-sm">Get monthly surveying tips, industry updates and free study material.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed!"); }} className="mt-4 flex gap-2">
              <input type="email" required placeholder="your@email.com" className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-sky-400 outline-none text-sm" />
              <button className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-bold text-sm hover:scale-105 transition">
                <i className="fas fa-arrow-right" />
              </button>
            </form>
            <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10 text-xs">
              <div className="font-bold text-amber-300"><i className="fas fa-certificate mr-1.5" /> ISO 9001:2015 Certified</div>
              <div className="mt-1 text-slate-400">Affiliated with major construction & geospatial bodies.</div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© 2025 Civil Engineering Survey Masterclass. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-amber-400">Privacy Policy</a>
            <a href="#" className="hover:text-amber-400">Terms of Service</a>
            <a href="#" className="hover:text-amber-400">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================
   BACK TO TOP
   ========================================================= */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-slate-900 text-xl font-bold shadow-[0_15px_35px_-10px_rgba(245,158,11,0.6)] hover:scale-110 transition-all duration-500 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"}`}
      aria-label="Back to top"
    >
      <i className="fas fa-arrow-up" />
    </button>
  );
}
