"use client";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { DeviceMobile, Users, Bank, ChartBar, Target, Link, FolderOpen, ShieldCheck, TrendUp } from "@phosphor-icons/react";

const LAYERS = [
  {
    label: "Supporters & Citizens",
    sublabel: "Feed · Events · Reels · Missions",
    color: "bg-blue-100 border-blue-200 text-blue-800",
    Icon: DeviceMobile,
    z: 0,
  },
  {
    label: "Squad & Cluster Layer",
    sublabel: "Local organizing, field coordination",
    color: "bg-emerald-100 border-emerald-200 text-emerald-800",
    Icon: Users,
    z: 1,
  },
  {
    label: "Constituency Management",
    sublabel: "Leadership tracking, approvals, missions",
    color: "bg-violet-100 border-violet-200 text-violet-800",
    Icon: Bank,
    z: 2,
  },
  {
    label: "District Command Center",
    sublabel: "District analytics, heat maps, SLA",
    color: "bg-amber-100 border-amber-200 text-amber-800",
    Icon: ChartBar,
    z: 3,
  },
  {
    label: "State Leadership",
    sublabel: "Full intelligence, decisions, projection",
    color: "bg-rose-100 border-rose-200 text-rose-800",
    Icon: Target,
    z: 4,
  },
];

const ECOSYSTEM = [
  {
    title: "Zoho CRM",
    desc: "Supporter records, designations, and organizational data synced in real time.",
    Icon: Link,
    color: "bg-blue-50 border-blue-100",
  },
  {
    title: "Zoho File Storage",
    desc: "Media uploads — post images, reel videos, mission proof photos — stored securely.",
    Icon: FolderOpen,
    color: "bg-violet-50 border-violet-100",
  },
  {
    title: "OAuth 2.0 Auth",
    desc: "Secure single sign-on for all users across the movement hierarchy.",
    Icon: ShieldCheck,
    color: "bg-emerald-50 border-emerald-100",
  },
  {
    title: "Recharts Analytics",
    desc: "Beautiful, interactive charts for growth, retention, and mission metrics.",
    Icon: TrendUp,
    color: "bg-amber-50 border-amber-100",
  },
];

export default function ExplodedView() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section className="py-20 md:py-32 overflow-hidden relative bg-white" ref={ref}>
      {/* Background */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/3 left-0 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-violet-100/40 rounded-full blur-3xl" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-50 border border-violet-100 text-violet-700 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-violet-500" />
            Architecture
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
            An exploded view of your
            <span className="block gradient-text">movement stack</span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            From grassroots supporters to state leadership — every layer of your organization has
            purpose-built tools, connected into a unified intelligence system.
          </p>
        </motion.div>

        {/* Isometric layer stack */}
        <div className="flex justify-center mb-16 md:mb-24">
          <div className="relative flex flex-col items-center w-full md:w-auto" style={{ perspective: "1000px" }}>
            {LAYERS.map((layer, i) => (
              <motion.div
                key={layer.label}
                initial={{ opacity: 0, y: 40, rotateX: 20 }}
                animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.03, z: 20 }}
                className={`relative flex items-center gap-4 px-4 md:px-6 py-4 rounded-2xl border-2 ${layer.color} shadow-md cursor-default`}
                style={{
                  width: `min(100%, ${560 - i * 48}px)`,
                  marginTop: i === 0 ? 0 : -8,
                  zIndex: LAYERS.length - i,
                  boxShadow: `0 ${4 + i * 2}px ${16 + i * 8}px rgba(0,0,0,${0.04 + i * 0.015})`,
                }}
              >
                {/* Left icon */}
                <div className="w-10 h-10 rounded-xl bg-white/70 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <layer.Icon size={20} weight="duotone" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{layer.label}</div>
                  <div className="text-xs opacity-60 mt-0.5">{layer.sublabel}</div>
                </div>
                {/* Layer indicator */}
                <div className="text-xs opacity-40 font-mono">L{i + 1}</div>
              </motion.div>
            ))}

            {/* Connector lines */}
            <div className="absolute left-8 top-14 bottom-14 w-px border-l-2 border-dashed border-slate-200" />
          </div>
        </div>

        {/* Ecosystem grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-slate-900">Built on a trusted ecosystem</h3>
            <p className="mt-2 text-slate-500 text-sm">Movement App integrates with enterprise-grade infrastructure from day one.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {ECOSYSTEM.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + i * 0.08 }}
                whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(59,130,246,0.12)" }}
                className={`bento-card rounded-2xl border p-5 ${item.color} transition-all cursor-default`}
              >
                <item.Icon size={24} weight="duotone" className="mb-3" />
                <div className="text-sm font-bold text-slate-800">{item.title}</div>
                <div className="text-xs text-slate-500 mt-1.5 leading-relaxed">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
