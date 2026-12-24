import {
  Download,
  Globe,
  Home,
  Mail,
  Phone,
  Search,
  Settings,
  User,
  UserCog,
  Webhook,
  Sheet,
  BookOpen,
  Calculator,
  Ellipsis,
  Play,
  Users,
  Wrench,
  FileText,
  MessageSquare,
  Bot,
  Workflow,
  Code2,
  Database,
  Cpu,
  Layers3,
  Settings2,
  MessageCircle,
  Sparkles,
  Rocket,
  Check,
  FileJson,
  Video,
  Headphones,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import { createTheme } from "@mui/material/styles";
import { COLORS } from "../components/common/Colors";

export const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000/api/v1/";

export const STATUS = {
  DRAFT: "draft",
  PUBLISHED: "published",
};

export const APP_STATE = {
  HOME: "HOME",
  USER: "USER",
  ARTICLE: "ARTICLE",
  RESOURCES: "RESOURCES",
  BLOG: "BLOG",
};

export const ROLES = {
  ADMIN: "admin",
  USER: "user",
};

export const FONT_SIZES = ["12px", "14px", "16px", "18px", "20px"];

export const BUDGET_OPTIONS = [
  { title: "Under $2,000", value: "under_2k" },
  { title: "$2,000 - $5,000", value: "2k_5k" },
  { title: "$5,000 - $10,000", value: "5k_10k" },
  { title: "$10,000 - $25,000", value: "10k_25k" },
  { title: "Over $25,000", value: "over_25k" },
  { title: "Not Sure Yet", value: "not_sure" },
];

export const TIMELINE_OPTIONS = [
  { title: "ASAP", value: "asap" },
  { title: "Within 2 Weeks", value: "2_weeks" },
  { title: "Within 1 Month", value: "1_month" },
  { title: "1 - 3 Months", value: "1_3_months" },
  { title: "Flexible", value: "flexible" },
];

export const RESOURCE_STATUS_OPTIONS = [
  { value: STATUS.PUBLISHED, label: "Published" },
  { value: STATUS.DRAFT, label: "Draft" },
];

export const RESOURCE_TYPES = [
  {
    value: "documentation",
    label: "Documentation",
    icon: BookOpen,
  },
  {
    value: "tool_script",
    label: "Tool & Script",
    icon: Wrench,
  },
  {
    value: "community",
    label: "Community",
    icon: Users,
  },
  {
    value: "tutorial",
    label: "Tutorial",
    icon: Play,
  },
  {
    value: "template",
    label: "Template",
    icon: Calculator,
  },
];

export const UI = {
  bg: "#000000",
  panel: "#242421",
  panel2: "#2B2B28",
  border: "rgba(255,255,255,0.16)",
  muted: "#9A9894",
  text: "#F5F3EE",
  sub: "#C9C5BF",
  purple: "#5B4AC8",
  green: "#159F7B",
  orange: "#E35A32",
};

export const FILTERS = [
  { label: "All", value: "" },
  { label: "CASE STUDY", value: "case_study" },
  { label: "UPDATE NEWS", value: "update_news" },
  { label: "TECHNICAL GUIDE", value: "technical_guide" },
];

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#00C9A7" },
    secondary: { main: "#0ea5e9" },
    background: {
      default: "#060B14",
      paper: "#0D1525",
    },
    text: {
      primary: "#E8EDF5",
      secondary: "#8B9BB4",
    },
    divider: "rgba(255,255,255,0.07)",
  },
  typography: {
    fontFamily: "'Sora', 'Inter', sans-serif",
  },
  shape: {
    borderRadius: 12,
  },
});

export const TYPE_CONFIG = {
  documentation: {
    label: "Documentation",
    Icon: FileText,
    color: "#00C9A7",
    bg: "rgba(0,201,167,0.1)",
  },
  tool_script: {
    label: "Tools & Scripts",
    Icon: Wrench,
    color: "#0ea5e9",
    bg: "rgba(14,165,233,0.1)",
  },
  community: {
    label: "Community",
    Icon: MessageSquare,
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.1)",
  },
  tutorial: {
    label: "Tutorial",
    Icon: FileText,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)",
  },
  template: {
    label: "Template",
    Icon: FileText,
    color: "#38bdf8",
    bg: "rgba(56,189,248,0.1)",
  },
};

export const RESOURCE_TABS = [
  { value: "all", label: "All", Icon: FileText },
  { value: "documentation", label: "Documentation", Icon: BookOpen },
  { value: "tool_script", label: "Tools & Scripts", Icon: Wrench },
  { value: "community", label: "Community", Icon: MessageSquare },
  { value: "tutorial", label: "Tutorial", Icon: Play },
  { value: "template", label: "Template", Icon: Calculator },
];

