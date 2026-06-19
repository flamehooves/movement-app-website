"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { House, CalendarBlank, Users, Heart, ChatCircle, ShareNetwork, DeviceMobile, ChartBar, MapTrifold, Trophy, Bank, CheckCircle, FilmStrip } from "@phosphor-icons/react";

function BentoCard({
  children,
  className = "",
  delay = 0,
  onMouseEnter,
  onMouseLeave,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`bento-card relative overflow-hidden rounded-3xl border border-slate-200/60 bg-white shadow-sm ${className}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </motion.div>
  );
}

function MiniPhone({ activeTab }: { activeTab: number }) {
  const tabs = [
    { label: "Feed", Icon: House },
    { label: "Events", Icon: CalendarBlank },
    { label: "Members", Icon: Users },
    { label: "Reels", Icon: FilmStrip },
  ];
  return (
    <div className="w-full h-full flex flex-col bg-white">
      <div className="flex border-b border-slate-100 bg-slate-50">
        {tabs.map((t, i) => (
          <div
            key={t.label}
            className={`flex-1 py-2 flex justify-center text-center text-[10px] font-medium transition-colors ${
              i === activeTab ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-400"
            }`}
          >
            <t.Icon size={12} weight="regular" />
          </div>
        ))}
      </div>
      {activeTab === 0 && (
        <div className="flex-1 p-3 space-y-3 overflow-hidden">
          {/* Post 1 with rally SVG image */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-400 flex items-center justify-center">
                <span className="text-white text-[6px] font-bold">RK</span>
              </div>
              <div className="flex-1">
                <div className="text-[9px] font-semibold text-slate-700">Ramesh Kumar</div>
                <div className="text-[8px] text-slate-400">Chennai · 2h ago</div>
              </div>
              <span className="text-[7px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full">Leader</span>
            </div>
            <svg width="100%" height="52" viewBox="0 0 220 52" xmlns="http://www.w3.org/2000/svg" className="rounded-lg">
              <defs>
                <linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1e3a8a" /><stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
              </defs>
              <rect width="220" height="52" fill="url(#bg1)" rx="8" />
              {[12,26,40,54,68,82,96,110,124,138,152,166,180,194,208].map((x,i)=>(
                <ellipse key={i} cx={x} cy={52} rx={5} ry={7+(i%4)*3} fill="rgba(0,0,40,0.55)" />
              ))}
              <rect x="60" y="24" width="100" height="22" rx="2" fill="rgba(251,191,36,0.9)" />
              <text x="110" y="38" textAnchor="middle" fontSize="8" fill="#1e3a8a" fontWeight="bold">MOVEMENT RALLY 🎤</text>
              <rect x="30" y="10" width="2" height="20" fill="#f97316" />
              <polygon points="32,10 42,15 32,20" fill="#ef4444" />
              <rect x="188" y="10" width="2" height="20" fill="#3b82f6" />
              <polygon points="190,10 200,15 190,20" fill="#1d4ed8" />
            </svg>
            <div className="flex gap-3">
              {[{ Icon: Heart, label: "2.4K" }, { Icon: ChatCircle, label: "318" }, { Icon: ShareNetwork, label: "890" }].map(({ Icon, label }) => (
                <span key={label} className="flex items-center gap-0.5 text-[8px] text-slate-400">
                  <Icon size={8} weight="regular" />{label}
                </span>
              ))}
            </div>
          </div>
          {/* Post 2 with plantation SVG */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 flex items-center justify-center">
                <span className="text-white text-[6px] font-bold">PS</span>
              </div>
              <div className="flex-1">
                <div className="text-[9px] font-semibold text-slate-700">Priya Sundaram</div>
                <div className="text-[8px] text-slate-400">Coimbatore · 4h ago</div>
              </div>
            </div>
            <svg width="100%" height="44" viewBox="0 0 220 44" xmlns="http://www.w3.org/2000/svg" className="rounded-lg">
              <rect width="220" height="44" fill="#d1fae5" rx="8" />
              {[18,38,58,78,98,118,138,158,178,198].map((x,i)=>(
                <g key={i}><rect x={x-1} y={26} width="2" height={18} fill="#92400e" />
                <ellipse cx={x} cy={22} rx={9} ry={10} fill={`hsl(${130+i*4},55%,32%)`} /></g>
              ))}
              <rect x="65" y="4" width="90" height="14" rx="3" fill="rgba(255,255,255,0.88)" />
              <text x="110" y="14" textAnchor="middle" fontSize="7" fill="#065f46" fontWeight="bold">200 Trees Planted ✅</text>
            </svg>
          </div>
        </div>
      )}
      {activeTab === 1 && (
        <div className="flex-1 p-3 space-y-2 overflow-hidden">
          {[
            { label: "Grand Rally", icon: "🎤", loc: "Marina Beach, Chennai", color: "from-blue-600 to-violet-600" },
            { label: "Leadership Training", icon: "📚", loc: "Coimbatore HQ", color: "from-emerald-500 to-teal-600" },
            { label: "Community Cleanup", icon: "🌿", loc: "Madurai City Park", color: "from-amber-500 to-orange-500" },
          ].map((ev, i) => (
            <div key={ev.label} className="rounded-xl overflow-hidden border border-slate-100">
              <svg width="100%" height="38" viewBox="0 0 220 38" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id={`ev${i}`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={["#1d4ed8","#059669","#d97706"][i]} />
                    <stop offset="100%" stopColor={["#7c3aed","#0d9488","#ea580c"][i]} />
                  </linearGradient>
                </defs>
                <rect width="50" height="38" fill={`url(#ev${i})`} />
                <text x="25" y="24" textAnchor="middle" fontSize="16">{ev.icon}</text>
                <rect x="50" y="0" width="170" height="38" fill="white" />
                <text x="60" y="16" fontSize="9" fill="#1e293b" fontWeight="semibold">{ev.label}</text>
                <text x="60" y="28" fontSize="7.5" fill="#6b7280">{ev.loc}</text>
              </svg>
            </div>
          ))}
        </div>
      )}
      {activeTab === 2 && (
        <div className="flex-1 p-3 space-y-2 overflow-hidden">
          {[
            { initials: "RK", name: "Ramesh Kumar", role: "Leader", role_color: "bg-blue-100 text-blue-700", pts: "4,820", color: "from-blue-500 to-violet-500" },
            { initials: "PS", name: "Priya Sundaram", role: "Cluster Lead", role_color: "bg-emerald-100 text-emerald-700", pts: "4,210", color: "from-emerald-500 to-teal-500" },
            { initials: "AM", name: "Arun Murugan", role: "Squad Lead", role_color: "bg-rose-100 text-rose-700", pts: "3,980", color: "from-rose-500 to-pink-500" },
          ].map((m) => (
            <div key={m.name} className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-50 border border-slate-100">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center flex-shrink-0`}>
                <span className="text-white text-[7px] font-bold">{m.initials}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[9px] font-semibold text-slate-800 truncate">{m.name}</div>
                <div className="text-[8px] text-slate-500">{m.role}</div>
              </div>
              <div className="flex flex-col items-end gap-0.5">
                <span className={`text-[7px] px-1.5 py-0.5 rounded-full font-medium ${m.role_color}`}>{m.pts} pts</span>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
            </div>
          ))}
        </div>
      )}
      {activeTab === 3 && (
        <div className="flex-1 relative overflow-hidden">
          <svg width="100%" height="100%" viewBox="0 0 220 192" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0">
            <defs>
              <linearGradient id="reelBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e1b4b" /><stop offset="100%" stopColor="#0f0a1a" />
              </linearGradient>
              <linearGradient id="reelOv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="transparent" /><stop offset="100%" stopColor="rgba(0,0,0,0.75)" />
              </linearGradient>
            </defs>
            <rect width="220" height="192" fill="url(#reelBg)" />
            {/* Crowd */}
            <rect x="0" y="140" width="220" height="52" fill="#0a0715" />
            {[10,24,38,52,66,80,94,108,122,136,150,164,178,192,206].map((x,i)=>(
              <ellipse key={i} cx={x} cy={142} rx={6} ry={8+(i%4)*4} fill={`hsl(260,30%,${8+i%3*4}%)`} />
            ))}
            {/* Flags */}
            {[28,70,112,154,196].map((x,i)=>(
              <g key={i}><rect x={x} y={100} width="2" height={34+(i%3)*6} fill={["#ef4444","#3b82f6","#f97316","#8b5cf6","#10b981"][i]} />
              <polygon points={`${x+2},${100+(i%2)*4} ${x+14},${107} ${x+2},${114-(i%2)*4}`} fill={["#ef4444","#3b82f6","#f97316","#8b5cf6","#10b981"][i]} /></g>
            ))}
            {/* Stage */}
            <rect x="60" y="118" width="100" height="30" rx="3" fill="#f59e0b" opacity="0.85" />
            <text x="110" y="137" textAnchor="middle" fontSize="8" fill="#1e3a8a" fontWeight="bold">THE MOVEMENT</text>
            {/* Light beams */}
            <polygon points="60,80 30,130 90,130" fill="rgba(251,191,36,0.05)" />
            <polygon points="110,70 70,130 150,130" fill="rgba(99,102,241,0.06)" />
            <polygon points="160,80 130,130 190,130" fill="rgba(251,191,36,0.05)" />
            {/* Overlay */}
            <rect x="0" y="100" width="220" height="92" fill="url(#reelOv)" />
            {/* Stars */}
            {[18,45,80,115,150,185].map((x,i)=>(
              <circle key={i} cx={x} cy={15+i*8} r="1.2" fill="white" opacity="0.4" />
            ))}
          </svg>
          {/* UI overlay */}
          <div className="absolute inset-0 flex flex-col justify-between p-3">
            <div className="flex items-center justify-between">
              <span className="text-white text-[9px] font-bold">Reels</span>
              <span className="text-[7px] bg-violet-500 text-white px-2 py-0.5 rounded-full">#MissionComplete</span>
            </div>
            <div className="flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center">
                <div className="w-0 h-0 border-t-[7px] border-t-transparent border-b-[7px] border-b-transparent border-l-[13px] border-l-white ml-0.5" />
              </div>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 border border-white/40" />
                  <span className="text-white text-[8px] font-semibold">Arjun Kumar</span>
                  <span className="text-[6px] text-blue-300 bg-blue-600/40 px-1 rounded-full">Leader</span>
                </div>
                <div className="text-white/70 text-[7px]">Incredible energy at today's rally! 🔥</div>
              </div>
              <div className="flex flex-col items-center gap-2">
                {[Heart, ChatCircle, ShareNetwork].map((Icon, idx) => (
                  <span key={idx} className="text-sm text-white"><Icon size={14} weight="regular" /></span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BentoFeatures() {
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true });

  return (
    <section id="features" className="py-20 md:py-32 bg-slate-50" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            Platform Overview
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Everything your movement<br />
            <span className="gradient-text">needs in one place</span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            Two interconnected products that work together seamlessly — a citizen-facing app
            that mobilizes your base, and a command center that keeps leadership informed.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto">

          {/* Large: Mobile App */}
          <BentoCard className="md:col-span-1 md:row-span-2 p-0" delay={0}>
            <div className="p-6 pb-4">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white mb-4 shadow-lg shadow-blue-200">
                <DeviceMobile size={20} weight="duotone" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Movement App — For Every Supporter</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                A social network for your supporters. Share updates, organize events, manage members, and post reels — all in one mobile-first app.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {["Social Feed", "Events", "Reels", "Members", "Missions"].map((tag) => (
                  <span key={tag} className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            {/* Phone tabs + mini preview */}
            <div className="px-6 pb-2 flex gap-2">
              {[House, CalendarBlank, Users, FilmStrip].map((Icon, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={`flex-1 py-1.5 rounded-xl text-sm transition-all flex justify-center ${
                    activeTab === i
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-slate-100 text-slate-500 hover:bg-blue-50"
                  }`}
                >
                  <Icon size={16} weight="regular" />
                </button>
              ))}
            </div>
            <div className="mx-6 mb-6 rounded-2xl overflow-hidden border border-slate-200 h-48 bg-white">
              <MiniPhone activeTab={activeTab} />
            </div>
          </BentoCard>

          {/* Realtime analytics */}
          <BentoCard className="md:col-span-2 p-6" delay={0.1}>
            <div className="flex flex-col md:flex-row gap-6 h-full">
              <div className="flex-1">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white mb-4 shadow-lg shadow-emerald-200">
                  <ChartBar size={20} weight="duotone" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Live Analytics Dashboard</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  Real-time visibility into supporter growth, mission completion, and help request resolution across every district and constituency.
                </p>
              </div>
              <div className="flex-1 bg-slate-50 rounded-2xl p-4">
                <div className="text-xs font-medium text-slate-500 mb-3">Supporter Growth — 2024</div>
                <div className="flex items-end gap-1 h-20">
                  {[40, 55, 48, 70, 65, 80, 75, 95, 88, 105, 98, 118].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={inView ? { height: `${h}%` } : {}}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.04 }}
                      className="flex-1 rounded-t-sm"
                      style={{
                        background: `linear-gradient(to top, #059669, #34d399)`,
                        opacity: 0.6 + (i / 12) * 0.4,
                      }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2">
                  {["Jan", "Apr", "Jul", "Oct", "Dec"].map((m) => (
                    <span key={m} className="text-[9px] text-slate-400">{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Map visualization */}
          <BentoCard className="p-6" delay={0.2}
            onMouseEnter={() => setHoveredCard(2)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white mb-4 shadow-lg shadow-violet-200">
              <MapTrifold size={20} weight="duotone" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">District Heat Map</h3>
            <p className="mt-2 text-sm text-slate-500">
              Click any district to drill down. Color-coded by supporter density, mission count, or people helped.
            </p>
            {/* Mini map placeholder */}
            <div className="mt-4 h-24 bg-gradient-to-br from-violet-50 to-blue-50 rounded-xl border border-violet-100 flex items-center justify-center relative overflow-hidden">
              {[
                { x: 40, y: 20, size: 24, color: "bg-blue-400/70" },
                { x: 60, y: 35, size: 18, color: "bg-violet-400/70" },
                { x: 30, y: 50, size: 20, color: "bg-emerald-400/70" },
                { x: 55, y: 60, size: 16, color: "bg-blue-300/60" },
                { x: 70, y: 20, size: 14, color: "bg-violet-300/60" },
                { x: 45, y: 70, size: 12, color: "bg-blue-200/60" },
              ].map((d, i) => (
                <motion.div
                  key={i}
                  animate={hoveredCard === 2 ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.8, delay: i * 0.1, repeat: hoveredCard === 2 ? Infinity : 0 }}
                  className={`absolute rounded-full ${d.color}`}
                  style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.size, height: d.size, transform: "translate(-50%, -50%)" }}
                />
              ))}
              <span className="text-[10px] text-slate-400 absolute bottom-2 right-2">All Districts</span>
            </div>
          </BentoCard>

          {/* Impact points / gamification */}
          <BentoCard className="p-6" delay={0.3}>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white mb-4 shadow-lg shadow-amber-200">
              <Trophy size={20} weight="duotone" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Impact Points System</h3>
            <p className="mt-2 text-sm text-slate-500">
              Gamified contribution scoring motivates leaders and volunteers with a transparent leaderboard.
            </p>
            <div className="mt-4 space-y-2">
              {[
                { name: "Ramesh K.", pts: 4820, rank: 1 },
                { name: "Priya S.", pts: 4210, rank: 2 },
                { name: "Arun M.", pts: 3980, rank: 3 },
              ].map((leader) => (
                <div key={leader.name} className="flex items-center gap-2 p-2 rounded-xl bg-amber-50/60">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-xs font-bold text-amber-700">
                    {leader.rank}
                  </div>
                  <span className="text-xs font-medium text-slate-700 flex-1">{leader.name}</span>
                  <span className="text-xs font-bold text-amber-600">{leader.pts.toLocaleString()} pts</span>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* Organizational hierarchy */}
          <BentoCard className="md:col-span-2 p-6" delay={0.15}>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-white mb-4 shadow-lg shadow-rose-200">
                  <Bank size={20} weight="duotone" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Structured Hierarchy</h3>
                <p className="mt-2 text-sm text-slate-500">
                  State → District → Constituency → Cluster → Squad. Every level tracked and managed with role-based access control.
                </p>
              </div>
              <div className="flex-1 flex items-center justify-center">
                {/* Org tree */}
                <div className="flex flex-col items-center gap-1 text-xs">
                  {[
                    { label: "State Admin", color: "bg-rose-100 text-rose-700 border-rose-200", width: "w-28" },
                    { label: "District Head", color: "bg-blue-100 text-blue-700 border-blue-200", width: "w-28" },
                    { label: "Constituency", color: "bg-violet-100 text-violet-700 border-violet-200", width: "w-28" },
                    { label: "Cluster Lead", color: "bg-emerald-100 text-emerald-700 border-emerald-200", width: "w-28" },
                    { label: "Squad", color: "bg-amber-100 text-amber-700 border-amber-200", width: "w-28" },
                  ].map((level, i) => (
                    <div key={level.label} className="flex flex-col items-center">
                      {i > 0 && <div className="w-px h-3 bg-slate-200" />}
                      <div
                        className={`${level.width} px-3 py-1.5 rounded-lg border font-medium text-center ${level.color}`}
                        style={{ opacity: 1 - i * 0.08 }}
                      >
                        {level.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Operations & Approvals */}
          <BentoCard className="p-6" delay={0.25}>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-white mb-4 shadow-lg shadow-teal-200">
              <CheckCircle size={20} weight="duotone" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Ops & Approvals</h3>
            <p className="mt-2 text-sm text-slate-500">
              Manage supporter onboarding, leader promotions, mission verifications, and SLA monitoring from one unified queue.
            </p>
            <div className="mt-4 flex gap-2 flex-wrap">
              {[
                { label: "24 Pending", color: "bg-amber-50 text-amber-700 border-amber-200" },
                { label: "7 SLA Breach", color: "bg-rose-50 text-rose-700 border-rose-200" },
                { label: "18 Verify", color: "bg-blue-50 text-blue-700 border-blue-200" },
              ].map((badge) => (
                <span key={badge.label} className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${badge.color}`}>
                  {badge.label}
                </span>
              ))}
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
