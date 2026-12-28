"use client";

import { motion } from "framer-motion";
import { HeartPulse, CheckCircle2 } from "lucide-react";

import { SITE_CONTENT } from "@/constants/content";

export default function VisionSection() {
  const { label, badge, title, subtitle, description, points } =
    SITE_CONTENT.visionSection;

  return (
    <section
      id="vision"
      className="py-28 px-6 bg-[#070d1a]/80 relative overflow-hidden border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-sm uppercase tracking-[0.3em] text-gold mb-4 font-medium">
            {label}
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="p-8 md:p-12 rounded-3xl bg-[#131f35]/95 border border-gold/50 shadow-[0_12px_40px_rgba(0,0,0,0.55)] ring-1 ring-inset ring-gold/15 relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-gold/10 blur-[90px] rounded-full pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-start gap-8 relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
              <HeartPulse className="w-8 h-8 text-gold" />
            </div>

            <div className="flex-1">
              <div className="inline-flex items-center px-3 py-1 rounded-full border border-gold/40 bg-gold/10 text-gold text-[11px] font-bold tracking-widest uppercase mb-4">
                {badge}
              </div>

              <h3 className="text-3xl md:text-4xl font-serif font-bold tracking-tight mb-2">
                {title}
              </h3>
              <p className="text-gold/90 font-medium mb-6">{subtitle}</p>
              <p className="text-slate-200/90 text-sm md:text-base leading-relaxed font-light mb-8">
                {description}
              </p>

              <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 p-4 rounded-xl bg-[#1b2a44]/85 border border-slate-400/35 text-sm text-slate-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
