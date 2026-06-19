"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Users, CheckCircle, Bank, Heart } from "@phosphor-icons/react";

function CountUp({ to, suffix = "", duration = 2000 }: { to: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * to));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const TESTIMONIALS = [
  {
    quote:
      "Movement App gave us complete visibility across all 38 districts. We went from flying blind to having real-time data on every constituency in weeks.",
    name: "Constituency Head",
    location: "Chennai District",
    avatar: "CH",
    color: "from-blue-400 to-violet-400",
  },
  {
    quote:
      "The Impact points system transformed how our volunteers think about participation. Everyone wants to climb the leaderboard — and that means more missions completed.",
    name: "District Secretary",
    location: "Coimbatore",
    avatar: "DS",
    color: "from-emerald-400 to-teal-400",
  },
  {
    quote:
      "The movement app's social feed and reels feature made our movement feel alive. Supporters share mission clips, rally moments — it's like a private social network for our people.",
    name: "State Coordinator",
    location: "South India",
    avatar: "SC",
    color: "from-rose-400 to-pink-400",
  },
];

export default function ImpactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  return (
    <section id="impact" className="py-20 md:py-32 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #f0f7ff 0%, #faf5ff 50%, #f0fdf4 100%)" }} ref={sectionRef}>
      {/* Parallax orbs */}
      <motion.div style={{ y: parallaxY }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-violet-200/30 rounded-full blur-3xl" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Real Impact
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
            Numbers that tell the
            <span className="block gradient-text">story of a movement</span>
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-24">
          {[
            { value: 482341, suffix: "+", label: "Supporters Enrolled", Icon: Users, color: "text-blue-600", bg: "bg-blue-50 border-blue-100" },
            { value: 50000, suffix: "+", label: "Missions Completed", Icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-100" },
            { value: 234, suffix: "", label: "Constituencies Active", Icon: Bank, color: "text-violet-600", bg: "bg-violet-50 border-violet-100" },
            { value: 98, suffix: "%", label: "Help Request Resolution", Icon: Heart, color: "text-rose-600", bg: "bg-rose-50 border-rose-100" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, boxShadow: "0 20px 60px rgba(59,130,246,0.12)" }}
              className={`rounded-3xl border p-4 md:p-6 ${stat.bg} transition-all cursor-default`}
            >
              <stat.Icon size={28} weight="duotone" className="mb-3" />
              <div className={`text-2xl md:text-3xl lg:text-4xl font-bold ${stat.color}`}>
                <CountUp to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-slate-600 mt-2 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
              whileHover={{ y: -4 }}
              className="glass rounded-3xl p-6 shadow-sm border border-white/80 transition-all cursor-default"
            >
              {/* Quote mark */}
              <div className="text-4xl text-blue-200 font-serif leading-none mb-4">&ldquo;</div>
              <p className="text-slate-700 text-sm leading-relaxed mb-6">{t.quote}</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-800">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
