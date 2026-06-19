"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Lightning, Users, ChartBar, Wrench, Drop, MapTrifold, TrendUp, CheckCircle, Trophy } from "@phosphor-icons/react";

const PANELS = [
  { label: "Dashboard", Icon: Lightning },
  { label: "People", Icon: Users },
  { label: "Analytics", Icon: ChartBar },
  { label: "Operations", Icon: Wrench },
];

function DashboardView() {
  return (
    <div className="flex-1 flex flex-col gap-3 p-4 overflow-hidden">
      {/* KPIs */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Supporters", val: "4,82,341", delta: "+18%", color: "bg-blue-50 border-blue-100 text-blue-700", dotColor: "bg-blue-500" },
          { label: "Missions", val: "1,247", delta: "+34%", color: "bg-emerald-50 border-emerald-100 text-emerald-700", dotColor: "bg-emerald-500" },
          { label: "Help Resolved", val: "98.2%", delta: "+2.1%", color: "bg-violet-50 border-violet-100 text-violet-700", dotColor: "bg-violet-500" },
        ].map((k) => (
          <div key={k.label} className={`rounded-xl border p-3 ${k.color}`}>
            <div className="flex items-center gap-1 mb-1">
              <div className={`w-1.5 h-1.5 rounded-full ${k.dotColor}`} />
              <span className="text-[10px] opacity-70">{k.label}</span>
            </div>
            <div className="text-sm font-bold">{k.val}</div>
            <div className="text-[10px] opacity-60 mt-0.5">{k.delta} this month</div>
          </div>
        ))}
      </div>
      {/* Charts */}
      <div className="grid grid-cols-2 gap-2 flex-1">
        <div className="rounded-xl bg-white border border-slate-100 p-3">
          <div className="text-[10px] font-semibold text-slate-600 mb-2">Supporter Growth</div>
          <div className="flex items-end gap-0.5 h-16">
            {[40,55,48,70,65,82,75,95,88,105,98,120].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${h/120*100}%`, background: "linear-gradient(to top, #3b82f6, #818cf8)" }} />
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-white border border-slate-100 p-3">
          <div className="text-[10px] font-semibold text-slate-600 mb-2">Help Requests</div>
          <div className="flex items-end gap-0.5 h-16">
            {[60,45,70,55,80,65,90,75,85,95,70,100].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${h/100*100}%`, background: i % 2 === 0 ? "linear-gradient(to top, #059669, #34d399)" : "linear-gradient(to top, #f43f5e, #fb7185)", opacity: 0.8 }} />
            ))}
          </div>
        </div>
      </div>
      {/* Activity */}
      <div className="rounded-xl bg-white border border-slate-100 p-3">
        <div className="text-[10px] font-semibold text-slate-600 mb-2">Latest Activity</div>
        <div className="space-y-1.5">
          {[
            { text: "Ramesh K. completed mission in Chennai", Icon: CheckCircle, color: "text-emerald-600" },
            { text: "New supporter joined in Coimbatore", Icon: Users, color: "text-blue-600" },
            { text: "Blood donation request resolved", Icon: Drop, color: "text-rose-600" },
          ].map((a) => (
            <div key={a.text} className="flex items-center gap-2">
              <a.Icon size={12} weight="regular" className={a.color} />
              <span className="text-[10px] text-slate-600 truncate">{a.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PeopleView() {
  return (
    <div className="flex-1 flex flex-col gap-3 p-4">
      <div className="flex gap-2">
        {["All", "Leaders", "Volunteers", "Supporters"].map((f, i) => (
          <div key={f} className={`text-[10px] px-2 py-1 rounded-full font-medium ${i === 0 ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"}`}>
            {f}
          </div>
        ))}
      </div>
      <div className="space-y-2">
        {[
          { name: "Ramesh Kumar", role: "Constituency Head", pts: 4820, dist: "Chennai", status: "active" },
          { name: "Priya Sundaram", role: "Cluster Leader", pts: 4210, dist: "Coimbatore", status: "active" },
          { name: "Arun Murugan", role: "Squad Leader", pts: 3980, dist: "Madurai", status: "pending" },
          { name: "Kavitha Raja", role: "Volunteer", pts: 2340, dist: "Salem", status: "active" },
        ].map((p) => (
          <div key={p.name} className="flex items-center gap-2 p-2 rounded-xl bg-white border border-slate-100">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-400" />
            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-semibold text-slate-800 truncate">{p.name}</div>
              <div className="text-[9px] text-slate-500">{p.role} · {p.dist}</div>
            </div>
            <div className="text-[9px] font-bold text-amber-600">{p.pts} pts</div>
            <div className={`w-1.5 h-1.5 rounded-full ${p.status === "active" ? "bg-emerald-400" : "bg-amber-400"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsView() {
  return (
    <div className="flex-1 flex flex-col gap-3 p-4">
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: "Growth Rate", val: "+18.4%", sub: "MoM", color: "bg-emerald-50 text-emerald-700" },
          { label: "Retention 90d", val: "73.2%", sub: "cohort avg", color: "bg-blue-50 text-blue-700" },
          { label: "Active Districts", val: "34/38", sub: "districts", color: "bg-violet-50 text-violet-700" },
          { label: "Projection", val: "1.2M", sub: "year-end", color: "bg-amber-50 text-amber-700" },
        ].map((k) => (
          <div key={k.label} className={`rounded-xl p-3 ${k.color}`}>
            <div className="text-[9px] opacity-70 mb-1">{k.label}</div>
            <div className="text-sm font-bold">{k.val}</div>
            <div className="text-[9px] opacity-60">{k.sub}</div>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-white border border-slate-100 p-3 flex-1">
        <div className="text-[10px] font-semibold text-slate-600 mb-2">Top Districts by Growth</div>
        {[
          { name: "Chennai", pct: 92 },
          { name: "Coimbatore", pct: 78 },
          { name: "Madurai", pct: 65 },
          { name: "Trichy", pct: 58 },
        ].map((d) => (
          <div key={d.name} className="flex items-center gap-2 mb-2">
            <span className="text-[9px] w-14 text-slate-500">{d.name}</span>
            <div className="flex-1 h-1.5 bg-slate-100 rounded-full">
              <div className="h-full rounded-full bg-gradient-to-r from-blue-400 to-violet-400" style={{ width: `${d.pct}%` }} />
            </div>
            <span className="text-[9px] font-medium text-slate-700">{d.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function OperationsView() {
  return (
    <div className="flex-1 flex flex-col gap-3 p-4">
      <div className="rounded-xl bg-amber-50 border border-amber-200 p-3">
        <div className="text-[10px] font-bold text-amber-700 mb-2">⚠️ Needs Attention</div>
        {[
          { label: "Pending Approvals", val: "24", color: "text-amber-700" },
          { label: "SLA Breached", val: "7", color: "text-rose-700" },
          { label: "Verification Pending", val: "18", color: "text-blue-700" },
        ].map((item) => (
          <div key={item.label} className="flex justify-between items-center py-1.5 border-b border-amber-100 last:border-0">
            <span className="text-[10px] text-slate-600">{item.label}</span>
            <span className={`text-xs font-bold ${item.color}`}>{item.val}</span>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-white border border-slate-100 p-3 flex-1">
        <div className="text-[10px] font-semibold text-slate-600 mb-2">Approval Queue</div>
        {[
          { type: "New Supporter", name: "Senthil K.", time: "2m ago" },
          { type: "Leader Promo", name: "Meena R.", time: "8m ago" },
          { type: "Mission Proof", name: "Salem Team", time: "15m ago" },
        ].map((item) => (
          <div key={item.name} className="flex items-center gap-2 py-2 border-b border-slate-50 last:border-0">
            <div className="w-6 h-6 rounded-full bg-slate-200" />
            <div className="flex-1">
              <div className="text-[10px] font-medium text-slate-800">{item.name}</div>
              <div className="text-[9px] text-slate-500">{item.type}</div>
            </div>
            <div className="flex gap-1">
              <div className="text-[9px] px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-full">✓</div>
              <div className="text-[9px] px-1.5 py-0.5 bg-rose-100 text-rose-700 rounded-full">✗</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CommandCenter() {
  const [activePanel, setActivePanel] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const views = [<DashboardView key="d" />, <PeopleView key="p" />, <AnalyticsView key="a" />, <OperationsView key="o" />];

  return (
    <section id="command-center" className="py-20 md:py-32 bg-slate-900 relative overflow-hidden" ref={ref}>
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden md:block"
          >
            {/* Glow */}
            <div className="absolute -inset-4 bg-gradient-to-br from-blue-600/20 to-violet-600/20 rounded-3xl blur-2xl" />

            {/* Browser chrome */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 screen-shadow bg-slate-800">
              {/* Browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-700 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/60" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                </div>
                <div className="flex-1 mx-3 h-6 rounded-md bg-slate-600/60 flex items-center px-3">
                  <span className="text-xs text-slate-400">movement-os.app/admin</span>
                </div>
              </div>

              {/* App layout */}
              <div className="flex" style={{ height: 420 }}>
                {/* Sidebar */}
                <div className="w-36 bg-slate-900 flex flex-col py-4 px-3 gap-1">
                  <div className="flex items-center gap-2 mb-4 px-2">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600" />
                    <span className="text-white text-xs font-bold">Movement App</span>
                  </div>
                  {PANELS.map((p, i) => (
                    <button
                      key={p.label}
                      onClick={() => setActivePanel(i)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-left transition-all ${
                        i === activePanel
                          ? "bg-blue-600 text-white"
                          : "text-slate-400 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <p.Icon size={12} weight="regular" />
                      {p.label}
                    </button>
                  ))}
                </div>

                {/* Main panel */}
                <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
                  <div className="px-4 py-3 bg-white border-b border-slate-100 flex items-center justify-between">
                    <div className="text-sm font-bold text-slate-800">{PANELS[activePanel].label}</div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-violet-400" />
                    </div>
                  </div>
                  <motion.div
                    key={activePanel}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex-1 flex flex-col overflow-hidden"
                  >
                    {views[activePanel]}
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Floating alert badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 glass-dark rounded-2xl px-3 py-2 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-xs font-semibold text-white">7 SLA alerts</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: copy */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-900/40 border border-blue-700/40 text-blue-300 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              Command Center
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Total organizational
              <span className="block gradient-text">intelligence</span>
            </h2>

            <p className="mt-6 text-lg text-slate-400 leading-relaxed">
              The admin dashboard gives your leadership team a real-time command view of the entire movement — from state-level analytics to individual supporter approvals.
            </p>

            <div className="mt-10 space-y-4">
              {[
                {
                  Icon: MapTrifold,
                  title: "District Heat Map",
                  desc: "Interactive district map with drill-down. Color-code by supporter count, missions, or people helped.",
                },
                {
                  Icon: TrendUp,
                  title: "Growth Analytics",
                  desc: "Month-over-month cohort analysis, retention rates, and 1.2M year-end projections.",
                },
                {
                  Icon: CheckCircle,
                  title: "Unified Approvals Queue",
                  desc: "One place for supporter approvals, leader promotions, mission verifications, and SLA breach alerts.",
                },
                {
                  Icon: Trophy,
                  title: "Impact Leaderboard",
                  desc: "Gamified contribution points that rank leaders and volunteers — driving accountability and motivation.",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                  className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center flex-shrink-0">
                    <item.Icon size={20} weight="duotone" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{item.title}</div>
                    <div className="text-sm text-slate-400 mt-1">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
