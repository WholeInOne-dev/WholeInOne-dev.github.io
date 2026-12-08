// The text of the landing page in both languages. A feature card describes a shipped feature of the product. The roadmap section
// lists only work that has not started, and says that it is planned.
//
// The Traditional Chinese text uses the terms of the product's own interface: "workspace", "策展人", "釘選", "管理員".

export type Lang = "zh-TW" | "en";

export interface Card {
  title: string;
  body: string;
}

export interface Gallery {
  /** The file name in src/assets/shots/, without the extension. */
  shot: string;
  alt: string;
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
    backToTop: string;
  };
  hero: {
    label: string;
    lines: [string, string];
    lead: string;
    detail: string;
    primary: string;
    secondary: string;
    browserLabel: string;
    browserNote: string;
    gallery: Gallery;
    noteTitle: string;
    /** The same steps without arrows, for narrow screens. */
    noteTitleNarrow: string;
    noteBody: string;
    footLabel: string;
    footText: string;
  };
  how: Section & { steps: Card[] };
  product: Section & { features: Feature[] };
  administration: Section & { modules: Card[] };
  support: Section & { items: Card[]; gallery: Gallery };
  deployment: Section & { cards: Card[] };
  roadmap: Section & { items: Card[] };
  integration: Section & {
    diagramTitle: string;
    stages: Card[];
    access: string;
    systems: { code: string; title: string; question: string; tool: string }[];
    triggerLabel: string;
    result: Card;
    note: string;
  };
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
      backToTop: "回到頂端 ↑",
    },
    hero: {
      label: "私有 AI 知識工作空間",
      lines: ["您的知識。", "您的 AI。"],
      lead: "整合文件、知識、工具與 AI 能力，打造一站式工作環境。",
      detail: "透過對話查詢組織文件，取得以原文為依據的回答，並掌握自己的知識管理權。",
      primary: "了解運作方式",
      secondary: "探索產品功能",
      browserLabel: "WholeInOne / 對話",
      browserNote: "產品介面示意",
      gallery: {
        shot: "hero",
        alt: "對話畫面：回答引用範例研究計畫書，並可對單一段落提出回饋",
      },
      noteTitle: "搜尋 → 閱讀 → 回答",
      noteTitleNarrow: "搜尋、閱讀、回答",
      noteBody: "透過文件與頁碼引用進行核對。",
      footLabel: "以您的知識為核心",
      footText: "一站式工作空間，不只是聊天機器人。",
    },
    how: {
      eyebrow: "01 / 運作方式",
      title: "可追溯、可核對的回答。",
      intro: "以文件知識庫為優先，搜尋結果只是線索，原始來源才是回答依據。",
      steps: [
        { title: "搜尋", body: "從工作空間所選的文件中尋找相關段落。" },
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
          body: "針對工作空間文件提問。追蹤 AI 執行過程並檢視引用來源，不再把回答視為黑箱。",
          points: ["串流回答與執行細節", "原始文字、頁碼引用與來源圖片", "上下文用量、停止與接續執行"],
          gallery: {
            shot: "chat",
            alt: "對話畫面與對話清單",
          },
        },
        {
          title: "隨時在對話中運用個人檔案",
          body: "上傳自己的檔案與文件，保存在個人檔案區，並在提問時附加相關檔案。",
          points: ["個人檔案庫", "將檔案附加至對話", "儲存配額一目了然"],
          gallery: {
            shot: "files",
            alt: "「我的檔案」畫面：上傳區與儲存空間配額",
          },
        },
        {
          title: "有條理的組織知識庫",
          body: "透過資料夾樹狀結構上傳與管理共用文件，依工作空間選擇整個資料夾或個別文件。",
          points: ["PDF、掃描 PDF OCR、Office、純文字及 Markdown", "資料夾層級管理與背景處理", "以結構化原文段落支援精準檢索"],
          gallery: {
            shot: "documents",
            alt: "文件管理畫面：資料夾、上傳區與處理狀態",
          },
        },
        {
          title: "讓對的人使用對的知識",
          body: "依團隊、專案或課程建立專屬工作空間，獨立設定成員與文件範圍。",
          points: ["擁有者、策展人與成員", "文件選擇與資料夾授權", "置頂文件與工作空間詞彙表"],
          gallery: {
            shot: "workspaces",
            alt: "Workspace 畫面：成員與文件選取範圍的管理",
          },
        },
        {
          title: "將回饋轉化為可信知識",
          body: "評分並標記需要更正的回答段落，由策展人審核回饋並核准可重複使用的 FAQ 知識。",
          points: ["段落筆記與編輯請求", "審閱、編輯、核准或拒絕候選項目", "核准 FAQ 成為可引用的知識來源"],
          gallery: {
            shot: "faq",
            alt: "FAQ 畫面：候選項目與人工審核流程",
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
        { title: "依角色分類的指南", body: "查閱一般使用者、工作空間策展人與擁有者，以及管理者的專屬指南。" },
      ],
      gallery: {
        shot: "help",
        alt: "內建的 WholeInOne 使用者指南與說明導覽",
      },
    },
    deployment: {
      eyebrow: "05 / 自主部署",
      title: "您的知識，由您掌控。",
      intro: "專為重視知識環境掌控權的組織設計，同時保留對話式 AI 的便利性。",
      cards: [
        { title: "自主部署架構", body: "依據資安、基礎設施與效能需求，獨立配置 AI 代理應用程式、使用者與組織資料儲存，以及大型語言模型（LLM）推論服務。" },
        { title: "權限管理設計", body: "管理帳號角色、使用者群組、資料夾授權及工作空間成員。" },
        { title: "先有依據，再有回答", body: "將文件與工具輸出視為參考資料，並區分檢索與原始來源驗證。" },
      ],
    },
    roadmap: {
      eyebrow: "06 / 未來規劃",
      title: "下一步規劃",
      intro: "以下為產品藍圖中的功能，最終範圍及時程將另行公告。",
      items: [
        { title: "使用量與稽核", body: "依工作空間及使用者提供使用量儀表板與事件紀錄。" },
        { title: "網路搜尋與 MCP", body: "選用網路搜尋，與文件來源分開呈現，並提供 MCP 用戶端。" },
        { title: "嵌入式對話元件", body: "嵌入自有網站，並設定使用配額及允許的來源。" },
      ],
    },
    integration: {
      eyebrow: "07 / 系統整合",
      title: "串接知識與組織內部系統。",
      intro: "WholeInOne 的工具呼叫架構可透過設定的唯讀連接器串接內部應用系統。使用自然語言提問並取得相關資料，同時遵循各來源系統既有的存取權限。",
      diagramTitle: "內部系統查詢流程",
      stages: [
        { title: "WholeInOne", body: "理解使用者提問與工作空間情境。" },
        { title: "工具呼叫觸發", body: "依提問意圖選擇核准工具及必要參數。" },
        { title: "權限檢核", body: "將使用者群組對應至受限的連接器帳號，由來源系統執行存取規則。" },
      ],
      access: "授權的唯讀查詢",
      systems: [
        { code: "ERP", title: "企業資源規劃", question: "查詢採購單 PO-1042 的狀態。", tool: "@erp.get_purchase_order" },
        { code: "CRM", title: "客戶關係管理", question: "商機 OP-501 目前在哪個階段？", tool: "@crm.get_opportunity" },
        { code: "SCM", title: "供應鏈管理", question: "SKU A-123 有多少可用庫存？", tool: "@scm.get_inventory" },
        { code: "PLM", title: "產品生命週期管理", question: "零件 P-210 的核准版本為何？", tool: "@plm.get_revision" },
        { code: "QMS", title: "品質管理系統", question: "批次 L-082 是否通過檢驗？", tool: "@qms.get_inspection" },
        { code: "HRMS", title: "人力資源管理系統", question: "我還有多少天特休假？", tool: "@hrms.get_leave_balance" },
      ],
      triggerLabel: "工具呼叫觸發範例",
      result: { title: "僅將已授權的資料回傳至 WholeInOne。", body: "權限不足時拒絕存取；不預設具備寫入權限。" },
      note: "連接器的可用性、身分對應與查詢限制取決於部署及設定。",
    },
    audiences: {
      eyebrow: "08 / 適用對象",
      title: "讓知識在各領域發揮價值。",
      intro: "從研究團隊到營運部門及內容組織。",
      items: [
        { title: "學術", body: "研究語料、教學教材與實驗室知識。" },
        { title: "企業", body: "標準作業程序、產品規格與內部文件。" },
        { title: "出版", body: "編輯參考、檔案庫及策展內容。" },
      ],
    },
    closing: { title: "讓您的知識為您工作。", body: "WholeInOne — 您的知識。您的 AI。", cta: "探索產品" },
    footer: "Copyright© 2026 WholeInOne. 保留所有權利。",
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
      browserLabel: "WholeInOne / Chat",
      browserNote: "Illustrative product UI",
      gallery: {
        shot: "hero",
        alt: "Chat view: an answer cites a sample research proposal, with feedback on a single passage",
      },
      noteTitle: "Search → read → answer",
      noteTitleNarrow: "Search, read, answer",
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
          },
        },
        {
          title: "Your files, ready for any conversation",
          body: "Upload your own files and documents, keep them in a private file area, and attach relevant files when asking questions.",
          points: ["Personal file library", "Attach files to a conversation", "Storage quota visibility"],
          gallery: {
            shot: "files",
            alt: "Personal file upload and storage",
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
          },
        },
        {
          title: "The right knowledge for the right people",
          body: "Build purpose-specific workspaces for teams, projects or courses. Define membership and document scope independently.",
          points: ["Owners, curators and members", "Document selection and folder grants", "Pinned documents and workspace glossary"],
          gallery: {
            shot: "workspaces",
            alt: "Workspaces with member and selection management",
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
      },
    },
    deployment: {
      eyebrow: "05 / DEPLOY ON YOUR TERMS",
      title: "Your knowledge. Your control.",
      intro:
        "Designed for organizations that need control of their knowledge environment, without giving up the convenience of conversational AI.",
      cards: [
        { title: "Self-hosted architecture", body: "Independently configure the AI agent application, user and organization data storage, and LLM inference to meet your security, infrastructure and performance requirements." },
        { title: "Access by design", body: "Manage account roles, user groups, folder grants and workspace membership." },
        { title: "Evidence before answers", body: "Treat document and tool outputs as reference data, and separate retrieval from original-source verification." },
      ],
    },
    roadmap: {
      eyebrow: "06 / FUTURE PLAN",
      title: "What's next",
      intro: "Features on our roadmap. Final scope and timing will be announced.",
      items: [
        { title: "Usage and audit", body: "Usage dashboards per workspace and user, plus an event log." },
        { title: "Web search and MCP", body: "Optional web search, kept apart from document sources, and an MCP client." },
        { title: "Embedded chat widget", body: "Put it on your own site, with quotas and allowed origins." },
      ],
    },
    integration: {
      eyebrow: "07 / SYSTEM INTEGRATION",
      title: "Connect your knowledge to your business systems.",
      intro: "WholeInOne’s tool-calling architecture is designed to connect to internal applications through configured read-only connectors. Ask in natural language and retrieve relevant data while respecting the permissions already defined in each source system.",
      diagramTitle: "How a system query works",
      stages: [
        { title: "WholeInOne", body: "Understand the user’s question and workspace context." },
        { title: "Tool-call trigger", body: "Match the request to an approved tool and its required parameters." },
        { title: "Permission check", body: "Map user groups to scoped connector accounts; the source system enforces its access rules." },
      ],
      access: "Authorized read-only requests",
      systems: [
        { code: "ERP", title: "Enterprise resource planning", question: "What is the status of PO-1042?", tool: "@erp.get_purchase_order" },
        { code: "CRM", title: "Customer relationship management", question: "What stage is opportunity OP-501 in?", tool: "@crm.get_opportunity" },
        { code: "SCM", title: "Supply chain management", question: "How much stock is available for SKU A-123?", tool: "@scm.get_inventory" },
        { code: "PLM", title: "Product lifecycle management", question: "Which revision of part P-210 is approved?", tool: "@plm.get_revision" },
        { code: "QMS", title: "Quality management system", question: "Did lot L-082 pass inspection?", tool: "@qms.get_inspection" },
        { code: "HRMS", title: "Human resource management system", question: "How many annual leave days do I have left?", tool: "@hrms.get_leave_balance" },
      ],
      triggerLabel: "Example Tool Call Trigger",
      result: { title: "Only authorized data returns to WholeInOne.", body: "Access is denied when permissions are insufficient. No write access is assumed." },
      note: "Connector availability, identity mapping and query restrictions depend on deployment and configuration.",
    },
    audiences: {
      eyebrow: "08 / WHO IT'S FOR",
      title: "Knowledge belongs everywhere.",
      intro: "From research teams to operational departments and content organizations.",
      items: [
        { title: "Academic", body: "Research corpora, teaching materials and lab knowledge." },
        { title: "Enterprise", body: "SOPs, product specifications and internal documentation." },
        { title: "Publishing", body: "Editorial references, archives and curated content." },
      ],
    },
    closing: { title: "Make your knowledge work for you.", body: "WholeInOne — Your Knowledge. Your AI.", cta: "Explore product" },
    footer: "Copyright© 2026 WholeInOne. All rights reserved.",
  },
};
