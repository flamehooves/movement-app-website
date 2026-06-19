"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";
import { useState } from "react";
import { Heart, ChatCircle, ShareNetwork } from "@phosphor-icons/react";

const APP_STEPS = [
  {
    id: "feed",
    title: "Stay connected with your base",
    description:
      "The movement app keeps every supporter informed. Leaders post updates, volunteers share mission progress, and the entire movement stays energized — like a private network built for your cause.",
    tag: "Social Feed",
    color: "from-blue-500 to-violet-600",
    bg: "from-blue-50 to-violet-50",
    accent: "blue",
  },
  {
    id: "events",
    title: "Organize rallies, training & campaigns",
    description:
      "Create and broadcast events across all your constituencies. Supporters RSVP, get reminders, and see location details — driving real-world participation from digital engagement.",
    tag: "Events & Rallies",
    color: "from-emerald-500 to-teal-600",
    bg: "from-emerald-50 to-teal-50",
    accent: "emerald",
  },
  {
    id: "reels",
    title: "Amplify impact with short videos",
    description:
      "Record and share mission reels — immersive full-screen videos that show real impact. Your supporters become content creators for your movement, reaching thousands organically.",
    tag: "Reels & Media",
    color: "from-violet-500 to-purple-600",
    bg: "from-violet-50 to-purple-50",
    accent: "violet",
  },
  {
    id: "members",
    title: "Manage your team with precision",
    description:
      "A complete member directory with roles, designations, and locations. Promote volunteers, assign leadership, and keep your organizational structure sharp from supporter to constituency head.",
    tag: "Member Management",
    color: "from-rose-500 to-pink-600",
    bg: "from-rose-50 to-pink-50",
    accent: "rose",
  },
];

/* ── Rich phone screen SVGs ─────────────────────────── */

