/**
 * VORTEX FYD サイトコンテンツ管理ファイル
 *
 * このファイルのテキストを修正することで、サイト内の各セクションの文言を変更できます。
 */

export const SITE_CONTENT = {
  // サイト全体のメタデータ
  metadata: {
    title: "VORTEX FYD | Medical, Utility Apps & Media Studio",
    description:
      "VORTEX FYDは、医療・ヘルスケア領域および日常の生産性を支えるモバイルアプリ開発と、医療コラム（note）・動画メディア（YouTube）を通じた実践的な情報発信を行うデジタルスタジオです。",
    keywords: [
      "VORTEX FYD",
      "医療アプリ",
      "ユーティリティアプリ",
      "医療コラム",
      "note",
      "YouTube",
      "Doctor Next Door",
      "循環器内科",
      "アプリ開発",
    ],
  },

  // ナビゲーション
  navbar: {
    logo: "VORTEX FYD",
    links: [
      { name: "Apps", href: "/#apps" },
      { name: "Media", href: "/#media" },
      { name: "Vision", href: "/#vision" },
      { name: "Company", href: "/#company" },
    ],
  },

  // ヒーローセクション
  hero: {
    headline: "デジタルで暮らしと医療をもっと前へ\n実用的な知見と創造",
    subtext:
      "VORTEX FYDは、医療・ヘルスケア領域と日常の生産性を支えるモバイルアプリ開発、\n医療コラム（note）・動画メディア（YouTube）を通じた実践的な情報発信を行うデジタルスタジオです。",
    buttons: {
      primary: "開発プロダクトを見る",
      secondary: "会社概要",
    },
  },

  // デジタルラボ（アプリ紹介）
  appSection: {
    label: "Digital Lab",
    title: "開発プロダクト",
    description:
      "現在、医療・ヘルスケア領域と日常を快適にするユーティリティ領域を中心に、複数のアプリケーションを開発・準備しています。",
    categories: [
      {
        id: "medical",
        label: "Medical & Healthcare",
        title: "医療・ヘルスケア系",
        apps: [
          {
            title: "ObeTrack",
            slug: "obetrack",
            description:
              "体重や生活習慣の推移を無理なく記録・可視化し、継続的な肥満症ケア・健康管理をサポートするトラッキングアプリ。",
            status: "開発中",
            icon: "activity",
          },
          {
            title: "TsuShinMemo（通診メモ）",
            slug: "tsushinmemo",
            description:
              "診察時の医師の説明を音声認識でわかりやすく整理・記録し、ご本人やご家族との情報共有を支える通院サポートアプリ。",
            status: "開発中",
            icon: "stethoscope",
          },
          {
            title: "ARSS",
            slug: "arss",
            description:
              "脳機能に対してマルチモーダルな刺激を与え、活性化を目指す実験的ヘルスケアアプリ。",
            status: "開発中",
            icon: "brain",
          },
        ],
      },
      {
        id: "utility",
        label: "Utility & Productivity",
        title: "ユーティリティ系",
        apps: [
          {
            title: "FlyerCal",
            slug: "flyercal",
            description:
              "チラシや案内状を端末内 OCR で読み取り、日時・場所を自動抽出してカレンダーへスムーズに登録できる予定管理アプリ。",
            status: "開発中",
            icon: "calendar",
          },
          {
            title: "VORTEX_CLIPPER 2",
            slug: "vortex-clipper-2",
            description:
              "Web 記事や気になる情報を素早くクリップし、Notion などのナレッジベースへ整理・保存できる情報収集ツール。",
            status: "開発中",
            icon: "bookmark",
          },
          {
            title: "quick_voice_memo",
            slug: "quick-voice-memo",
            description:
              "思いついた瞬間を逃さず、素早く録音・記録できる軽量・高速な音声メモアプリ。",
            status: "開発中",
            icon: "mic",
          },
          {
            title: "PlateCost",
            slug: "platecost",
            description:
              "料理や食事にかかるコストを直感的に記録・試算し、日々の食費管理やメニュー設計を助けるコスト管理アプリ。",
            status: "開発中",
            icon: "utensils",
          },
          {
            title: "AwesomeTap",
            slug: "awesometap",
            description:
              "端末へのタップ操作に音楽・音量調整、時刻読み上げ、ストップウォッチ、クイックタイマーなどのアクションを割り当て、日常操作を効率化するジェスチャーユーティリティ。",
            status: "開発中",
            icon: "smartphone",
          },
        ],
      },
    ],
  },

  // メディアセクション
  mediaSection: {
    label: "Media & Publications",
    title: "医療の現場知と学びを、\nわかりやすく届ける",
    description:
      "現役循環器内科医の視点から心不全・生活習慣病・受診のコツなどを紐解く医療コラム（note）と、医療解説および「大人のやり直し英語」を発信する YouTube チャンネルを運営しています。",
    note: {
      label: "医療 note",
      title: "現役循環器内科専門医の医療コラム",
      description:
        "循環器疾患・生活習慣病・日々の受診に役立つ知識を、臨床現場の視点からわかりやすく解説しています。",
      button: "note を読む",
      url: "https://note.com/vortex_fyd",
    },
    youtube: {
      channelUrl: "https://www.youtube.com/@VORTEXFYD",
      channelButton: "YouTube チャンネルトップ",
      medicalLabel: "YouTube｜医療系",
      medicalTitle: "疾患解説・医療コラム動画",
      medicalPlaylists: [
        {
          title: "疾患説明シリーズ",
          url: "https://www.youtube.com/playlist?list=PLbJTUsaA0fuo",
        },
        {
          title: "医療コラム",
          url: "https://www.youtube.com/playlist?list=PLNNsIPbsvsGA",
        },
      ],
      englishLabel: "YouTube｜英語系",
      englishTitle: "大人のやり直し英語・リスニング",
      englishPlaylists: [
        {
          title: "繰り返し聞いてリスニングを鍛える",
          url: "https://www.youtube.com/playlist?list=PLO885m8R-o74",
        },
        {
          title: "コアイメージで覚える前置詞",
          url: "https://www.youtube.com/playlist?list=PLpHZj9YzfeR6Bm0u23c-7cFC1m_mBj8al",
        },
        {
          title: "コアイメージで覚える動詞",
          url: "https://www.youtube.com/playlist?list=PLpHZj9YzfeR4lOss2hVVZbhb_jkqhKCxo",
        },
        {
          title: "表記通りには聞こえない！！実際はこうなの？",
          url: "https://www.youtube.com/playlist?list=PLpHZj9YzfeR4VM96m-AZprsp1RTjrRVBp",
        },
      ],
    },
  },

  // 将来構想セクション
  visionSection: {
    label: "Future Vision",
    badge: "構想中 / In Planning",
    title: "Doctor Next Door（DND）",
    subtitle: "次世代の医療相談・問診支援サービス",
    description:
      "「受診前に症状をうまく整理できない」「気になる体調変化について専門的な視点でヒントを得たい」という課題に向き合い、臨床知見とデジタル技術を掛け合わせた医療相談・問診支援サービスの立ち上げを構想しています。",
    points: [
      "受診前の症状整理・問診サポート",
      "専門的知見にもとづく分かりやすい医療情報への橋渡し",
      "患者さまと医療現場双方の負担を軽減するコミュニケーション設計",
    ],
  },

  // フッター / 会社概要
  footer: {
    company: {
      label: "Company Profile",
      trademark: "VORTEX FYD",
      representative: "Tsuguro Tanaka",
      address:
        "2F-C Shibuya Dogenzaka Tokyu Building, 1-10-8 Dogenzaka, Shibuya-ku, Tokyo, Japan",
      business:
        "Business: Medical & Utility Mobile App Development, Medical & Educational Media (note / YouTube), Healthcare Consultation Service (In Planning)",
    },
    contact: {
      label: "お問い合わせ / Contact",
      description:
        "プロダクトに関するご質問やコラボレーション、メディア掲載のご依頼などはこちら。",
      email: "vortex.fyd14@gmail.com",
      youtubeButton: "YouTube チャンネル",
      youtubeUrl: "https://www.youtube.com/@VORTEXFYD",
      noteButton: "医療 note",
      noteUrl: "https://note.com/vortex_fyd",
    },
    bottom: {
      copyright: "© 2026 VORTEX FYD. ALL RIGHTS RESERVED.",
      privacy: "Privacy Policy",
      dataDeletion: "Data Deletion",
      support: "Support",
      terms: "Terms of Service",
    },
  },
};
