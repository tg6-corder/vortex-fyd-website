"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  ExternalLink,
  Languages,
  ListVideo,
  Stethoscope,
  Video,
} from "lucide-react";

import { SITE_CONTENT } from "@/constants/content";

export default function MediaSection() {
  const { label, title, description, note, youtube } =
    SITE_CONTENT.mediaSection;

  return (
    <section id="media" className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-sm uppercase tracking-[0.3em] text-gold mb-4 font-medium">
            {label}
          </h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold tracking-tight mb-6 whitespace-pre-line leading-tight">
            {title}
          </h3>
          <p className="text-base md:text-lg text-slate-300 font-light leading-relaxed mb-10">
            {description}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={note.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 bg-gold text-background font-bold rounded-full hover:bg-gold-light transition-all duration-300 shadow-lg shadow-gold/20"
            >
              <BookOpen className="w-4 h-4" />
              {note.button}
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
            <a
              href={youtube.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 bg-red-600/90 hover:bg-red-600 text-white font-medium rounded-full transition-colors duration-300"
            >
              <Video className="w-4 h-4" />
              {youtube.channelButton}
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 医療 note カード */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-[#111b2e]/95 border border-slate-400/35 shadow-[0_10px_30px_rgba(0,0,0,0.48)] ring-1 ring-inset ring-white/10 hover:border-gold/65 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-gold" />
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
                  {note.label}
                </span>
              </div>
              <h4 className="text-xl font-serif font-bold mb-3">
                {note.title}
              </h4>
              <p className="text-sm text-slate-300 font-light leading-relaxed mb-8">
                {note.description}
              </p>
            </div>

            <a
              href={note.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between px-5 py-3 rounded-xl bg-gold/10 border border-gold/30 text-gold hover:bg-gold hover:text-background font-medium text-sm transition-all duration-300"
            >
              <span>{note.button}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>

          {/* YouTube 医療系再生リスト */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-[#111b2e]/95 border border-slate-400/35 shadow-[0_10px_30px_rgba(0,0,0,0.48)] ring-1 ring-inset ring-white/10 hover:border-gold/65 transition-all duration-300 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-red-400" />
              </div>
              <span className="text-xs uppercase tracking-[0.2em] text-red-400 font-semibold">
                {youtube.medicalLabel}
              </span>
            </div>
            <h4 className="text-xl font-serif font-bold mb-5">
              {youtube.medicalTitle}
            </h4>
            <ul className="space-y-3 mt-auto">
              {youtube.medicalPlaylists.map((pl) => (
                <li key={pl.url}>
                  <a
                    href={pl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#18253d]/85 border border-slate-400/35 hover:border-red-400/70 hover:bg-[#1f2f4d] text-sm text-slate-100 hover:text-white transition-all duration-200"
                  >
                    <span className="flex items-center gap-2.5">
                      <ListVideo className="w-4 h-4 text-red-400 shrink-0" />
                      <span>{pl.title}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-foreground/40 group-hover:text-red-400 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* YouTube 英語系再生リスト */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-[#111b2e]/95 border border-slate-400/35 shadow-[0_10px_30px_rgba(0,0,0,0.48)] ring-1 ring-inset ring-white/10 hover:border-gold/65 transition-all duration-300 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                <Languages className="w-5 h-5 text-gold" />
              </div>
              <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
                {youtube.englishLabel}
              </span>
            </div>
            <h4 className="text-xl font-serif font-bold mb-5">
              {youtube.englishTitle}
            </h4>
            <ul className="space-y-3 mt-auto">
              {youtube.englishPlaylists.map((pl) => (
                <li key={pl.url}>
                  <a
                    href={pl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#18253d]/85 border border-slate-400/35 hover:border-gold/65 hover:bg-[#1f2f4d] text-sm text-slate-100 hover:text-white transition-all duration-200"
                  >
                    <span className="flex items-center gap-2.5">
                      <ListVideo className="w-4 h-4 text-gold shrink-0" />
                      <span>{pl.title}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-foreground/40 group-hover:text-gold shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
