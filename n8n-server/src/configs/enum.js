export const USER_ROLE = {
  ADMIN: "admin",
  USER: "user",
};

export const USER_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
};

export const USER_SEARCH_FIELDS = ["display_name", "email", "phone"];

export const ARTICLE_STATUS = {
  DRAFT: "draft",
  PUBLISHED: "published",
};

export const ARTICLE_BADGES = ["hot", "new", "sale", "featured", "best-seller", "none"];

// _id breaks ties so that pagination stays stable.
export const ARTICLE_SORT = { createdAt: -1, _id: -1 };

export const ARTICLE_SEARCH_FIELDS = ["title"];

export const ORDER_STATUS = {
  PENDING: "pending",
  PAID: "paid",
  EXPIRED: "expired",
  CANCELLED: "cancelled",
};

// A buyer may still be paying for an order this recent.
export const ORDER_PAYMENT_WINDOW_MS = 24 * 60 * 60 * 1000;

export const RESOURCE_TYPES = {
  DOCUMENTATION: "documentation",
  TOOL_SCRIPT: "tool_script",
  COMMUNITY: "community",
  TUTORIAL: "tutorial",
  TEMPLATE: "template",
};

export const RESOURCE_STATUS = {
  DRAFT: "draft",
  PUBLISHED: "published",
};

// _id breaks ties so that pagination stays stable.
export const RESOURCE_SORTS = {
  newest: { createdAt: -1, _id: -1 },
  featured: { is_featured: -1, createdAt: -1, _id: -1 },
};

export const RESOURCE_SEARCH_FIELDS = ["title", "description", "tags"];

export const BLOG_TYPES = {
  CASE_STUDY: "case_study",
  UPDATE_NEWS: "update_news",
  TECHNICAL_GUIDE: "technical_guide",
};

export const BLOG_STATUS = {
  DRAFT: "draft",
  PUBLISHED: "published",
};

// _id breaks ties so that pagination stays stable.
export const BLOG_SORT = { createdAt: -1, _id: -1 };

export const BLOG_SEARCH_FIELDS = ["title", "excerpt", "tags"];

// Keys must match BUDGET_OPTIONS and TIMELINE_OPTIONS in n8n-client.
export const QUOTE_BUDGETS = {
  under_2k: "Under $2,000",
  "2k_5k": "$2,000 - $5,000",
  "5k_10k": "$5,000 - $10,000",
  "10k_25k": "$10,000 - $25,000",
  over_25k: "Over $25,000",
  not_sure: "Not Sure Yet",
};

export const QUOTE_TIMELINES = {
  asap: "ASAP",
  "2_weeks": "Within 2 Weeks",
  "1_month": "Within 1 Month",
  "1_3_months": "1 - 3 Months",
  flexible: "Flexible",
};
