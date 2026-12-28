"use client";

import Link from "next/link";
import { SITE_CONTENT } from "@/constants/content";
import { motion } from "framer-motion";
import {
  Activity,
  Bookmark,
  Brain,
  Calendar,
  Mic,
  Smartphone,
  Stethoscope,
  Utensils,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  activity: Activity,
  stethoscope: Stethoscope,
  brain: Brain,
  calendar: Calendar,
  bookmark: Bookmark,
  mic: Mic,
  utensils: Utensils,
  smartphone: Smartphone,
};

export default function AppSection() {
  return (
    <section
      id="apps"
      className="py-32 px-6 bg-[#070d1a]/80 border-t border-white/10 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-20">
          <h2 className="text-sm uppercase tracking-[0.3em] text-gold mb-4 font-medium">
            {SITE_CONTENT.appSection.label}
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold tracking-tight mb-6">
            {SITE_CONTENT.appSection.title}
          </h3>
          <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-300 font-light leading-relaxed mb-8">
            {SITE_CONTENT.appSection.description}
          </p>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
        </div>

        <div className="space-y-20">
          {SITE_CONTENT.appSection.categories.map((category) => (
            <div key={category.id}>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-8 pb-4 border-b border-slate-500/35">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-gold/80 font-medium mb-1">
                    {category.label}
                  </p>
                  <h4 className="text-2xl md:text-3xl font-serif font-bold tracking-tight">
                    {category.title}
                  </h4>
                </div>
                <span className="text-xs text-slate-400 tracking-widest uppercase">
                  {category.apps.length} Projects
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.apps.map((app, index) => {
                  const Icon = ICON_MAP[app.icon] ?? Activity;
                  return (
                    <motion.div
                      key={app.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 }}
                      viewport={{ once: true }}
                      className="group p-8 rounded-2xl bg-[#111b2e]/95 border border-slate-400/35 shadow-[0_10px_30px_rgba(0,0,0,0.48)] ring-1 ring-inset ring-white/10 hover:border-gold/70 hover:bg-[#17243d] transition-all duration-500 relative flex flex-col items-start text-left"
                    >
                      <div className="absolute top-5 right-5">
                        <span className="text-[10px] font-bold tracking-widest text-gold border border-gold/40 bg-gold/5 px-2.5 py-0.5 rounded-full">
                          {app.status}
                        </span>
                      </div>

                      <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                        <Icon className="w-6 h-6 text-gold" />
                      </div>

                      <h5 className="text-xl font-bold mb-3 tracking-tight pr-14">
                        {app.title}
                      </h5>
                      <p className="text-slate-300 text-sm leading-relaxed font-light mb-5">
                        {app.description}
                      </p>
                      <Link
                        href={`/privacy#${app.slug}`}
                        className="mt-auto text-xs text-gold/80 hover:text-gold underline decoration-gold/30 hover:decoration-gold transition-colors"
                      >
                        プライバシーポリシー
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 blur-[120px] rounded-full -z-10" />
    </section>
  );
}
