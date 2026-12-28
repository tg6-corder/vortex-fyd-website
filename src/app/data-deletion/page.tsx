import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Account & Data Deletion | VORTEX FYD",
  description:
    "VORTEX FYD が提供するモバイルアプリケーションにおけるデータ削除および外部連携解除のご案内です。",
};

export default function DataDeletionPage() {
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
            Data Deletion
          </p>
          <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight mb-4">
            データ削除・連携解除のご案内
          </h1>
          <p className="text-sm text-foreground/60">
            最終更新日：2026年12月28日 ／ 対象：VORTEX FYD 提供の全アプリ（ObeTrack、TsuShinMemo、FlyerCal、VORTEX_CLIPPER 2、quick_voice_memo、PlateCost、AwesomeTap、ARSS 等）
          </p>
        </header>

        <div className="space-y-8 text-sm md:text-base leading-relaxed text-foreground/80">
          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              1. 端末内に保存されたデータの削除方法
            </h2>
            <p>
              当方のアプリは、原則としてユーザーの記録・設定・音声メモ等をユーザー自身の端末内にローカル保存します。以下の操作でいつでも即時に削除できます。
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/75">
              <li>各アプリ内の削除機能から個別の記録・データを削除する</li>
              <li>Android の「設定」→「アプリ」→ 該当アプリ →「ストレージとキャッシュ」→「ストレージを削除」を実行する</li>
              <li>該当アプリを端末からアンインストールする（端末内のアプリデータがすべて消去されます）</li>
            </ul>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              2. 外部サービス連携（OAuth）の解除方法
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/75">
              <li>
                <span className="text-foreground font-medium">
                  Google Drive 連携（FlyerCal / drive.file）：
                </span>
                Google アカウントの「セキュリティ」→「サードパーティ製のアプリとサービス」から FlyerCal のアクセス権をいつでも取り消せます。Google ドライブ内の「FlyerCal」フォルダに保存された画像は、ユーザーご自身の Google ドライブから削除できます。
              </li>
              <li>
                <span className="text-foreground font-medium">
                  Notion 連携（VORTEX_CLIPPER 2）：
                </span>
                Notion の「設定」→「コネクト」から該当インテグレーションへのアクセス権をいつでも解除できます。
              </li>
            </ul>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-4">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              3. 開発者へのデータ削除リクエスト方法
            </h2>
            <p>
              お問い合わせメール履歴や、万が一サーバー側に一時保持されたデータがある場合の削除をご希望の方は、下記窓口宛にメールでご連絡ください。
            </p>
            <div className="p-5 rounded-xl bg-[#18253d]/85 border border-slate-400/35 space-y-2 text-sm">
              <p>
                <span className="text-foreground/50">送信先：</span>
                <a
                  href="mailto:vortex.fyd14@gmail.com?subject=%E3%83%87%E3%83%BC%E3%82%BF%E5%89%8A%E9%99%A4%E4%BE%9D%E9%A0%BC"
                  className="text-gold underline decoration-gold/40 hover:text-gold-light font-medium"
                >
                  vortex.fyd14@gmail.com
                </a>
              </p>
              <p>
                <span className="text-foreground/50">件名：</span>データ削除依頼
              </p>
              <p>
                <span className="text-foreground/50">本文に記載いただく内容：</span>
                対象アプリ名、ご連絡用メールアドレス、削除をご希望されるデータの詳細
              </p>
            </div>
            <p className="text-sm text-foreground/70">
              ご本人確認のうえ、原則として受領から <strong>14日以内</strong> に対象データを削除し、完了のご連絡をお送りします。
            </p>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              4. 削除対象と保持期間について
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/75">
              <li>
                <span className="text-foreground font-medium">削除されるデータ：</span>
                お問い合わせ時にいただいたメールアドレス・本文、および当方側で保有する関連サポート記録。
              </li>
              <li>
                <span className="text-foreground font-medium">保持される場合があるデータ：</span>
                法令上の保存義務がある場合や、不正利用防止・紛争対応のため最小限の保持が必要な場合に限り、法定期間または必要な期間のみ厳重に保管し、期間経過後に削除します。
              </li>
            </ul>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-gold/55 bg-[#131f35]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              English Summary (Google Play Data Deletion Policy)
            </h2>
            <div className="space-y-2 text-sm text-foreground/75">
              <p>
                Most data created in VORTEX FYD apps (ObeTrack, TsuShinMemo, FlyerCal, VORTEX_CLIPPER 2, quick_voice_memo, PlateCost, AwesomeTap, ARSS) is stored locally on your device. You can delete it immediately via in-app controls, clearing app storage in Android settings, or uninstalling the app.
              </p>
              <p>
                Third-party OAuth connections (such as Google Drive <code>drive.file</code> for FlyerCal or Notion for VORTEX_CLIPPER 2) can be revoked at any time from your Google Account or Notion integration settings.
              </p>
              <p>
                To request deletion of any support correspondence or server-side records held by VORTEX FYD, email{" "}
                <a
                  href="mailto:vortex.fyd14@gmail.com"
                  className="text-gold underline decoration-gold/40 hover:text-gold-light"
                >
                  vortex.fyd14@gmail.com
                </a>{" "}
                with the subject &quot;Data Deletion Request&quot; and include the app name and your contact email. Verified requests are processed within 14 days unless retention is required by law.
              </p>
            </div>
          </section>

          <div className="flex flex-wrap gap-4 pt-2 text-sm">
            <Link
              href="/privacy"
              className="text-gold underline decoration-gold/40 hover:text-gold-light"
            >
              プライバシーポリシーを見る →
            </Link>
            <Link
              href="/support"
              className="text-gold underline decoration-gold/40 hover:text-gold-light"
            >
              サポート・医療免責を見る →
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
