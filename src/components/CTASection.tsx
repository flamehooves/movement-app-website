"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Lock, Globe, Lightning, DeviceMobile } from "@phosphor-icons/react";

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="py-20 md:py-32 bg-slate-900 relative overflow-hidden" ref={ref}>
      {/* Animated gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-violet-950" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-violet-600/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-900/40 border border-blue-700/40 text-blue-300 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            Now onboarding political parties across India
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white leading-tight">
            Ready to run your
            <span className="block gradient-text">movement smarter?</span>
          </h2>

          <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Movement App is purpose-built for political leaders who want data, discipline, and deep
            community connections — not just another app. Request a private demo for your organization.
          </p>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 md:mt-12 glass-dark rounded-3xl p-5 md:p-8 text-left max-w-lg mx-auto"
          >
            <h3 className="text-lg font-semibold text-white mb-6">Request a Private Demo</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    placeholder="Ramesh Kumar"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Designation</label>
                  <input
                    type="text"
                    placeholder="District Secretary"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Political Party / Organization</label>
                <input
                  type="text"
                  placeholder="Your party or movement name"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Contact Number</label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Scale of your movement</label>
                <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all appearance-none">
                  <option value="" className="bg-slate-800">Select size</option>
                  <option value="small" className="bg-slate-800">Under 10,000 supporters</option>
                  <option value="medium" className="bg-slate-800">10,000 – 1,00,000</option>
                  <option value="large" className="bg-slate-800">1,00,000 – 10,00,000</option>
                  <option value="xlarge" className="bg-slate-800">10,00,000+</option>
                </select>
              </div>
              <button className="w-full py-4 rounded-2xl text-base font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-xl shadow-blue-900/30 hover:shadow-blue-800/50 hover:-translate-y-0.5 transition-all duration-200">
                Request Private Demo →
              </button>
              <p className="text-center text-xs text-slate-500">
                We&apos;ll reach out within 24 hours. No commitment required.
              </p>
            </div>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="mt-16 flex flex-wrap justify-center gap-6 text-slate-500 text-sm"
          >
            {[
              { key: "security", Icon: Lock, label: "Enterprise-grade security" },
              { key: "india", Icon: Globe, label: "Built for India" },
              { key: "zoho", Icon: Lightning, label: "Zoho-powered infrastructure" },
              { key: "mobile", Icon: DeviceMobile, label: "Mobile-first design" },
            ].map((item) => (
              <span key={item.key} className="flex items-center gap-1.5">
                <item.Icon size={16} weight="regular" />
                {item.label}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