export const faqs = [
  {
    question: "Do I need coding knowledge?",
    answer:
      "No. This workflow is designed to be used without coding knowledge. You only need to import the workflow and follow the setup guide.",
  },
  {
    question: "Does this workflow run on n8n Cloud or self-hosted?",
    answer:
      "Yes. It can run on both n8n Cloud and self-hosted n8n, as long as the required credentials and integrations are configured correctly.",
  },
  {
    question: "Will I receive future updates after purchase?",
    answer:
      "Yes. You will receive future workflow updates when improvements or fixes are released.",
  },
  {
    question: "What if I can't get the setup working?",
    answer:
      "You can follow the included documentation and walkthrough. If you still have trouble, support is available to help you complete the setup.",
  },
];

export const STACKS = [
  { icon: Bot, label: "AI Automation", color: "#14b8a6" },
  { icon: Workflow, label: "n8n Workflows", color: "#818cf8" },
  { icon: Code2, label: "API Integration", color: "#fb923c" },
  { icon: Database, label: "Database Systems", color: "#f472b6" },
  { icon: Cpu, label: "Server Scripts", color: "#14b8a6" },
  { icon: Layers3, label: "Scalable Architecture", color: "#818cf8" },
];

export const STATS = [
  { value: "500+", label: "Workflows Built" },
  { value: "120+", label: "Happy Clients" },
  { value: "99%", label: "Uptime Rate" },
  { value: "24h", label: "Support Response" },
];

export const SERVICES = [
  {
    icon: Workflow,
    tag: "01",
    title: "Workflow Marketplace",
    description:
      "Explore a growing library of premium n8n workflows built for real business use cases — from AI content pipelines and CRM automation to e-commerce, marketing, and internal operations.",
    items: [
      "Categorized workflow collections",
      "Advanced filters by difficulty, price, and release date",
      "Detailed setup documentation",
      "One-click JSON import",
    ],
    accent: "#14b8a6",
    glow: "rgba(20,184,166,0.07)",
    borderHover: "rgba(20,184,166,0.38)",
  },

  {
    icon: Settings2,
    tag: "02",
    title: "Custom Automation Solutions",
    description:
      "For businesses with unique processes, we design tailored automation systems based on your workflows, APIs, infrastructure, and operational goals.",
    items: [
      "Custom workflow architecture",
      "AI and API integrations",
      "Database and server automation",
      "End-to-end delivery support",
    ],
    accent: "#818cf8",
    glow: "rgba(129,140,248,0.07)",
    borderHover: "rgba(129,140,248,0.38)",
  },

  {
    icon: BookOpen,
    tag: "03",
    title: "Resources & Technical Tools",
    description:
      "Access practical documentation, deployment guides, scripts, and best practices to keep your automation systems stable, scalable, and easy to maintain.",
    items: [
      "Docker and PM2 setup guides",
      "Webhook configuration tutorials",
      "Backup and server scripts",
      "Community knowledge sharing",
    ],
    accent: "#fb923c",
    glow: "rgba(251,146,60,0.07)",
    borderHover: "rgba(251,146,60,0.38)",
  },

  {
    icon: MessageCircle,
    tag: "04",
    title: "Blog & Automation Insights",
    description:
      "Learn how modern automation improves productivity through case studies, technical tutorials, AI integration guides, and n8n workflow optimization tips.",
    items: [
      "Automation case studies",
      "n8n update news",
      "AI integration tutorials",
      "Security and performance tips",
    ],
    accent: "#f472b6",
    glow: "rgba(244,114,182,0.07)",
    borderHover: "rgba(244,114,182,0.38)",
  },
];

export const STEPS = [
  {
    num: "01",
    title: "Submit Request",
    detail:
      "Describe the problem, objectives, and time-consuming operations. No coding or technical spec knowledge required.",
    icon: FileText,
    visTitle: "Receive Request",
    visDesc: "Fill out the form, our team will contact you within 24 hours.",
    tags: ["Free Consultation", "No Coding Knowledge Required"],
  },

  {
    num: "02",
    title: "Receive Solution & Quote",
    detail:
      "We analyze the process, propose a suitable workflow, and send a clear quote within 48 hours.",
    icon: Sparkles,
    visTitle: "Solution Design",
    visDesc:
      "A workflow outline, timeline, and transparent costs are provided.",
    tags: ["Clear Quote", "Specific Timeline"],
  },

  {
    num: "03",
    title: "Build & Handover",
    detail:
      "Deployment, thorough testing, documentation handover, and 30-day support after workflow goes into use.",
    icon: Rocket,
    visTitle: "Complete Handover",
    visDesc: "Workflow ready to run, with full user manual.",
    tags: ["Thorough Testing", "30-Day Support"],
  },
];

