// The text of the landing page in both languages. A feature card describes a shipped feature of the product. The roadmap section
// lists only work that has not started, and says that it is planned.
//
// The Traditional Chinese text uses the terms of the product's own interface: "workspace", "策展人", "釘選", "管理員".

export type Lang = "zh-TW" | "en";

export interface Card {
  title: string;
  body: string;
}

export interface Detail {
  /** The file name in src/assets/shots/, without the extension. */
  shot: string;
  caption: string;
}

export interface Gallery {
  shot: string;
  alt: string;
  /** The close-up crops that replace the full screenshot on narrow screens. */
  details: Detail[];
}

export interface Feature extends Card {
  points: string[];
  gallery: Gallery;
}

export interface Section {
  eyebrow: string;
  title: string;
  intro: string;
}

export interface Copy {
  htmlLang: string;
  path: string;
  title: string;
  description: string;
  logoLabel: string;
  switchLabel: string;
  switchAria: string;
  switchTo: string;
  nav: { label: string; how: string; product: string; administration: string; support: string; deployment: string; cta: string };
  ui: {
    enlarge: string;
    close: string;
    mobileView: string;
    fullShot: string;
    sampleData: string;
    guideShot: string;
    backToTop: string;
  };
  hero: {
    label: string;
    lines: [string, string];
    lead: string;
    detail: string;
    primary: string;
    secondary: string;
    pills: string[];
    browserLabel: string;
    browserNote: string;
    gallery: Gallery;
    noteTitle: string;
    noteBody: string;
    footLabel: string;
    footText: string;
  };
  how: Section & { steps: Card[] };
  product: Section & { features: Feature[] };
  administration: Section & { modules: Card[] };
  support: Section & { items: Card[]; gallery: Gallery };
  deployment: Section & { cards: Card[] };
  roadmap: Omit<Section, "eyebrow"> & { badge: string; items: Card[] };
  audiences: Section & { items: Card[] };
  closing: { title: string; body: string; cta: string };
  footer: string;
}

