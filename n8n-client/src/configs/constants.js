import {
  BriefcaseBusiness,
  Download,
  Globe,
  Home,
  Mail,
  Newspaper,
  Phone,
  Search,
  Settings,
  User,
  UserCog,
  Webhook,
  Sheet,
  BookOpen,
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

import { ROUTES } from "./routes";

export const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000/api/v1/";

export const STATUS = {
  DRAFT: "draft",
  PUBLISHED: "published",
};

export const STATUS_LABELS = {
  [STATUS.PUBLISHED]: "Published",
  [STATUS.DRAFT]: "Draft",
};

export const STATUS_TABS = [
  { value: "", label: "All" },
  { value: STATUS.PUBLISHED, label: "Published" },
  { value: STATUS.DRAFT, label: "Draft" },
];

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

export const RESOURCE_TYPES = [
  { value: "documentation", label: "Documentation", icon: BookOpen, color: "#2dd4bf" },
  { value: "tool_script", label: "Tools & Scripts", icon: Wrench, color: "#38bdf8" },
  { value: "community", label: "Community", icon: Users, color: "#a78bfa" },
  { value: "tutorial", label: "Tutorial", icon: Play, color: "#fbbf24" },
  { value: "template", label: "Template", icon: Layers3, color: "#fb7185" },
];

export const RESOURCE_PAGE_SIZE = 12;
export const RESOURCE_ADMIN_PAGE_SIZE = 10;
export const RESOURCE_MAX_TAGS = 10;

export const RESOURCE_INITIAL_VALUES = {
  title: "",
  slug: "",
  description: "",
  content: "",
  type: "community",
  tags: [],
  status: STATUS.PUBLISHED,
  thumbnail: "",
  thumbnail_file: null,
  download_url: "",
  external_url: "",
  is_featured: false,
};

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
  { icon: Bot, label: "AI Automation" },
  { icon: Workflow, label: "n8n Workflows" },
  { icon: Code2, label: "API Integration" },
  { icon: Database, label: "Database Systems" },
  { icon: Cpu, label: "Server Scripts" },
  { icon: Layers3, label: "Scalable Architecture" },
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
    title: "Workflow Marketplace",
    description:
      "Explore a growing library of premium n8n workflows built for real business use cases — from AI content pipelines and CRM automation to e-commerce, marketing, and internal operations.",
    items: [
      "Categorized workflow collections",
      "Advanced filters by difficulty, price, and release date",
      "Detailed setup documentation",
      "One-click JSON import",
    ],
    color: "#2dd4bf",
    path: ROUTES.HOME,
    linkLabel: "Browse workflows",
  },
  {
    icon: Settings2,
    title: "Custom Automation Solutions",
    description:
      "For businesses with unique processes, we design tailored automation systems based on your workflows, APIs, infrastructure, and operational goals.",
    items: [
      "Custom workflow architecture",
      "AI and API integrations",
      "Database and server automation",
      "End-to-end delivery support",
    ],
    color: "#a78bfa",
    path: ROUTES.CUSTOM_BUILT,
    linkLabel: "Request a custom build",
  },
  {
    icon: BookOpen,
    title: "Resources & Technical Tools",
    description:
      "Access practical documentation, deployment guides, scripts, and best practices to keep your automation systems stable, scalable, and easy to maintain.",
    items: [
      "Docker and PM2 setup guides",
      "Webhook configuration tutorials",
      "Backup and server scripts",
      "Community knowledge sharing",
    ],
    color: "#fbbf24",
    path: ROUTES.RESOURCES,
    linkLabel: "Explore resources",
  },
  {
    icon: MessageCircle,
    title: "Blog & Automation Insights",
    description:
      "Learn how modern automation improves productivity through case studies, technical tutorials, AI integration guides, and n8n workflow optimization tips.",
    items: [
      "Automation case studies",
      "n8n update news",
      "AI integration tutorials",
      "Security and performance tips",
    ],
    color: "#38bdf8",
    path: ROUTES.BLOG,
    linkLabel: "Read the blog",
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

/* Home */
export const WORKFLOW_PAGE_SIZE = 9;
export const CATEGORY_ALL = "all";

export const WORKFLOW_SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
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
export const BLOG_INITIAL_VALUES = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  thumbnail: "",
  thumbnail_file: null,
  type: "",
  tags: [],
  seo_title: "",
  seo_description: "",
  status: STATUS.DRAFT,
  is_featured: false,
};