function FeedScreen() {
  return (
    <div className="flex-1 bg-white overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 bg-white shadow-sm flex-shrink-0">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
          <span className="text-white text-[9px] font-bold">A</span>
        </div>
        <span className="text-sm font-bold text-slate-900">Movement</span>
        <div className="ml-auto w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center shadow">
          <span className="text-white text-xs font-bold">+</span>
        </div>
      </div>

      {/* Story bar */}
      <div className="flex gap-3 px-4 py-3 border-b border-slate-100 overflow-x-hidden flex-shrink-0">
        {[
          { initials: "RK", color: "from-blue-500 to-violet-500", ring: true },
          { initials: "PS", color: "from-emerald-400 to-teal-500", ring: false },
          { initials: "AM", color: "from-rose-400 to-pink-500", ring: false },
          { initials: "KR", color: "from-amber-400 to-orange-500", ring: false },
        ].map((s, i) => (
          <div key={i} className="flex flex-col items-center gap-1 flex-shrink-0">
            <div className={`w-11 h-11 rounded-full p-0.5 ${s.ring ? "bg-gradient-to-br from-blue-500 to-violet-500" : "bg-slate-200"}`}>
              <div className={`w-full h-full rounded-full bg-gradient-to-br ${s.color} flex items-center justify-center`}>
                <span className="text-white text-[9px] font-bold">{s.initials}</span>
              </div>
            </div>
            <span className="text-[8px] text-slate-500">{["You", "Priya", "Arun", "Kavitha"][i]}</span>
          </div>
        ))}
      </div>

      {/* Post 1 */}
      <div className="px-4 py-3 border-b border-slate-100 flex-shrink-0">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
            <span className="text-white text-[9px] font-bold">RK</span>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-semibold text-slate-800">Ramesh Kumar</span>
              <span className="text-[8px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full font-medium">Leader</span>
            </div>
            <span className="text-[9px] text-slate-400">Chennai · 2h ago</span>
          </div>
        </div>
        {/* Post image — rally scene */}
        <div className="rounded-xl overflow-hidden mb-2" style={{ height: 90 }}>
          <svg width="100%" height="90" viewBox="0 0 260 90" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e40af" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
              <linearGradient id="stg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>
            <rect width="260" height="90" fill="url(#skyg)" />
            {/* Crowd silhouettes */}
            {[10,30,50,70,90,110,130,150,170,190,210,230,250].map((x, i) => (
              <ellipse key={i} cx={x} cy={88} rx={9} ry={14 + (i % 3) * 3} fill={`rgba(0,0,${50 + i*15},0.6)`} />
            ))}
            {/* Stage */}
            <rect x="80" y="48" width="100" height="36" rx="2" fill="url(#stg)" />
            <rect x="90" y="52" width="80" height="28" rx="2" fill="#fbbf24" />
            <text x="130" y="70" textAnchor="middle" fontSize="8" fill="#1e40af" fontWeight="bold">MOVEMENT RALLY</text>
            {/* Flags */}
            <rect x="70" y="20" width="3" height="36" fill="#f97316" />
            <polygon points="73,20 90,28 73,36" fill="#ef4444" />
            <rect x="187" y="20" width="3" height="36" fill="#f97316" />
            <polygon points="190,20 207,28 190,36" fill="#3b82f6" />
            {/* Stars in sky */}
            {[20,60,100,140,180,220].map((x, i) => (
              <circle key={i} cx={x} cy={i * 3 + 6} r="1.5" fill="white" opacity="0.6" />
            ))}
          </svg>
        </div>
        <p className="text-[10px] text-slate-700 mb-2 leading-relaxed">
          Massive turnout at Chennai rally! 12,000+ supporters joined us today. Together we build the future. 💪 <span className="text-blue-500">#WeTheLeaders</span>
        </p>
        <div className="flex gap-4 text-slate-400">
          {[{ Icon: Heart, n: "2.4K" }, { Icon: ChatCircle, n: "318" }, { Icon: ShareNetwork, n: "890" }].map(({ Icon, n }) => (
            <div key={n} className="flex items-center gap-1">
              <Icon size={14} weight="regular" />
              <span className="text-[9px]">{n}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Post 2 */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
            <span className="text-white text-[9px] font-bold">PS</span>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-semibold text-slate-800">Priya Sundaram</span>
              <span className="text-[8px] bg-emerald-100 text-emerald-600 px-1.5 py-0.5 rounded-full font-medium">Volunteer</span>
            </div>
            <span className="text-[9px] text-slate-400">Coimbatore · 4h ago</span>
          </div>
        </div>
        {/* Mission image */}
        <div className="rounded-xl overflow-hidden mb-2" style={{ height: 70 }}>
          <svg width="100%" height="70" viewBox="0 0 260 70" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="greeng" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#bbf7d0" />
                <stop offset="100%" stopColor="#6ee7b7" />
              </linearGradient>
            </defs>
            <rect width="260" height="70" fill="url(#greeng)" />
            {/* Trees */}
            {[30,70,110,150,190,230].map((x, i) => (
              <g key={i}>
                <rect x={x-2} y={40} width="4" height="22" fill="#92400e" />
                <ellipse cx={x} cy={36} rx={14} ry={16} fill={`hsl(${130+i*5},60%,35%)`} />
              </g>
            ))}
            {/* People planting */}
            <circle cx="48" cy="55" r="5" fill="#fbbf24" />
            <rect x="46" y="60" width="4" height="8" fill="#3b82f6" />
            <circle cx="88" cy="53" r="5" fill="#f9a8d4" />
            <rect x="86" y="58" width="4" height="9" fill="#8b5cf6" />
            {/* Banner */}
            <rect x="95" y="8" width="70" height="20" rx="3" fill="rgba(255,255,255,0.85)" />
            <text x="130" y="22" textAnchor="middle" fontSize="7" fill="#065f46" fontWeight="bold">Tree Plantation Drive ✅</text>
          </svg>
        </div>
        <p className="text-[10px] text-slate-700 leading-relaxed">
          Mission complete! 200 trees planted in Coimbatore. Every leaf counts 🌿 <span className="text-emerald-500">#MissionGreen</span>
        </p>
      </div>
    </div>
  );
}

function EventsScreen() {
  return (
    <div className="flex-1 bg-white overflow-hidden flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-100 bg-emerald-50 flex-shrink-0">
        <span className="text-sm font-bold text-slate-900">Upcoming Events</span>
        <div className="text-[10px] text-slate-500 mt-0.5">3 events this week</div>
      </div>

      <div className="p-3 space-y-3 overflow-hidden">
        {/* Event 1 — Rally */}
        <div className="rounded-2xl border border-blue-100 overflow-hidden">
          <div style={{ height: 72 }}>
            <svg width="100%" height="72" viewBox="0 0 280 72" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="evbg1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1d4ed8" />
                  <stop offset="100%" stopColor="#7c3aed" />
                </linearGradient>
              </defs>
              <rect width="280" height="72" fill="url(#evbg1)" />
              {/* Mic icon area */}
              <circle cx="36" cy="36" r="22" fill="rgba(255,255,255,0.15)" />
              <text x="36" y="42" textAnchor="middle" fontSize="20">🎤</text>
              {/* Title */}
              <text x="70" y="26" fontSize="11" fill="white" fontWeight="bold">Grand Rally</text>
              <text x="70" y="40" fontSize="9" fill="rgba(255,255,255,0.8)">Marina Beach, Chennai</text>
              <text x="70" y="54" fontSize="9" fill="rgba(255,255,255,0.7)">Jun 20 · 4:00 PM</text>
              {/* Join button */}
              <rect x="200" y="24" width="60" height="22" rx="11" fill="white" />
              <text x="230" y="38" textAnchor="middle" fontSize="9" fill="#1d4ed8" fontWeight="bold">Join →</text>
              {/* Crowd dots */}
              {[0,1,2,3,4].map(i => (
                <circle key={i} cx={202+i*10} cy={58} r="3" fill="rgba(255,255,255,0.4)" />
              ))}
              <text x="252" y="61" fontSize="8" fill="rgba(255,255,255,0.6)">+4.2K</text>
            </svg>
          </div>
        </div>

        {/* Event 2 — Training */}
        <div className="rounded-2xl border border-emerald-100 overflow-hidden">
          <div style={{ height: 60 }}>
            <svg width="100%" height="60" viewBox="0 0 280 60" xmlns="http://www.w3.org/2000/svg">
              <rect width="280" height="60" fill="#ecfdf5" />
              <circle cx="30" cy="30" r="20" fill="#d1fae5" />
              <text x="30" y="37" textAnchor="middle" fontSize="18">📚</text>
              <text x="62" y="22" fontSize="10" fill="#065f46" fontWeight="bold">Leadership Training</text>
              <text x="62" y="35" fontSize="8.5" fill="#6b7280">Coimbatore District HQ</text>
              <text x="62" y="48" fontSize="8.5" fill="#6b7280">Jun 23 · 9:00 AM</text>
              <rect x="210" y="18" width="54" height="20" rx="10" fill="#059669" />
              <text x="237" y="31" textAnchor="middle" fontSize="8.5" fill="white" fontWeight="bold">Register</text>
            </svg>
          </div>
        </div>

        {/* Event 3 — Cleanup */}
        <div className="rounded-2xl border border-amber-100 overflow-hidden">
          <div style={{ height: 60 }}>
            <svg width="100%" height="60" viewBox="0 0 280 60" xmlns="http://www.w3.org/2000/svg">
              <rect width="280" height="60" fill="#fffbeb" />
              <circle cx="30" cy="30" r="20" fill="#fef3c7" />
              <text x="30" y="37" textAnchor="middle" fontSize="18">🌿</text>
              <text x="62" y="22" fontSize="10" fill="#92400e" fontWeight="bold">Community Cleanup</text>
              <text x="62" y="35" fontSize="8.5" fill="#6b7280">Madurai City Park</text>
              <text x="62" y="48" fontSize="8.5" fill="#6b7280">Jun 25 · 7:00 AM</text>
              <rect x="210" y="18" width="54" height="20" rx="10" fill="#d97706" />
              <text x="237" y="31" textAnchor="middle" fontSize="8.5" fill="white" fontWeight="bold">Join →</text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReelsScreen() {
  return (
    <div className="flex-1 overflow-hidden relative flex flex-col">
      {/* Full-screen video background */}
      <div className="absolute inset-0">
        <svg width="100%" height="100%" viewBox="0 0 256 452" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="reelbg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="50%" stopColor="#312e81" />
              <stop offset="100%" stopColor="#000000" />
            </linearGradient>
            <linearGradient id="sunset" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#dc2626" />
            </linearGradient>
          </defs>
          {/* Sky */}
          <rect width="256" height="452" fill="url(#reelbg)" />
          {/* Crowd at bottom */}
          <rect x="0" y="360" width="256" height="92" fill="#0f0a1a" />
          {[10,25,40,55,70,85,100,115,130,145,160,175,190,205,220,235,250].map((x,i)=>(
            <ellipse key={i} cx={x} cy={362} rx={7} ry={10+(i%4)*4} fill={`hsl(260,40%,${10+i%3*5}%)`} />
          ))}
          {/* Raised hands / flags */}
          {[30,70,110,150,190,230].map((x,i)=>(
            <g key={i}>
              <rect x={x-1} y={330} width="2" height={20+(i%3)*8} fill={["#ef4444","#3b82f6","#f97316","#8b5cf6","#10b981","#f59e0b"][i]} />
              <polygon points={`${x-1},${330-(i%2)*4} ${x+8},${334-(i%2)*2} ${x-1},${338+(i%2)*2}`} fill={["#ef4444","#3b82f6","#f97316","#8b5cf6","#10b981","#f59e0b"][i]} />
            </g>
          ))}
          {/* Stage light beams */}
          <polygon points="80,200 40,320 120,320" fill="rgba(251,191,36,0.06)" />
          <polygon points="128,180 80,320 176,320" fill="rgba(99,102,241,0.08)" />
          <polygon points="176,200 136,320 216,320" fill="rgba(251,191,36,0.06)" />
          {/* Stage */}
          <rect x="60" y="290" width="136" height="42" rx="3" fill="url(#sunset)" opacity="0.9" />
          <text x="128" y="316" textAnchor="middle" fontSize="11" fill="white" fontWeight="bold">THE MOVEMENT</text>
          {/* Stars */}
          {[20,50,80,120,160,200,230].map((x,i)=>(
            <circle key={i} cx={x} cy={20+i*15} r="1.5" fill="white" opacity="0.5" />
          ))}
          {/* Overlay gradient at bottom */}
          <defs>
            <linearGradient id="ov" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.8)" />
            </linearGradient>
          </defs>
          <rect x="0" y="250" width="256" height="202" fill="url(#ov)" />
        </svg>
      </div>

      {/* Overlay UI */}
      <div className="relative flex-1 flex flex-col justify-between p-4">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <span className="text-white text-xs font-bold">Reels</span>
          <div className="flex gap-2">
            <span className="text-[9px] bg-violet-500 text-white px-2 py-0.5 rounded-full">#MissionComplete</span>
          </div>
        </div>

        {/* Center play button */}
        <div className="flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border border-white/30">
            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-l-[18px] border-l-white ml-1" />
          </div>
        </div>

        {/* Bottom info */}
        <div className="flex items-end justify-between">
          <div className="flex-1 mr-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 border-2 border-white flex items-center justify-center">
                <span className="text-white text-[8px] font-bold">AJ</span>
              </div>
              <span className="text-white text-xs font-semibold">Arjun Kumar</span>
              <span className="text-[8px] text-blue-300 bg-blue-600/40 px-1.5 py-0.5 rounded-full">Leader</span>
            </div>
            <p className="text-white/80 text-[9px] leading-relaxed line-clamp-2">
              Incredible energy at today's rally! Over 12,000 supporters came out to make their voices heard 🔥
            </p>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-[8px] text-white/60">🎵 Original Sound · Arjun Kumar</span>
            </div>
          </div>
          {/* Side actions */}
          <div className="flex flex-col items-center gap-4">
            {[{ Icon: Heart, n: "12K" }, { Icon: ChatCircle, n: "1.2K" }, { Icon: ShareNetwork, n: "3.4K" }].map(({ Icon, n }) => (
              <div key={n} className="flex flex-col items-center">
                <Icon size={20} weight="regular" className="text-white drop-shadow" />
                <span className="text-[9px] text-white/80">{n}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress bar at bottom */}
      <div className="relative h-1 bg-white/20 flex-shrink-0">
        <div className="h-full w-2/5 bg-white rounded-full" />
      </div>
    </div>
  );
}

function MembersScreen() {
  const members = [
    { initials: "RK", name: "Ramesh Kumar", role: "Constituency Head", dist: "Chennai", color: "from-blue-500 to-violet-500", pts: "4,820", badge: "bg-blue-100 text-blue-700" },
    { initials: "PS", name: "Priya Sundaram", role: "Cluster Leader", dist: "Coimbatore", color: "from-emerald-500 to-teal-500", pts: "4,210", badge: "bg-emerald-100 text-emerald-700" },
    { initials: "AM", name: "Arun Murugan", role: "Squad Leader", dist: "Madurai", color: "from-rose-500 to-pink-500", pts: "3,980", badge: "bg-rose-100 text-rose-700" },
    { initials: "KR", name: "Kavitha Raja", role: "Volunteer", dist: "Salem", color: "from-amber-500 to-orange-500", pts: "2,340", badge: "bg-amber-100 text-amber-700" },
    { initials: "SN", name: "Senthil Nathan", role: "Volunteer", dist: "Trichy", color: "from-violet-500 to-purple-500", pts: "1,890", badge: "bg-violet-100 text-violet-700" },
  ];

  return (
    <div className="flex-1 bg-white overflow-hidden flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-100 bg-rose-50/60 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm font-bold text-slate-900">Members</span>
            <div className="text-[10px] text-slate-500">4,82,341 total</div>
          </div>
          <div className="flex gap-1">
            <div className="text-[9px] bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">All</div>
            <div className="text-[9px] bg-slate-100 text-slate-600 px-2 py-1 rounded-full">Leaders</div>
          </div>
        </div>
      </div>

      {/* Members list */}
      <div className="flex-1 p-3 space-y-2 overflow-hidden">
        {members.map((m) => (
          <div key={m.name} className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50/80 border border-slate-100">
            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${m.color} flex-shrink-0 flex items-center justify-center shadow-sm`}>
              <span className="text-white text-[10px] font-bold">{m.initials}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-[11px] font-semibold text-slate-800 truncate">{m.name}</span>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
              </div>
              <div className="text-[9px] text-slate-500">{m.role} · {m.dist}</div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-medium ${m.badge}`}>{m.pts} pts</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const SCREENS = [FeedScreen, EventsScreen, ReelsScreen, MembersScreen];

export default function StickyAppDemo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  // Use Framer Motion's useScroll — no raw scroll listener, no jumping
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smooth spring so the background cross-fade is buttery
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 25, restDelta: 0.001 });

  // Drive activeStep from scroll without key-remounts
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const step = Math.min(APP_STEPS.length - 1, Math.floor(v * APP_STEPS.length));
    setActiveStep(step);
  });

  const step = APP_STEPS[activeStep];
  const Screen = SCREENS[activeStep];

  return (
    <section
      id="platform"
      ref={sectionRef}
      style={{ height: `${APP_STEPS.length * 100}vh` }}
      className="relative"
    >
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        {/* Smooth cross-fading background — driven by spring, no layout shift */}
        {APP_STEPS.map((s, i) => (
          <motion.div
            key={s.id}
            className={`absolute inset-0 bg-gradient-to-br ${s.bg} opacity-40`}
            animate={{ opacity: i === activeStep ? 0.4 : 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        ))}

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 w-full grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Text panel — smooth cross-fade, no remount */}
          <div className="relative order-2 md:order-1" style={{ minHeight: 220 }}>
            {APP_STEPS.map((s, i) => (
              <motion.div
                key={s.id}
                className="absolute inset-0 flex flex-col justify-center"
                animate={{
                  opacity: i === activeStep ? 1 : 0,
                  x: i === activeStep ? 0 : i < activeStep ? -24 : 24,
                }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ pointerEvents: i === activeStep ? "auto" : "none" }}
              >
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 bg-gradient-to-r ${s.color} text-white shadow-md w-fit`}>
                  <span className="w-2 h-2 rounded-full bg-white/60" />
                  {s.tag}
                </div>
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">{s.title}</h2>
                <p className="mt-4 md:mt-6 text-base md:text-lg text-slate-600 leading-relaxed">{s.description}</p>
              </motion.div>
            ))}

            {/* Step indicators */}
            <div className="absolute -bottom-10 left-0 flex gap-2">
              {APP_STEPS.map((s, i) => (
                <div
                  key={s.id}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === activeStep ? "w-8 bg-blue-600" : "w-4 bg-slate-300"}`}
                />
              ))}
            </div>
          </div>

          {/* Phone — cross-fade screens, no remount */}
          <div className="flex justify-center order-1 md:order-2">
            <div className="relative">
              {/* Glow — morphs color smoothly */}
              <motion.div
                className="absolute inset-0 -m-4 rounded-[40px] blur-2xl"
                animate={{
                  background: [
                    "linear-gradient(135deg, #3b82f6, #7c3aed)",
                    "linear-gradient(135deg, #059669, #0d9488)",
                    "linear-gradient(135deg, #7c3aed, #9333ea)",
                    "linear-gradient(135deg, #e11d48, #ec4899)",
                  ][activeStep],
                  opacity: 0.2,
                }}
                transition={{ duration: 0.5 }}
              />

              {/* Phone frame — stays in DOM, only screen content changes */}
              <div
                className="relative w-52 md:w-64 bg-slate-900 rounded-[40px] border-4 border-slate-800 shadow-2xl overflow-hidden"
                style={{ height: 420 }}
              >
                {/* Notch */}
                <div className="h-8 bg-slate-800 flex items-center justify-center relative flex-shrink-0">
                  <div className="w-20 h-4 bg-slate-900 rounded-full" />
                  <div className="absolute right-4 flex items-center gap-1">
                    <div className="w-3 h-2 bg-slate-600 rounded-sm" />
                    <div className="w-1 h-1 rounded-full bg-slate-500" />
                  </div>
                </div>

                {/* Screen area — cross-fade between screens */}
                <div className="relative" style={{ height: 380 }}>
                  {SCREENS.map((ScreenComp, i) => (
                    <motion.div
                      key={i}
                      className="absolute inset-0 flex flex-col"
                      animate={{ opacity: i === activeStep ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      style={{ pointerEvents: i === activeStep ? "auto" : "none" }}
                    >
                      <ScreenComp />
                    </motion.div>
                  ))}
                </div>

                {/* Home bar */}
                <div className="absolute bottom-2 left-0 right-0 flex justify-center">
                  <div className="w-20 h-1 bg-slate-600 rounded-full" />
                </div>
              </div>

              {/* Floating scroll hint */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="hidden md:block absolute -right-8 top-1/4 glass rounded-2xl px-3 py-2 shadow-lg whitespace-nowrap"
              >
                <div className="text-xs font-medium text-slate-700">{activeStep + 1}/{APP_STEPS.length}</div>
                <div className="text-[10px] text-slate-500">Scroll to explore</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