export const COPY: Record<Lang, Copy> = {
  "zh-TW": {
    htmlLang: "zh-Hant-TW",
    path: "/",
    title: "WholeInOne｜您的知識。您的 AI。",
    description: "WholeInOne 架設在組織自己的伺服器上，讓成員用對話查詢內部文件，每個回答都附上來源文件與頁碼。",
    logoLabel: "WholeInOne",
    switchLabel: "English",
    switchAria: "Switch to English",
    switchTo: "/en/",
    nav: {
      label: "主要導覽",
      how: "運作方式",
      product: "產品功能",
      administration: "管理",
      support: "支援",
      deployment: "部署",
      cta: "探索產品",
    },
    ui: {
      enlarge: "放大截圖",
      close: "關閉截圖",
      mobileView: "產品細節・行動版檢視",
      fullShot: "查看完整原始畫面 ↗",
      sampleData: "產品介面・範例資料已匿名化",
      guideShot: "產品介面・內建操作指南",
      backToTop: "回到頂端 ↑",
    },
    hero: {
      label: "私有 AI 知識工作空間",
      lines: ["您的知識。", "您的 AI。"],
      lead: "整合文件、知識、工具與 AI 能力，打造一站式工作環境。",
      detail: "透過對話查詢組織文件，取得以原文為依據的回答，並掌握自己的知識管理權。",
      primary: "了解運作方式",
      secondary: "探索產品功能",
      pills: ["自主部署", "原文為據", "人工審核 FAQ"],
      browserLabel: "WholeInOne / 對話",
      browserNote: "產品介面示意",
      gallery: {
        shot: "hero",
        alt: "對話畫面：回答引用範例研究計畫書，並可對單一段落提出回饋",
        details: [
          { shot: "hero-answer", caption: "回答預覽" },
          { shot: "hero-citation", caption: "來源引用" },
        ],
      },
      noteTitle: "搜尋 → 閱讀 → 回答",
      noteBody: "透過文件與頁碼引用進行核對。",
      footLabel: "以您的知識為核心",
      footText: "一站式工作空間，不只是聊天機器人。",
    },
    how: {
      eyebrow: "01 / 運作方式",
      title: "可追溯、可核對的回答。",
      intro: "以文件知識庫為優先，搜尋結果只是線索，原始來源才是回答依據。",
      steps: [
        { title: "搜尋", body: "從 workspace 所選的文件中尋找相關段落。" },
        { title: "讀取原文", body: "回答前回到原始文件段落及圖片。" },
        { title: "回答並引用", body: "引用文件標題與頁碼；找不到依據時明確說明。" },
      ],
    },
    product: {
      eyebrow: "02 / 產品實際介面",
      title: "一個工作空間，五大核心體驗。",
      intro: "逐一探索各項核心操作，從提出問題到策展可信知識。",
      features: [
        {
          title: "可檢視的 AI 對話",
          body: "針對 workspace 文件提問。追蹤 AI 執行過程並檢視引用來源，不再把回答視為黑箱。",
          points: ["串流回答與執行細節", "原始文字、頁碼引用與來源圖片", "上下文用量、停止與接續執行"],
          gallery: {
            shot: "chat",
            alt: "對話畫面與對話清單",
            details: [
              { shot: "chat-start", caption: "開始對話" },
              { shot: "chat-composer", caption: "訊息與附件控制項" },
            ],
          },
        },
        {
          title: "隨時在對話中運用個人檔案",
          body: "上傳自己的檔案與文件，保存在個人檔案區，並在提問時附加相關檔案。",
          points: ["個人檔案庫", "將檔案附加至對話", "儲存配額一目了然"],
          gallery: {
            shot: "files",
            alt: "「我的檔案」畫面：上傳區與儲存空間配額",
            details: [
              { shot: "files-upload", caption: "選擇上傳檔案" },
              { shot: "files-quota", caption: "個人儲存空間配額" },
            ],
          },
        },
        {
          title: "有條理的組織知識庫",
          body: "透過資料夾樹狀結構上傳與管理共用文件，依 workspace 選擇整個資料夾或個別文件。",
          points: ["PDF、掃描 PDF OCR、Office、純文字及 Markdown", "資料夾層級管理與背景處理", "以結構化原文段落支援精準檢索"],
          gallery: {
            shot: "documents",
            alt: "文件管理畫面：資料夾、上傳區與處理狀態",
            details: [
              { shot: "documents-folders", caption: "瀏覽共用資料夾" },
              { shot: "documents-upload", caption: "上傳至所選資料夾" },
              { shot: "documents-status", caption: "文件處理狀態" },
            ],
          },
        },
        {
          title: "讓對的人使用對的知識",
          body: "依團隊、專案或課程建立專屬 workspace，獨立設定成員與文件範圍。",
          points: ["Workspace 擁有者、策展人與成員", "文件選擇與資料夾授權", "釘選文件與 workspace 詞彙表"],
          gallery: {
            shot: "workspaces",
            alt: "Workspace 畫面：成員與文件選取範圍的管理",
            details: [
              { shot: "workspaces-list", caption: "選擇 workspace" },
              { shot: "workspaces-invite", caption: "邀請成員並指派角色" },
            ],
          },
        },
        {
          title: "將回饋轉化為可信知識",
          body: "評分並標記需要更正的回答段落，由策展人審核回饋並核准可重複使用的 FAQ 知識。",
          points: ["段落筆記與編輯請求", "審閱、編輯、核准或拒絕候選項目", "核准的 FAQ 成為可引用的知識來源"],
          gallery: {
            shot: "faq",
            alt: "FAQ 畫面：候選項目與人工審核流程",
            details: [
              { shot: "faq-candidates", caption: "瀏覽 FAQ 候選項目" },
              { shot: "faq-review", caption: "審閱候選項目" },
              { shot: "faq-editor", caption: "開啟回饋編輯器" },
            ],
          },
        },
      ],
    },
    administration: {
      eyebrow: "03 / 系統管理",
      title: "簡單的系統管理。",
      intro: "在單一管理區域中管理帳號、權限、處理任務與 API 存取。",
      modules: [
        { title: "使用者", body: "邀請帳號、設定角色與管理使用者權限。" },
        { title: "工作任務", body: "追蹤背景處理、進度與錯誤。" },
        { title: "API 金鑰", body: "管理支援之腳本與工具的 API 存取。" },
      ],
    },
    support: {
      eyebrow: "04 / 內建支援",
      title: "操作支援，隨時可用。",
      intro: "直接在 WholeInOne 中取得實用、依角色分類的操作指南。",
      items: [
        { title: "雙語操作指南", body: "不離開應用程式即可閱讀英文或繁體中文操作指南。" },
        { title: "情境式說明", body: "透過支援標籤旁的問號圖示，開啟相關操作說明。" },
        { title: "依角色分類的指南", body: "查閱一般使用者、workspace 策展人與擁有者，以及管理員的專屬指南。" },
      ],
      gallery: {
        shot: "help",
        alt: "內建的 WholeInOne 使用者指南與說明導覽",
        details: [
          { shot: "help-topics", caption: "瀏覽說明主題" },
          { shot: "help-guide", caption: "在應用程式內閱讀指南" },
        ],
      },
    },
    deployment: {
      eyebrow: "05 / 自主部署",
      title: "您的知識，由您掌控。",
      intro: "專為重視知識環境掌控權的組織設計，同時保留對話式 AI 的便利性。",
      cards: [
        { title: "自主部署架構", body: "伺服器、資料庫與文件部署於組織的基礎設施，並自行設定模型服務。" },
        { title: "權限管理設計", body: "管理帳號角色、使用者群組、資料夾授權及 workspace 成員。" },
        { title: "先有依據，再有回答", body: "將文件與工具輸出視為參考資料，並區分檢索與原始來源驗證。" },
        {
          title: "外掛與資料連接器",
          body: "管理員可依 workspace 啟用工具外掛。為您的系統開發的資料連接器只執行預先定義的唯讀查詢，回答會註明資料來源、查詢名稱與查詢時間。",
        },
      ],
    },
    roadmap: {
      badge: "規劃中",
      title: "下一步規劃",
      intro: "以下為產品藍圖中的功能，最終範圍及時程將另行公告。",
      items: [
        { title: "使用量與稽核", body: "依 workspace 及使用者提供使用量儀表板與事件紀錄。" },
        { title: "網路搜尋與 MCP", body: "選用的網路搜尋，與文件來源分開標示；以及 MCP 用戶端。" },
        { title: "嵌入式對話元件", body: "嵌入自有網站，並設定使用配額及允許的來源。" },
      ],
    },
    audiences: {
      eyebrow: "06 / 適用對象",
      title: "讓知識在各領域發揮價值。",
      intro: "從研究團隊到營運部門及內容組織。",
      items: [
        { title: "學術與研究", body: "研究語料、教學教材與實驗室知識。" },
        { title: "企業與營運", body: "標準作業程序、產品規格與內部文件。" },
        { title: "出版與內容", body: "編輯參考、檔案庫及策展內容。" },
      ],
    },
    closing: { title: "讓您的知識為您工作。", body: "WholeInOne — 您的知識。您的 AI。", cta: "探索產品" },
    footer: "© WholeInOne. 保留所有權利。",
  },
  en: {
    htmlLang: "en",
    path: "/en/",
    title: "WholeInOne | Your knowledge. Your AI.",
    description:
      "WholeInOne runs on your organization's own server. Members ask questions about internal documents, and every answer cites its source document and page.",
    logoLabel: "WholeInOne",
    switchLabel: "繁體中文",
    switchAria: "切換為繁體中文",
    switchTo: "/",
    nav: {
      label: "Main navigation",
      how: "How it works",
      product: "Product",
      administration: "Administration",
      support: "Support",
      deployment: "Deployment",
      cta: "Explore product",
    },
    ui: {
      enlarge: "Enlarge screenshot",
      close: "Close screenshot",
      mobileView: "Product details · mobile view",
      fullShot: "View full original screenshot ↗",
      sampleData: "Product UI · Sample data anonymized",
      guideShot: "Product UI · Built-in user guide",
      backToTop: "Back to top ↑",
    },
    hero: {
      label: "PRIVATE AI KNOWLEDGE WORKSPACE",
      lines: ["Your knowledge.", "Your AI."],
      lead: "Bring documents, knowledge, tools and AI into one integrated environment.",
      detail:
        "Ask questions across your organization’s documents. Get answers grounded in original sources, with the control to manage your own knowledge.",
      primary: "See how it works",
      secondary: "Explore the product",
      pills: ["Self-hosted", "Source-grounded", "Human-reviewed FAQ"],
      browserLabel: "WholeInOne / Chat",
      browserNote: "Illustrative product UI",
      gallery: {
        shot: "hero",
        alt: "Chat view: an answer cites a sample research proposal, with feedback on a single passage",
        details: [
          { shot: "hero-answer", caption: "Answer preview" },
          { shot: "hero-citation", caption: "Source citation" },
        ],
      },
      noteTitle: "Search → read → answer",
      noteBody: "Verify with document and page citations.",
      footLabel: "BUILT AROUND YOUR KNOWLEDGE",
      footText: "One workspace. More than a chatbot.",
    },
    how: {
      eyebrow: "01 / HOW IT WORKS",
      title: "Answers you can trace.",
      intro: "A corpus-first approach means search results are a starting point, not the final evidence.",
      steps: [
        { title: "Search", body: "Find relevant passages in the documents selected for the workspace." },
        { title: "Read the source", body: "Return to original source blocks and images before answering." },
        { title: "Answer with evidence", body: "Cite document titles and pages. Say when evidence is missing." },
      ],
    },
    product: {
      eyebrow: "02 / PRODUCT IN ACTION",
      title: "One workspace. Five core experiences.",
      intro: "Explore each action in a dedicated walkthrough, from asking questions to curating reliable knowledge.",
      features: [
        {
          title: "Conversations you can inspect",
          body: "Chat with your workspace documents. Follow the agent’s activity and inspect cited sources instead of treating answers as a black box.",
          points: ["Streaming responses and run details", "Original text, page citations and source images", "Context usage, stop and resumable runs"],
          gallery: {
            shot: "chat",
            alt: "Chat interface with conversation history",
            details: [
              { shot: "chat-start", caption: "Start a conversation" },
              { shot: "chat-composer", caption: "Message and attachment controls" },
            ],
          },
        },
        {
          title: "Your files, ready for any conversation",
          body: "Upload your own files and documents, keep them in a private file area, and attach relevant files when asking questions.",
          points: ["Personal file library", "Attach files to a conversation", "Storage quota visibility"],
          gallery: {
            shot: "files",
            alt: "Personal file upload and storage",
            details: [
              { shot: "files-upload", caption: "Choose files to upload" },
              { shot: "files-quota", caption: "Personal storage quota" },
            ],
          },
        },
        {
          title: "A knowledge base that stays organized",
          body: "Upload and manage your shared documents in a folder tree. Select whole folders or individual files for each workspace.",
          points: [
            "PDF, scanned PDF OCR, Office, text and Markdown",
            "Folder-level actions and background processing",
            "Structured source blocks for precise retrieval",
          ],
          gallery: {
            shot: "documents",
            alt: "Document management including upload and processing status",
            details: [
              { shot: "documents-folders", caption: "Browse shared folders" },
              { shot: "documents-upload", caption: "Upload to the selected folder" },
              { shot: "documents-status", caption: "Document processing status" },
            ],
          },
        },
        {
          title: "The right knowledge for the right people",
          body: "Build purpose-specific workspaces for teams, projects or courses. Define membership and document scope independently.",
          points: ["Owners, curators and members", "Document selection and folder grants", "Pinned documents and workspace glossary"],
          gallery: {
            shot: "workspaces",
            alt: "Workspaces with member and selection management",
            details: [
              { shot: "workspaces-list", caption: "Select a workspace" },
              { shot: "workspaces-invite", caption: "Invite a member and assign a role" },
            ],
          },
        },
        {
          title: "Turn feedback into reliable knowledge",
          body: "Rate responses and mark individual passages for correction. Curators review submissions and approve reusable FAQ entries.",
          points: [
            "Inline notes and edit requests",
            "Review, edit, approve or reject candidates",
            "Approved FAQ becomes a citable knowledge source",
          ],
          gallery: {
            shot: "faq",
            alt: "FAQ candidates and human review workflow",
            details: [
              { shot: "faq-candidates", caption: "Browse FAQ candidates" },
              { shot: "faq-review", caption: "Review a candidate" },
              { shot: "faq-editor", caption: "Open the feedback editor" },
            ],
          },
        },
      ],
    },
    administration: {
      eyebrow: "03 / ADMINISTRATION",
      title: "Simple administration.",
      intro: "Manage accounts, permissions, processing jobs and API access from a single administration area.",
      modules: [
        { title: "Users", body: "Invite accounts, set roles and manage user permissions." },
        { title: "Jobs", body: "Track background processing, progress and failures." },
        { title: "API keys", body: "Manage API access for supported scripts and tools." },
      ],
    },
    support: {
      eyebrow: "04 / BUILT-IN SUPPORT",
      title: "Help is always within reach.",
      intro: "Get practical, role-specific guidance directly inside WholeInOne.",
      items: [
        { title: "Bilingual user guide", body: "Read the guide in English or Traditional Chinese without leaving the application." },
        { title: "Contextual help", body: "Use the question-mark icons beside supported labels to open relevant explanations." },
        { title: "Guidance by role", body: "Find instructions for users, workspace curators and owners, and administrators." },
      ],
      gallery: {
        shot: "help",
        alt: "Built-in WholeInOne user guide and help navigation",
        details: [
          { shot: "help-topics", caption: "Browse help topics" },
          { shot: "help-guide", caption: "Read guidance inside the app" },
        ],
      },
    },
    deployment: {
      eyebrow: "05 / DEPLOY ON YOUR TERMS",
      title: "Your knowledge. Your control.",
      intro:
        "Designed for organizations that need control of their knowledge environment, without giving up the convenience of conversational AI.",
      cards: [
        {
          title: "Self-hosted architecture",
          body: "Run the server, databases and documents on your organization’s infrastructure. Configure your own model service.",
        },
        { title: "Access by design", body: "Manage account roles, user groups, folder grants and workspace membership." },
        {
          title: "Evidence before answers",
          body: "Treat document and tool outputs as reference data, and separate retrieval from original-source verification.",
        },
        {
          title: "Plugins and data connectors",
          body: "An Admin enables tool plugins per workspace. Data connectors built for your systems run predefined, read-only queries, and answers cite the data source, query and query time.",
        },
      ],
    },
    roadmap: {
      badge: "Planned",
      title: "What’s next",
      intro: "Features on our roadmap. Final scope and timing will be announced.",
      items: [
        { title: "Usage and audit", body: "Usage dashboards per workspace and user, plus an event log." },
        { title: "Web search and MCP", body: "Optional web search, kept apart from document sources, and an MCP client." },
        { title: "Embedded chat widget", body: "Put it on your own site, with quotas and allowed origins." },
      ],
    },
    audiences: {
      eyebrow: "06 / WHO IT’S FOR",
      title: "Knowledge belongs everywhere.",
      intro: "From research teams to operational departments and content organizations.",
      items: [
        { title: "Academic & research", body: "Research corpora, teaching materials and lab knowledge." },
        { title: "Enterprise & operations", body: "SOPs, product specifications and internal documentation." },
        { title: "Publishing & content", body: "Editorial references, archives and curated content." },
      ],
    },
    closing: { title: "Make your knowledge work for you.", body: "WholeInOne — Your Knowledge. Your AI.", cta: "Explore product" },
    footer: "© WholeInOne. All rights reserved.",
  },
};
