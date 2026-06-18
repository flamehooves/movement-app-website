"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const TYPING_PHRASES = [
  "Grassroots Movements",
  "Political Campaigns",
  "Community Leaders",
  "District Networks",
  "Civic Engagement",
];

function useTypingEffect(phrases: string[], speed = 60, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx];
    let delay = deleting ? speed / 2 : speed;

    if (!deleting && charIdx === current.length) {
      delay = pause;
      const t = setTimeout(() => setDeleting(true), delay);
      return () => clearTimeout(t);
    }
    if (deleting && charIdx === 0) {
      setDeleting(false);
      setPhraseIdx((i) => (i + 1) % phrases.length);
      return;
    }

    const t = setTimeout(() => {
      setDisplay(current.slice(0, deleting ? charIdx - 1 : charIdx + 1));
      setCharIdx((c) => (deleting ? c - 1 : c + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [charIdx, deleting, phraseIdx, phrases, speed, pause]);

  return display;
}

function FloatingBadge({
  children,
  style,
  delay = 0,
}: {
  children: React.ReactNode;
  style: React.CSSProperties;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: "backOut" }}
      whileHover={{ scale: 1.08, y: -4 }}
      style={style}
      className="absolute glass rounded-2xl px-3 py-2 shadow-lg shadow-blue-100/50 cursor-default select-none"
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const typed = useTypingEffect(TYPING_PHRASES);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const rotateX = useTransform(springY, [-300, 300], [8, -8]);
  const rotateY = useTransform(springX, [-300, 300], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center mesh-bg overflow-hidden pt-16"
      onMouseMove={handleMouseMove}
      ref={containerRef}
    >
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-200/30 rounded-full blur-3xl float-delay" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-200/20 rounded-full blur-3xl float-slow" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col items-center text-center">
        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          Trusted by political movements across India
          <span className="text-blue-400">→</span>
        </motion.div>

        {/* Headline — fixed height wrapper prevents layout jump from typing animation */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight max-w-4xl"
        >
          The Operating System for
          {/* Reserve exactly 1 line at this font-size so the block never reflowes */}
          <span
            className="block gradient-text whitespace-nowrap overflow-hidden"
            style={{ minHeight: "1.1em" }}
          >
            {typed}
            <span className="cursor-blink" />
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed"
        >
          Movement OS gives political leaders a complete platform — a mobile app that energizes
          supporters on the ground, and a command center that gives you total organizational
          intelligence across every district and constituency.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#contact"
            className="px-8 py-4 rounded-2xl text-base font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-xl shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-1 transition-all duration-200"
          >
            Request a Demo
          </a>
          <a
            href="#platform"
            className="px-8 py-4 rounded-2xl text-base font-semibold text-slate-700 bg-white border border-slate-200 hover:border-blue-200 hover:bg-blue-50 hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
          >
            Explore Platform →
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {[
            { value: "1.2M+", label: "Supporters Projected" },
            { value: "38", label: "Districts Covered" },
            { value: "234", label: "Constituencies Active" },
            { value: "50K+", label: "Missions Completed" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-3xl font-bold gradient-text-blue">{stat.value}</span>
              <span className="text-sm text-slate-500 mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* 3D Phone + Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="mt-20 relative w-full max-w-5xl mx-auto"
        >
          {/* Dashboard behind */}
          <div className="relative mx-auto w-full rounded-2xl screen-shadow bg-white border border-slate-200/60 overflow-hidden">
            {/* Dashboard header bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 border-b border-slate-100">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="flex-1 mx-4 h-6 rounded-md bg-slate-200/60 flex items-center px-3">
                <span className="text-xs text-slate-400">movement-os.app/admin</span>
              </div>
            </div>

            {/* Dashboard content */}
            <div className="flex h-80 md:h-96">
              {/* Sidebar */}
              <div className="w-48 bg-slate-900 p-4 flex flex-col gap-1 hidden md:flex">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600" />
                  <span className="text-white text-sm font-semibold">Movement OS</span>
                </div>
                {["Dashboard", "People", "Missions", "Analytics", "Operations"].map((item, i) => (
                  <div
                    key={item}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${
                      i === 0 ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? "bg-white" : "bg-slate-600"}`} />
                    {item}
                  </div>
                ))}
              </div>

              {/* Main content */}
              <div className="flex-1 p-4 bg-slate-50 overflow-hidden">
                {/* KPI cards */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label: "Total Supporters", value: "4,82,341", color: "bg-blue-50 border-blue-100", dot: "bg-blue-500" },
                    { label: "Missions Active", value: "1,247", color: "bg-emerald-50 border-emerald-100", dot: "bg-emerald-500" },
                    { label: "Help Resolved", value: "98.2%", color: "bg-violet-50 border-violet-100", dot: "bg-violet-500" },
                  ].map((kpi) => (
                    <div key={kpi.label} className={`rounded-xl border p-3 ${kpi.color}`}>
                      <div className="flex items-center gap-1.5 mb-1">
                        <div className={`w-1.5 h-1.5 rounded-full ${kpi.dot}`} />
                        <span className="text-xs text-slate-500">{kpi.label}</span>
                      </div>
                      <div className="text-lg font-bold text-slate-800">{kpi.value}</div>
                    </div>
                  ))}
                </div>

                {/* Chart placeholder */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white border border-slate-100 p-3">
                    <div className="text-xs font-medium text-slate-600 mb-2">Supporter Growth</div>
                    <div className="flex items-end gap-1 h-16">
                      {[30, 45, 38, 60, 55, 75, 68, 90, 85, 100, 95, 115].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-sm"
                          style={{
                            height: `${h}%`,
                            background: `linear-gradient(to top, #3b82f6, #818cf8)`,
                            opacity: 0.7 + (i / 12) * 0.3,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-100 p-3">
                    <div className="text-xs font-medium text-slate-600 mb-2">District Activity</div>
                    <div className="space-y-1.5">
                      {[
                        { name: "Chennai", pct: 88 },
                        { name: "Coimbatore", pct: 72 },
                        { name: "Madurai", pct: 65 },
                        { name: "Salem", pct: 54 },
                      ].map((d) => (
                        <div key={d.name} className="flex items-center gap-2">
                          <span className="text-[10px] text-slate-500 w-16">{d.name}</span>
                          <div className="flex-1 h-1.5 bg-slate-100 rounded-full">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-400 to-violet-400"
                              style={{ width: `${d.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating phone mockup */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-10 -right-4 md:-right-12 w-32 md:w-44 bg-slate-900 rounded-3xl border-4 border-slate-800 shadow-2xl overflow-hidden"
          >
            <div className="h-4 bg-slate-800 flex items-center justify-center">
              <div className="w-12 h-1.5 rounded-full bg-slate-600" />
            </div>
            {/* Phone feed — rich SVG content */}
            <div className="bg-white overflow-hidden">
              {/* Header */}
              <div className="flex items-center gap-1.5 px-2 py-1.5 border-b border-slate-100">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                  <span className="text-white text-[6px] font-bold">A</span>
                </div>
                <span className="text-[9px] font-bold text-slate-800">Movement</span>
                <div className="ml-auto w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center">
                  <span className="text-white text-[8px] font-bold">+</span>
                </div>
              </div>
              {/* Post 1 — rally image */}
              <div className="px-2 py-1.5 border-b border-slate-100">
                <div className="flex items-center gap-1 mb-1">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center">
                    <span className="text-white text-[5px] font-bold">RK</span>
                  </div>
                  <span className="text-[7px] font-semibold text-slate-700">Ramesh Kumar</span>
                  <span className="text-[5px] bg-blue-100 text-blue-600 px-1 rounded-full ml-auto">Leader</span>
                </div>
                <svg width="100%" height="40" viewBox="0 0 140 40" xmlns="http://www.w3.org/2000/svg" className="rounded-md">
                  <defs>
                    <linearGradient id="hbg1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1e40af" /><stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                  <rect width="140" height="40" fill="url(#hbg1)" rx="4" />
                  {[8,20,32,44,56,68,80,92,104,116,128].map((x,i)=>(
                    <ellipse key={i} cx={x} cy={40} rx={4} ry={6+(i%3)*3} fill={`rgba(0,0,60,0.5)`} />
                  ))}
                  <rect x="45" y="18" width="50" height="18" rx="2" fill="rgba(251,191,36,0.9)" />
                  <text x="70" y="30" textAnchor="middle" fontSize="5" fill="#1e3a8a" fontWeight="bold">MOVEMENT RALLY</text>
                  <rect x="30" y="10" width="2" height="18" fill="#f97316" />
                  <polygon points="32,10 39,14 32,18" fill="#ef4444" />
                </svg>
                <div className="flex gap-2 mt-1">
                  {["❤️ 2.4K","💬 318","↗️ 890"].map(t=>(
                    <span key={t} className="text-[6px] text-slate-400">{t}</span>
                  ))}
                </div>
              </div>
              {/* Post 2 — plantation */}
              <div className="px-2 py-1.5">
                <div className="flex items-center gap-1 mb-1">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                    <span className="text-white text-[5px] font-bold">PS</span>
                  </div>
                  <span className="text-[7px] font-semibold text-slate-700">Priya Sundaram</span>
                </div>
                <svg width="100%" height="36" viewBox="0 0 140 36" xmlns="http://www.w3.org/2000/svg" className="rounded-md">
                  <rect width="140" height="36" fill="#d1fae5" rx="4" />
                  {[15,35,55,75,95,115,130].map((x,i)=>(
                    <g key={i}>
                      <rect x={x-1} y={22} width="2" height={14} fill="#92400e" />
                      <ellipse cx={x} cy={19} rx={7} ry={8} fill={`hsl(${130+i*5},55%,35%)`} />
                    </g>
                  ))}
                  <rect x="35" y="4" width="70" height="12" rx="3" fill="rgba(255,255,255,0.85)" />
                  <text x="70" y="12" textAnchor="middle" fontSize="5" fill="#065f46" fontWeight="bold">Tree Plantation Drive ✅</text>
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Floating badges */}
          <FloatingBadge style={{ top: -20, left: 20 }} delay={0.8}>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-xs">✓</div>
              <div>
                <div className="text-xs font-semibold text-slate-800">Mission Verified</div>
                <div className="text-[10px] text-slate-500">Chennai District</div>
              </div>
            </div>
          </FloatingBadge>

          <FloatingBadge style={{ bottom: 30, left: -20 }} delay={1}>
            <div className="flex items-center gap-2">
              <div className="text-lg">📊</div>
              <div>
                <div className="text-xs font-semibold text-slate-800">+2,341 Supporters</div>
                <div className="text-[10px] text-emerald-600">↑ 18% this week</div>
              </div>
            </div>
          </FloatingBadge>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-16 flex flex-col items-center gap-2 text-slate-400"
        >
          <span className="text-xs uppercase tracking-widest font-medium">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 border-slate-300 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-slate-300" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