export const USE_CASES = [
  {
    icon: Bot,
    color: "#a78bfa",
    label: "Internal AI Chatbot",
    desc: "Answers questions from your documents, SOPs and company policies, so employees no longer need to search manually.",
    tag: "Most popular",
  },
  {
    icon: Mail,
    color: "#38bdf8",
    label: "Email Automation",
    desc: "Automatically categorize, reply to and route emails based on context. Saves hours every day.",
    tag: "Quick win",
  },
  {
    icon: FileText,
    color: "#fbbf24",
    label: "Data Extraction",
    desc: "Read PDFs, invoices and forms, then import the data into your system with no manual copy-paste.",
    tag: "High ROI",
  },
  {
    icon: Workflow,
    color: "#2dd4bf",
    label: "CRM & API Integration",
    desc: "Connect n8n with HubSpot, Notion, Slack, Google Sheets and more than 400 other applications.",
    tag: "Highly customizable",
  },
];

export const BADGES = [
  "No-code setup",
  "Full integration support",
  "Dedicated team",
  "30-day free support",
];

export const QUOTE_PROMISES = [
  {
    icon: MessageCircle,
    title: "Reply within 24 hours",
    text: "Our team reviews your request and contacts you by email.",
  },
  {
    icon: FileText,
    title: "Clear quote within 48 hours",
    text: "A workflow outline, timeline and transparent costs.",
  },
  {
    icon: Headphones,
    title: "30-day support after handover",
    text: "Tested, documented and ready for your team to use.",
  },
];

export const STATSHOME = [
  { value: "120+", label: "Workflows" },
  { value: "2.4k", label: "Customers" },
  { value: "4.9★", label: "Average Rating" },
  { value: "48h", label: "Support" },
];

export const WORKFLOW_GRAPH = {
  fileName: "lead-qualification.json",
  message: "Workflow executed successfully · 1.2s",
  nodes: [
    { id: "webhook", title: "Webhook", subtitle: "New lead", icon: Webhook, color: "#f97316", x: 24, y: 168, width: 138 },
    { id: "agent", title: "AI Agent", subtitle: "Qualify lead", icon: Bot, color: "#a78bfa", x: 214, y: 168, width: 148 },
    { id: "slack", title: "Slack", subtitle: "Notify team", icon: MessageSquare, color: "#38bdf8", x: 412, y: 72, width: 130 },
    { id: "sheets", title: "Sheets", subtitle: "Append row", icon: Sheet, color: "#22c55e", x: 412, y: 264, width: 130 },
  ],
  edges: [
    { id: "webhook-agent", path: "M162 200 H214", delay: "0s" },
    { id: "agent-slack", path: "M362 200 C388 200 386 104 412 104", delay: "0.35s" },
    { id: "agent-sheets", path: "M362 200 C388 200 386 296 412 296", delay: "0.7s" },
  ],
};

export const CUSTOM_WORKFLOW_GRAPH = {
  fileName: "your-process.json",
  message: "Built, tested and handed over",
  nodes: [
    { id: "email", title: "Email", subtitle: "New invoice", icon: Mail, color: "#38bdf8", x: 24, y: 72, width: 138 },
    { id: "form", title: "Form", subtitle: "New request", icon: FileText, color: "#fbbf24", x: 24, y: 264, width: 138 },
    { id: "agent", title: "AI Agent", subtitle: "Your rules", icon: Bot, color: "#a78bfa", x: 214, y: 168, width: 148 },
    { id: "crm", title: "CRM", subtitle: "Sync record", icon: Database, color: "#f97316", x: 412, y: 72, width: 130 },
    { id: "chat", title: "Slack", subtitle: "Approval", icon: MessageSquare, color: "#22c55e", x: 412, y: 264, width: 130 },
  ],
  edges: [
    { id: "email-agent", path: "M162 104 C190 104 186 200 214 200", delay: "0s" },
    { id: "form-agent", path: "M162 296 C190 296 186 200 214 200", delay: "0.2s" },
    { id: "agent-crm", path: "M362 200 C388 200 386 104 412 104", delay: "0.5s" },
    { id: "agent-chat", path: "M362 200 C388 200 386 296 412 296", delay: "0.8s" },
  ],
};

export const CATEGORY_OPTIONS = [
  { title: "Marketing", value: "marketing" },
  { title: "AI Automation", value: "ai" },
  { title: "CRM", value: "crm" },
  { title: "E-commerce", value: "ecommerce" },
  { title: "Data", value: "data" },
  { title: "Productivity", value: "productivity" },
  { title: "Sales", value: "sales" },
  { title: "Finance", value: "finance" },
];

