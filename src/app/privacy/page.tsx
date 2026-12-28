import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | VORTEX FYD",
  description:
    "VORTEX FYDが提供するモバイルアプリケーションおよびWebサイトのプライバシーポリシーです。",
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </p>
          <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight mb-4">
            プライバシーポリシー
          </h1>
          <p className="text-sm text-foreground/60">
            制定日：2026年12月5日 ／ 事業者：VORTEX FYD
          </p>
        </header>

        <div className="space-y-8 text-sm md:text-base leading-relaxed text-foreground/80">
          <section className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/5 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              1. 適用範囲
            </h2>
            <p>
              本プライバシーポリシー（以下「本ポリシー」）は、VORTEX FYD（代表：田中 嗣朗、以下「当方」）が提供するすべてのモバイルアプリケーション（ObeTrack、TsuShinMemo、FlyerCal、VORTEX_CLIPPER 2、quick_voice_memo、PlateCost、AwesomeTap、ARSS その他 VORTEX FYD が提供するすべてのアプリを含みます。以下「本アプリ」）および Web サイト（
              <a
                href="https://vortex-fyd.com/"
                className="text-gold underline decoration-gold/40 hover:text-gold-light"
              >
                https://vortex-fyd.com/
              </a>
              、以下「本サイト」）における利用者情報の取り扱いを定めるものです。
            </p>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/5 space-y-4">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              2. 取得する情報と利用目的
            </h2>
            <p>
              当方は、本アプリおよび本サイトの提供・維持・改善にあたり、以下の情報を必要な範囲で取り扱うことがあります。
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/75">
              <li>
                <span className="text-foreground font-medium">
                  ユーザーがアプリ内で入力・録音・保存するデータ：
                </span>
                メモ、学習記録、音声データ、設定情報など。これらは機能提供のために利用され、原則としてユーザーの端末内またはユーザーが選択した保存先にて管理されます。
              </li>
              <li>
                <span className="text-foreground font-medium">
                  AI 機能・外部連携機能の利用に伴う送信データ：
                </span>
                文字起こし、要約、翻訳、外部サービス連携等の機能を利用する場合、ユーザー自身の操作に基づき入力テキストや音声データ等を外部 API または連携先サービスへ送信し、応答生成および連携処理のために利用します。
              </li>
              <li>
                <span className="text-foreground font-medium">
                  FlyerCal におけるカメラ画像および Google Drive API（drive.file）の取り扱い：
                </span>
                FlyerCal はチラシ・案内状の文字認識（OCR）をすべて端末内（オンデバイス）で完結させ、開発者サーバーへ画像や認識テキストを送信・保存しません。Google Drive 連携を有効にした場合に限り、ユーザーの明示的な許可のもと非機密スコープ（drive.file）を用いて、ユーザー自身の Google ドライブ（FlyerCal フォルダ）へ該当画像のみを保存し、カレンダー予定から参照できるリンクを取得します。Google API から取得したデータの利用は Google API Services User Data Policy（Limited Use 要件を含む）を遵守します。
              </li>
              <li>
                <span className="text-foreground font-medium">
                  クラッシュログ・診断情報：
                </span>
                該当アプリにおいて、不具合の調査、安定性および品質向上のため、個人を特定しない範囲のエラーログや動作環境情報を取得する場合があります。
              </li>
              <li>
                <span className="text-foreground font-medium">
                  お問い合わせ時に提供される情報：
                </span>
                メールアドレス、氏名、お問い合わせ内容など。お問い合わせへの返信およびサポート対応のために利用します。
              </li>
            </ul>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/5 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              3. 第三者提供および外部サービス
            </h2>
            <p>
              当方は、利用者の個人情報を第三者に販売、貸与、または不当に開示・提供することはありません。ただし、以下の場合を除きます。
            </p>
            <ul className="list-disc pl-6 space-y-2 text-foreground/75">
              <li>法令に基づく開示請求があった場合</li>
              <li>利用者の事前の同意がある場合</li>
              <li>
                Google Play 開発者サービス、AI API、クラウド同期・外部連携サービスなど、利用者が明示的に有効化・利用する外部サービスの機能提供に必要な範囲でデータを送信する場合
              </li>
            </ul>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/5 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              4. データの管理および削除方法
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-foreground/75">
              <li>
                <span className="text-foreground font-medium">端末内データ：</span>
                本アプリ内の削除操作、または端末からのアンインストールにより、端末内に保存されたデータを削除できます。
              </li>
              <li>
                <span className="text-foreground font-medium">
                  お問い合わせ情報・サーバー側データ等の削除請求：
                </span>
                当方が保有するデータの開示、訂正、または削除をご希望の場合は、下記お問い合わせ窓口（
                <a
                  href="mailto:vortex.fyd14@gmail.com"
                  className="text-gold underline decoration-gold/40 hover:text-gold-light"
                >
                  vortex.fyd14@gmail.com
                </a>
                ）までご連絡ください。本人確認のうえ、合理的な期間内に対応いたします。
              </li>
            </ul>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/5 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              5. 子どものプライバシー
            </h2>
            <p>
              当方は、13歳未満の子どもから意図的に個人情報を収集することはありません。万が一、保護者の同意なく13歳未満の子どもから個人情報が提供されたことが判明した場合は、速やかに削除いたします。
            </p>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/5 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              6. 安全管理措置および本ポリシーの改定
            </h2>
            <p>
              当方は、取り扱う情報の漏えい、滅失または毀損の防止その他の安全管理のため、適切な技術的・組織的措置を講じます。また、法令の改正やサービス内容の変更等に応じて本ポリシーを改定することがあり、重要な変更がある場合は本ページに掲載してお知らせします。
            </p>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/5 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              7. 事業者情報・お問い合わせ窓口
            </h2>
            <dl className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-4 text-foreground/80">
              <dt className="text-foreground/50">事業者名（屋号）</dt>
              <dd className="font-medium">VORTEX FYD</dd>
              <dt className="text-foreground/50">代表者</dt>
              <dd>田中 嗣朗（Tsuguro Tanaka）</dd>
              <dt className="text-foreground/50">所在地</dt>
              <dd>
                〒150-0043 東京都渋谷区道玄坂1-10-8 渋谷道玄坂東急ビル2F-C
                <br />
                <span className="text-xs text-foreground/50">
                  2F-C Shibuya Dogenzaka Tokyu Building, 1-10-8 Dogenzaka, Shibuya-ku, Tokyo 150-0043, Japan
                </span>
              </dd>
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

          <section className="p-6 md:p-8 rounded-2xl border border-gold/30 bg-white/5 space-y-4">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              English Summary (For Google Play &amp; Global Users)
            </h2>
            <div className="space-y-3 text-sm text-foreground/75">
              <p>
                <strong className="text-foreground">Developer / Operator:</strong>{" "}
                VORTEX FYD (Representative: Tsuguro Tanaka), 2F-C Shibuya Dogenzaka Tokyu Building, 1-10-8 Dogenzaka, Shibuya-ku, Tokyo 150-0043, Japan.
              </p>
              <p>
                <strong className="text-foreground">Scope:</strong> This Privacy Policy applies to all mobile applications provided by VORTEX FYD (including ObeTrack, TsuShinMemo, FlyerCal, VORTEX_CLIPPER 2, quick_voice_memo, PlateCost, AwesomeTap, ARSS, and other apps published under VORTEX FYD) and https://vortex-fyd.com/.
              </p>
              <p>
                <strong className="text-foreground">Data Collection &amp; Purpose:</strong>{" "}
                User-created content (notes, study logs, audio recordings) is primarily stored locally on your device or in your chosen storage to deliver app functionality. When you explicitly trigger AI or external sync features, the relevant input is transmitted to the respective API or integrated service solely to perform the requested action. In FlyerCal, optical character recognition (OCR) runs strictly on-device without transmitting images to developer servers; when you opt in to Google Drive sync, only the limited-access drive.file scope is used to upload flyer photos to your own Google Drive, in compliance with Google API Services User Data Policy (including Limited Use requirements). Crash/diagnostic logs (where applicable) and support inquiry details (email address and message) are used only for app stability and user support.
              </p>
              <p>
                <strong className="text-foreground">No Sale of Personal Data:</strong>{" "}
                VORTEX FYD does not sell personal data to third parties. Data is never shared except as required by law or when necessary to fulfill user-initiated third-party integrations (such as Google Play services, AI APIs, or cloud sync).
              </p>
              <p>
                <strong className="text-foreground">Data Deletion &amp; Contact:</strong>{" "}
                Local app data can be removed via in-app deletion controls or by uninstalling the app. For deletion requests regarding support correspondence or any server-side data, please contact{" "}
                <a
                  href="mailto:vortex.fyd14@gmail.com"
                  className="text-gold underline decoration-gold/40 hover:text-gold-light"
                >
                  vortex.fyd14@gmail.com
                </a>
                .
              </p>
              <p>
                <strong className="text-foreground">Children&apos;s Privacy:</strong>{" "}
                We do not knowingly collect personal information from children under 13.
              </p>
              <p className="text-xs text-foreground/50">
                Effective Date: December 5, 2026
              </p>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
