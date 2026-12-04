// The text of the landing page in both languages. Every claim describes a feature that the product has shipped.

export type Lang = "zh-TW" | "en";

export interface Feature {
  title: string;
  body: string;
}

export interface Copy {
  htmlLang: string;
  path: string;
  title: string;
  description: string;
  logoLabel: string;
  switchLabel: string;
  switchTo: string;
  headline: string;
  lead: string;
  featuresTitle: string;
  features: Feature[];
  flowTitle: string;
  flow: Feature[];
  footer: string;
}

export const COPY: Record<Lang, Copy> = {
  "zh-TW": {
    htmlLang: "zh-Hant-TW",
    path: "/",
    title: "WholeInOne｜組織文件的對話助理",
    description: "WholeInOne 架設在組織自己的伺服器上，讓成員用對話查詢內部文件，每個回答都附上來源文件與頁碼。",
    logoLabel: "WholeInOne",
    switchLabel: "English",
    switchTo: "/en/",
    headline: "用對話查詢組織的所有文件",
    lead: "WholeInOne 架設在組織自己的伺服器上。成員在 workspace 裡提問，它先搜尋文件、讀過原文再回答，並標出引用的文件與頁碼；文件裡找不到的，它會直接說找不到。",
    featuresTitle: "功能",
    features: [
      {
        title: "回答附上來源",
        body: "每個回答都引用來源文件的標題與頁碼，可以直接打開原文與原圖核對。文件裡沒有相關內容時，它會明說，而不是猜測。",
      },
      {
        title: "架設在組織內部",
        body: "伺服器、資料庫與文件都在組織自己的主機上，模型服務也由組織自行設定。",
      },
      {
        title: "多種文件格式",
        body: "支援有文字層的 PDF、掃描 PDF 的 OCR、Office 文件、純文字與 Markdown。上傳後在背景處理，可以看到進度與錯誤原因。",
      },
      {
        title: "Workspace 與權限",
        body: "從共用的文件樹選出資料夾或個別文件組成 workspace。帳號有角色與群組，workspace 有擁有者、策展人與成員。",
      },
      {
        title: "可靠的對話",
        body: "回答以串流顯示，可以隨時停止或補充訊息。對話在伺服器上執行，重新整理頁面或換一台裝置都能接著看。",
      },
      {
        title: "回饋與常見問題",
        body: "成員可以為回答評分，並標出有問題的段落；策展人據此整理 workspace 的常見問題（FAQ）。",
      },
    ],
    flowTitle: "回答的方式",
    flow: [
      { title: "搜尋", body: "在 workspace 選定的文件裡搜尋相關段落。" },
      { title: "讀原文", body: "回到原始文件讀取搜尋到的段落與圖片。" },
      { title: "回答並引用", body: "根據讀到的內容回答，標出文件與頁碼。" },
    ],
    footer: "© WholeInOne. 保留所有權利。",
  },
  en: {
    htmlLang: "en",
    path: "/en/",
    title: "WholeInOne | Chat with your organization's documents",
    description:
      "WholeInOne runs on your organization's own server. Members ask questions about internal documents, and every answer cites its source document and page.",
    logoLabel: "WholeInOne",
    switchLabel: "中文",
    switchTo: "/",
    headline: "Ask your organization's documents",
    lead: "WholeInOne runs on your organization's own server. Members ask questions in a workspace. It searches the documents, reads the source, and answers with the document and page it used. If the documents do not cover a question, it says so.",
    featuresTitle: "Features",
    features: [
      {
        title: "Answers with sources",
        body: "Every answer cites the title and page of its source document, and the original text and images open beside it. If the documents have nothing relevant, it says so instead of guessing.",
      },
      {
        title: "Hosted by you",
        body: "The server, the database, and the documents stay on your own machine. Your organization also configures the model services.",
      },
      {
        title: "Many document formats",
        body: "PDF with a text layer, OCR for scanned PDF, Office documents, plain text, and Markdown. Processing runs in the background and shows its progress and any errors.",
      },
      {
        title: "Workspaces and permissions",
        body: "A workspace selects folders or single documents from a shared document tree. Accounts have roles and groups; workspaces have owners, curators, and members.",
      },
      {
        title: "Dependable conversations",
        body: "Answers stream as they are written, and you can stop a run or add a message at any time. Runs execute on the server, so a reload or another device picks up where you were.",
      },
      {
        title: "Feedback and FAQ",
        body: "Members rate answers and mark the passages that are wrong. Curators use this to keep the FAQ of the workspace.",
      },
    ],
    flowTitle: "How it answers",
    flow: [
      { title: "Search", body: "It searches the documents that the workspace selects." },
      { title: "Read the source", body: "It reads the matching passages and images in the original document." },
      { title: "Answer and cite", body: "It answers from what it read, and names the document and page." },
    ],
    footer: "© WholeInOne. All rights reserved.",
  },
};