const CATEGORY_LABELS = Object.fromEntries(CATEGORY_OPTIONS.map((c) => [c.value, c.title]));
export const categoryLabel = (value) => {
  const key = String(value || "").trim().toLowerCase();
  if (!key) return "Workflow";
  return CATEGORY_LABELS[key] || key.charAt(0).toUpperCase() + key.slice(1);
};

export const BADGE_OPTIONS = [
  { title: "Hot", value: "hot" },
  { title: "New", value: "new" },
  { title: "Sale", value: "sale" },
  { title: "Featured", value: "featured" },
  { title: "Best Seller", value: "best-seller" },
  { title: "None", value: "none" },
];

export const PURCHASEITEMS = [
  {
    icon: FileJson,
    label: "n8n workflow .json file",
  },
  {
    icon: FileText,
    label: "Setup documentation",
  },
  {
    icon: Video,
    label: "Video walkthrough",
  },
  {
    icon: Headphones,
    label: "30-day author support",
  },
  {
    icon: RefreshCw,
    label: "Free lifetime updates",
  },
  {
    icon: ShieldCheck,
    label: "Commercial use license",
  },
];

export const N8N_COMMON_NODES = [
  "Facebook Lead Ads",
  "Google Forms",
  "HubSpot CRM",
  "Gmail",
  "Google Sheets",
  "HTTP Request",
  "If / Switch",
  "Set",
];

export const OPTIONS = [
  {
    id: "is_featured",
    title: "Featured resource",
    description: "Pin this resource to the top of listings",
  },
  {
    id: "allow_comments",
    title: "Allow comments",
    description: "Let users comment on this resource",
  },
  {
    id: "notify_subscribers",
    title: "Notify subscribers",
    description: "Send email notification on publish",
  },
];

export const ResourceSTATS = [
  {
    value: "48+",
    label: "Resources published",
  },
  {
    value: "12K+",
    label: "Total downloads",
  },
  {
    value: "98%",
    label: "Positive feedback",
  },
];

export const COLUMN_SIZE = 2;
export const VISIBLE_COLUMNS = 4;
export const VISIBLE_ITEMS = COLUMN_SIZE * VISIBLE_COLUMNS;

export const labelStyle = {
  fontSize: 16,
  fontWeight: 600,
  color: COLORS.BLACK,
  mb: 1.5,
  textAlign: "left",
  display: "block",
  whiteSpace: "nowrap",
};

/* Home */
export const WORKFLOW_PAGE_SIZE = 9;
export const WORKFLOW_FETCH_LIMIT = 100;
export const CATEGORY_ALL = "all";

export const WORKFLOW_SORT_OPTIONS = [
  { value: "popular", label: "Most popular" },
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
];

export const BADGE_STYLES = {
  hot: { label: "Hot", color: "#fb7185" },
  new: { label: "New", color: "#38bdf8" },
  sale: { label: "Sale", color: "#fbbf24" },
  featured: { label: "Featured", color: "#a78bfa" },
  "best-seller": { label: "Best seller", color: "#34d399" },
};

// Hues for the fallback cover of workflows without an image.
export const COVER_HUES = [168, 199, 258, 24, 330, 142];

export const HOME_STEPS = [
  {
    icon: Search,
    title: "Pick a workflow",
    text: "Browse production-ready templates by category, price or popularity.",
  },
  {
    icon: Download,
    title: "Import in one click",
    text: "Download the JSON, import it into n8n Cloud or self-hosted, add your credentials.",
  },
  {
    icon: Rocket,
    title: "Automate & scale",
    text: "Follow the setup guide and go live in minutes — with 30-day author support.",
  },
];

/* Layout */
export const CONTACTS = [
  { icon: Mail, text: "contact@n8n.io", href: "mailto:contact@n8n.io" },
  { icon: Phone, text: "+84 123 456 789", href: "tel:+84123456789" },
  { icon: Globe, text: "n8n.io", href: "https://n8n.io" },
  { icon: MessageCircle, text: "Zalo: n8nHub", href: "https://zalo.me" },
];

export const BREADCRUMB_ICONS = {
  home: Home,
  users: Users,
  user: User,
  settings: Settings,
  account: UserCog,
};

/* Blog */
export const BLOG_TRIM_FIELDS = [
  "title",
  "slug",
  "excerpt",
  "content",
  "thumbnail",
  "seo_title",
  "seo_description",
];

export const BLOG_INITIAL_VALUES = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  thumbnail: "",
  type: "",
  tags: [],
  seo_title: "",
  seo_description: "",
  status: "draft",
  is_featured: false,
  published_at: "",
};

export const BLOG_TYPE_COLORS = {
  case_study: "#60a5fa",
  news_update: "#34d399",
  technical_guide: "#fbbf24",
};
