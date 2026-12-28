import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "App Support | VORTEX FYD",
  description:
    "VORTEX FYD が提供するモバイルアプリケーションのサポート窓口・不具合報告・医療免責事項のご案内です。",
};

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-gold/30 selection:text-gold">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold hover:text-gold-light transition-colors"
          >
            ← Back to Home
          </Link>
        </div>

        <header className="mb-12 border-b border-white/10 pb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3 font-medium">
            App Support
          </p>
          <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight mb-4">
            サポート・医療免責事項
          </h1>
          <p className="text-sm text-foreground/60">
            VORTEX FYD 提供アプリケーションのお問い合わせ・技術サポート窓口です。
          </p>
        </header>

        <div className="space-y-8 text-sm md:text-base leading-relaxed text-foreground/80">
          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-4">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              1. お問い合わせ窓口
            </h2>
            <p>
              アプリの使い方、ご要望、不具合報告、その他ご相談は以下のメールアドレスまでお送りください。
            </p>
            <div className="p-5 rounded-xl bg-[#18253d]/85 border border-slate-400/35 space-y-2 text-sm">
              <p>
                <span className="text-foreground/50">メールアドレス：</span>
                <a
                  href="mailto:vortex.fyd14@gmail.com"
                  className="text-gold underline decoration-gold/40 hover:text-gold-light font-medium"
                >
                  vortex.fyd14@gmail.com
                </a>
              </p>
              <p>
                <span className="text-foreground/50">事業者：</span>VORTEX FYD（代表：田中 嗣朗）
              </p>
              <p className="text-xs text-foreground/55">
                ※通常 2〜5 営業日を目安に返信いたします。
              </p>
            </div>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              2. 不具合報告時にお知らせいただきたい情報
            </h2>
            <p>迅速な原因調査のため、可能な範囲で以下をご記入ください。</p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/75">
              <li>対象アプリ名（例：FlyerCal、ObeTrack、TsuShinMemo など）</li>
              <li>ご利用端末の機種名および OS バージョン（例：Android 15）</li>
              <li>発生している事象と再現手順（エラーメッセージやスクリーンショット等）</li>
            </ul>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-gold/55 bg-[#131f35]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              3. 医療・ヘルスケア系アプリに関する重要な免責事項
            </h2>
            <p>
              当方が開発・提供する <strong>ObeTrack、TsuShinMemo（通診メモ）、ARSS</strong> その他の医療・ヘルスケア関連アプリは、日々の記録管理・情報整理・セルフケアを補助するためのツールです。
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/75">
              <li>医療機器ではなく、疾患の診断・治療・予防を目的とするものではありません。</li>
              <li>アプリ内の表示内容・要約・分析結果は、医師による専門的な診察や助言に代わるものではありません。</li>
              <li>体調不良や緊急の症状がある場合、また治療方針や服薬の変更を判断する際は、必ず医療機関または担当医師にご相談ください。</li>
            </ul>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              4. 関連ポリシー・ご案内
            </h2>
            <div className="flex flex-wrap gap-4 pt-1 text-sm">
              <Link
                href="/privacy"
                className="px-4 py-2 rounded-xl border border-slate-400/35 bg-[#18253d]/85 hover:border-gold/65 hover:text-gold transition-colors"
              >
                プライバシーポリシー
              </Link>
              <Link
                href="/data-deletion"
                className="px-4 py-2 rounded-xl border border-slate-400/35 bg-[#18253d]/85 hover:border-gold/65 hover:text-gold transition-colors"
              >
                データ削除のご案内
              </Link>
              <Link
                href="/terms"
                className="px-4 py-2 rounded-xl border border-slate-400/35 bg-[#18253d]/85 hover:border-gold/65 hover:text-gold transition-colors"
              >
                利用規約
              </Link>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
