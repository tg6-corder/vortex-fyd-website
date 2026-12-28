import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | VORTEX FYD",
  description:
    "VORTEX FYDが提供するモバイルアプリケーションおよびWebサイトの利用規約です。",
};

export default function TermsOfServicePage() {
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
            Terms of Service
          </p>
          <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight mb-4">
            利用規約
          </h1>
          <p className="text-sm text-foreground/60">
            制定日：2026年12月5日 ／ 事業者：VORTEX FYD
          </p>
        </header>

        <div className="space-y-8 text-sm md:text-base leading-relaxed text-foreground/80">
          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              1. 適用
            </h2>
            <p>
              本利用規約（以下「本規約」）は、VORTEX FYD（代表：田中 嗣朗、以下「当方」）が提供するすべてのモバイルアプリケーション（ObeTrack、TsuShinMemo、FlyerCal、VORTEX_CLIPPER 2、quick_voice_memo、PlateCost、AwesomeTap、ARSS その他 VORTEX FYD が提供するすべてのアプリを含みます。以下「本サービス」）および Web サイト（
              <a
                href="https://vortex-fyd.com/"
                className="text-gold underline decoration-gold/40 hover:text-gold-light"
              >
                https://vortex-fyd.com/
              </a>
              ）の利用条件を定めるものです。利用者は、本サービスを利用することにより本規約に同意したものとみなされます。
            </p>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              2. 禁止事項
            </h2>
            <p>利用者は、本サービスの利用にあたり、以下の行為を行ってはなりません。</p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/75">
              <li>法令または公序良俗に違反する行為</li>
              <li>当方または第三者の知的財産権、プライバシー、信用その他の権利を侵害する行為</li>
              <li>本サービスの運営を妨害し、または不正アクセス・リバースエンジニアリング等を試みる行為</li>
              <li>本サービスを違法または不正な目的で利用する行為</li>
            </ul>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              3. 知的財産権
            </h2>
            <p>
              本サービスおよび本サイトに関するプログラム、デザイン、ロゴ、文章、画像等の著作権およびその他の知的財産権は、当方または正当な権利者に帰属します。利用者がアプリ内で作成したメモ等のデータに関する権利は利用者に帰属します。
            </p>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              4. 免責事項（AI 出力およびアプリ利用）
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/75">
              <li>
                当方は、本サービスに事実上または法律上の瑕疵がないこと（安全性、信頼性、正確性、完全性、特定目的への適合性を含みます）を明示的にも黙示的にも保証しません。
              </li>
              <li>
                本サービスが提供する AI による生成結果・要約・翻訳・分析情報、ならびに投資メモ・学習・健康関連の記録機能は、情報整理や自己管理の補助を目的とするものであり、投資助言、医療診断・治療、その他専門的判断の代替となるものではありません。利用者は自己の責任において本サービスを利用するものとします。
              </li>
              <li>
                当方の故意または重過失による場合を除き、本サービスの利用または利用不能により利用者に生じた損害について、当方は一切の責任を負いません。
              </li>
            </ul>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              5. サービスの変更・終了および規約の変更
            </h2>
            <p>
              当方は、利用者への事前の通知なく本サービスの内容を変更、一時停止、または提供を終了することがあります。また、必要と判断した場合には本規約を改定できるものとし、改定後の規約は本ページに掲載した時点から効力を生じるものとします。
            </p>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              6. 準拠法および管轄
            </h2>
            <p>
              本規約の解釈にあたっては日本法を準拠法とし、本サービスに関して当方と利用者との間で紛争が生じた場合には、東京地方裁判所を第一審の専属的合意管轄裁判所とします。
            </p>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              7. 事業者情報・お問い合わせ
            </h2>
            <p>
              本規約に関するお問い合わせは、以下の窓口までご連絡ください。
            </p>
            <dl className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-4 text-foreground/80">
              <dt className="text-foreground/50">事業者名（屋号）</dt>
              <dd className="font-medium">VORTEX FYD</dd>
              <dt className="text-foreground/50">代表者</dt>
              <dd>田中 嗣朗（Tsuguro Tanaka）</dd>
              <dt className="text-foreground/50">所在地</dt>
              <dd>〒150-0043 東京都渋谷区道玄坂1-10-8 渋谷道玄坂東急ビル2F-C</dd>
              <dt className="text-foreground/50">お問い合わせ</dt>
              <dd>
                <a
                  href="mailto:vortex.fyd14@gmail.com"
                  className="text-gold underline decoration-gold/40 hover:text-gold-light"
                >
                  vortex.fyd14@gmail.com
                </a>
              </dd>
            </dl>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