export const BLOG_TYPES = [
  { value: "case_study", label: "Case study", icon: BriefcaseBusiness, color: "#38bdf8" },
  { value: "update_news", label: "Update news", icon: Newspaper, color: "#34d399" },
  { value: "technical_guide", label: "Technical guide", icon: Code2, color: "#fbbf24" },
];

export const BLOG_PAGE_SIZE = 9;
export const BLOG_ADMIN_PAGE_SIZE = 10;
export const BLOG_MAX_TAGS = 10;
export const BLOG_RELATED_LIMIT = 3;
export const BLOG_TOPIC_LIMIT = 12;

/* Auth */
export const REGISTER_INITIAL_VALUES = {
  full_name: "",
  email: "",
  phone: "",
  password: "",
  password_confirm: "",
};

export const PASSWORD_INITIAL_VALUES = {
  old_password: "",
  new_password: "",
  new_password_repeat: "",
};

/* Edges meet the auth card halfway down its left and right sides. */
export const AUTH_BACKDROP_GRAPHS = [
  {
    side: "left",
    nodes: [
      { id: "email", title: "Email", subtitle: "New message", icon: Mail, color: "#38bdf8", x: 116, y: 38, width: 148 },
      { id: "webhook", title: "Webhook", subtitle: "New lead", icon: Webhook, color: "#f97316", x: 20, y: 228, width: 138 },
      { id: "form", title: "Form", subtitle: "New request", icon: FileText, color: "#fbbf24", x: 116, y: 418, width: 148 },
    ],
    edges: [
      { id: "email-card", path: "M264 70 C360 70 320 260 420 260", delay: "0s" },
      { id: "webhook-card", path: "M158 260 H420", delay: "-0.8s" },
      { id: "form-card", path: "M264 450 C360 450 320 260 420 260", delay: "-1.6s" },
    ],
  },
  {
    side: "right",
    nodes: [
      { id: "agent", title: "AI Agent", subtitle: "Qualify lead", icon: Bot, color: "#a78bfa", x: 156, y: 38, width: 148 },
      { id: "slack", title: "Slack", subtitle: "Notify team", icon: MessageSquare, color: "#f472b6", x: 260, y: 228, width: 140 },
      { id: "sheets", title: "Sheets", subtitle: "Append row", icon: Sheet, color: "#22c55e", x: 156, y: 418, width: 148 },
    ],
    edges: [
      { id: "card-agent", path: "M0 260 C100 260 60 70 156 70", delay: "-0.4s" },
      { id: "card-slack", path: "M0 260 H260", delay: "-1.2s" },
      { id: "card-sheets", path: "M0 260 C100 260 60 450 156 450", delay: "-2s" },
    ],
  },
];

/* Users */
export const USER_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
};

export const USER_STATUS_LABELS = {
  [USER_STATUS.ACTIVE]: "Active",
  [USER_STATUS.INACTIVE]: "Inactive",
};

export const USER_STATUS_TABS = [
  { value: "", label: "All" },
  { value: USER_STATUS.ACTIVE, label: "Active" },
  { value: USER_STATUS.INACTIVE, label: "Inactive" },
];

export const USER_PAGE_SIZE = 10;

/* Articles */
export const ARTICLE_PAGE_SIZE = 10;
export const ARTICLE_MAX_INTEGRATIONS = 10;

/* image and workflow are the saved URLs; the _file fields hold newly picked files. */
export const ARTICLE_INITIAL_VALUES = {
  title: "",
  slug: "",
  description: "",
  category: "",
  badge: "none",
  price: "",
  discount: "",
  node_count: "",
  integrations: [],
  requirements: "",
  status: STATUS.DRAFT,
  featured: false,
  image: "",
  workflow: "",
  image_file: null,
  workflow_file: null,
};

export const ARTICLE_COVER_TYPE = { icon: Workflow, color: "#2dd4bf" };
