import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | VORTEX FYD",
  description:
    "VORTEX FYDが提供するモバイルアプリケーションおよびWebサイトのプライバシーポリシーです。アプリ別のデータ取り扱い・権限・医療免責事項も掲載しています。",
};

const APP_DISCLOSURES = [
  {
    id: "obetrack",
    name: "ObeTrack",
    category: "医療・ヘルスケア系（開発中）",
    body: "体重・生活習慣・健康関連の記録データは原則としてユーザーの端末内ローカルに保存され、開発者サーバーへ無断で送信・収集することはありません。本アプリは健康管理・記録の補助を目的としたツールであり、医師による診断・治療・医療行為の代替となるものではありません（Medical Disclaimer）。",
    permissions: "通知（リマインダー設定時）等",
  },
  {
    id: "tsushinmemo",
    name: "TsuShinMemo（通診メモ）",
    category: "医療・ヘルスケア系（開発中）",
    body: "マイクおよび音声認識機能は、診察時の説明のメモ作成・要約補助のために使用します。音声データは原則として端末内／ブラウザ内で処理され、開発者サーバーへ永続保存することはありません。ユーザーが任意で外部 AI API キーを設定した場合に限り、ユーザー自身の操作に応じて要約対象テキストが外部 API へ送信されます。本アプリは情報整理の補助ツールであり、医療診断・治療の代替ではありません。",
    permissions: "マイク／音声認識",
  },
  {
    id: "arss",
    name: "ARSS",
    category: "医療・ヘルスケア系（開発中）",
    body: "オーディオ刺激やトレーニングに関する設定・履歴は端末内に保存され、開発者サーバーへ外部送信することはありません。本アプリは医療機器ではなく、疾患の診断・治療・予防を目的とするものではありません。",
    permissions: "オーディオ出力等",
  },
  {
    id: "flyercal",
    name: "FlyerCal",
    category: "ユーティリティ系（開発中）",
    body: "カメラ権限およびチラシ・案内状の文字認識（OCR）はすべて端末内（オンデバイス）で完結し、開発者サーバーへ画像や認識テキストを送信・保存しません。Google Drive 連携を有効にした場合に限り、ユーザーの明示的な許可のもと非機密スコープ（drive.file）を用いてユーザー自身の Google ドライブ（FlyerCal フォルダ）へ該当画像のみを保存します。Google API から取得したデータの利用は Google API Services User Data Policy（Limited Use 要件を含む）を遵守します。",
    permissions: "カメラ、カレンダー、Google Drive API（drive.file・任意）",
  },
  {
    id: "vortex-clipper-2",
    name: "VORTEX_CLIPPER 2",
    category: "ユーティリティ系（開発中）",
    body: "Web 記事のクリップおよび Notion 等の外部サービス連携のために OAuth 認証を使用する場合、認証プロキシはアクセストークン交換処理のみに利用します。ユーザーのクリップ内容や認証情報を開発者サーバーに永続保存することはありません。",
    permissions: "インターネット通信、外部サービス OAuth 連携（任意）",
  },
  {
    id: "quick-voice-memo",
    name: "quick_voice_memo",
    category: "ユーティリティ系（開発中）",
    body: "マイク権限はユーザー操作による録音および音声メモ作成のみに利用します。録音音声・メモデータは端末内に保存され、開発者サーバーへ収集・保存することはありません。音声の文字起こしは端末の OS 標準音声認識サービスを利用するため、端末設定により音声認識サービスの提供元（Google 等）へ音声が送信される場合があります。任意の Notion 連携（OAuth）を利用する際は、アクセストークン交換のために開発者管理のステートレスな中継プロキシを一時通過しますが、認証情報やメモ内容を永続保存・ログ記録することはありません。",
    permissions: "マイク、フォアグラウンドサービス（microphone）、通知、インターネット通信（音声認識・任意 Notion 連携・課金確認）",
  },
  {
    id: "platecost",
    name: "PlateCost",
    category: "ユーティリティ系（開発中）",
    body: "食材・料理のコスト計算およびメモ記録はすべて端末内のみに保存され、開発者サーバーへ送信・収集することはありません（アプリ独自のインターネット通信権限も使用しません）。アプリ内の削除操作またはアプリのアンインストールにより、端末内のデータをいつでも削除できます。",
    permissions: "なし（アプリ内購入時の Google Play Billing のみ）",
  },
  {
    id: "awesometap",
    name: "AwesomeTap",
    category: "ユーティリティ系（開発中）",
    body: "加速度・近接・照度センサーおよびフォアグラウンドサービス維持用の通知機能は、端末内でのタップジェスチャー検知およびユーザーが指定した操作（音楽・音量調整、時刻読み上げ、ストップウォッチ、クイックタイマー等）の実行のみに使用します。センサー情報や操作履歴を開発者サーバーへ収集・送信することはありません。",
    permissions: "フォアグラウンドサービス（specialUse）、通知表示（任意）、Google Play 課金確認",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-gold/30 selection:text-gold">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold hover:text-gold-light transition-colors"
          >
            ← Back to Home
          </Link>
          <div className="flex flex-wrap gap-4 text-xs">
            <Link
              href="/data-deletion"
              className="text-foreground/70 hover:text-gold underline decoration-white/20 hover:decoration-gold transition-colors"
            >
              データ削除について
            </Link>
            <Link
              href="/support"
              className="text-foreground/70 hover:text-gold underline decoration-white/20 hover:decoration-gold transition-colors"
            >
              サポート・医療免責
            </Link>
          </div>
        </div>

        <header className="mb-10 border-b border-white/10 pb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3 font-medium">
            Privacy Policy
          </p>
          <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight mb-4">
            プライバシーポリシー
          </h1>
          <p className="text-sm text-foreground/60">
            制定日：2026年12月5日 ／ 最終更新日：2026年12月30日 ／ 事業者：VORTEX FYD
          </p>
        </header>

        {/* アプリ別アンカー目次 */}
        <nav
          aria-label="アプリ別プライバシー詳細"
          className="mb-10 p-5 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">
            アプリ別プライバシー・権限詳細へ移動
          </p>
          <div className="flex flex-wrap gap-2">
            {APP_DISCLOSURES.map((app) => (
              <a
                key={app.id}
                href={`#${app.id}`}
                className="px-3 py-1.5 rounded-full text-xs border border-slate-400/35 bg-[#18253d]/85 text-slate-100 hover:border-gold/50 hover:text-gold transition-colors"
              >
                {app.name}
              </a>
            ))}
          </div>
        </nav>

        <div className="space-y-8 text-sm md:text-base leading-relaxed text-foreground/80">
          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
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

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-4">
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

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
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

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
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
                当方が保有するデータの開示、訂正、または削除をご希望の場合は、
                <Link
                  href="/data-deletion"
                  className="text-gold underline decoration-gold/40 hover:text-gold-light"
                >
                  データ削除のご案内ページ
                </Link>
                をご確認のうえ、下記お問い合わせ窓口（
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

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              5. 子どものプライバシー
            </h2>
            <p>
              当方は、13歳未満の子どもから意図的に個人情報を収集することはありません。万が一、保護者の同意なく13歳未満の子どもから個人情報が提供されたことが判明した場合は、速やかに削除いたします。
            </p>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              6. 安全管理措置および本ポリシーの改定
            </h2>
            <p>
              当方は、取り扱う情報の漏えい、滅失または毀損の防止その他の安全管理のため、適切な技術的・組織的措置を講じます。また、法令の改正やサービス内容の変更等に応じて本ポリシーを改定することがあり、重要な変更がある場合は本ページに掲載してお知らせします。
            </p>
          </section>

          {/* アプリ別のデータ取り扱い・権限・免責事項 */}
          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-6">
            <div>
              <h2 className="text-lg md:text-xl font-serif font-semibold text-gold mb-2">
                7. アプリ別のデータ取り扱い・権限・免責事項
              </h2>
              <p className="text-sm text-foreground/60">
                Google Play の各アプリ個別審査・データセーフティ申告・OAuth 審査に参照可能なアプリ別の詳細です。
              </p>
            </div>

            <div className="space-y-4">
              {APP_DISCLOSURES.map((app) => (
                <article
                  key={app.id}
                  id={app.id}
                  className="scroll-mt-28 p-5 rounded-xl bg-[#18253d]/85 border border-slate-400/35 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base md:text-lg font-bold text-foreground">
                      {app.name}
                    </h3>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full border border-gold/30 bg-gold/5 text-gold">
                      {app.category}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/75 leading-relaxed">
                    {app.body}
                  </p>
                  <p className="text-xs text-foreground/50">
                    主な使用権限・連携：{app.permissions}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="p-6 md:p-8 rounded-2xl border border-slate-400/35 bg-[#111b2e]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/10 space-y-3">
            <h2 className="text-lg md:text-xl font-serif font-semibold text-gold">
              8. 事業者情報・お問い合わせ窓口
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

          <section className="p-6 md:p-8 rounded-2xl border border-gold/55 bg-[#131f35]/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] space-y-4">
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
                <strong className="text-foreground">Health &amp; Wellness App Disclaimer:</strong>{" "}
                ObeTrack, TsuShinMemo, and ARSS are self-management, documentation, or experimental wellness utilities only. They are not medical devices and do not provide medical diagnosis, treatment, or clinical advice. Users should consult a qualified healthcare professional for medical decisions.
              </p>
              <p>
                <strong className="text-foreground">Device Permissions &amp; OAuth Integrations:</strong>{" "}
                User-created content (notes, logs, recordings) is primarily stored locally on your device. Microphone permissions (TsuShinMemo, quick_voice_memo), Camera / on-device OCR (FlyerCal), and Sensors / Foreground Service notification (AwesomeTap) are used solely to deliver the user-triggered features on-device without collecting private content on developer servers. Speech-to-text in quick_voice_memo relies on the Android OS default speech recognition service (which may process audio via the device&apos;s speech recognition provider depending on device settings). For optional Notion OAuth (VORTEX_CLIPPER 2, quick_voice_memo), the stateless auth proxy only performs token exchange and does not permanently store or log clips or credentials. In FlyerCal, OCR runs strictly on-device without transmitting images to developer servers; when you opt in to Google Drive sync, only the limited-access drive.file scope is used to upload flyer photos to your own Google Drive, in compliance with Google API Services User Data Policy (including Limited Use requirements).
              </p>
              <p>
                <strong className="text-foreground">No Sale of Personal Data:</strong>{" "}
                VORTEX FYD does not sell personal data to third parties. Data is never shared except as required by law or when necessary to fulfill user-initiated third-party integrations.
              </p>
              <p>
                <strong className="text-foreground">Data Deletion &amp; Support:</strong>{" "}
                Local app data can be removed via in-app controls or by uninstalling the app. Full instructions for requesting data deletion are available at{" "}
                <Link
                  href="/data-deletion"
                  className="text-gold underline decoration-gold/40 hover:text-gold-light"
                >
                  https://vortex-fyd.com/data-deletion
                </Link>
                . For inquiries or deletion requests, please contact{" "}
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
                Effective Date: December 5, 2026 / Last Updated: December 30, 2026
              </p>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
