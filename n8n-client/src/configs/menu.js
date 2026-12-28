import {
  Workflow,
  Wrench,
  BookOpen,
  Newspaper,
  Users,
  Info,
} from "lucide-react";

import { ROUTES } from "./routes";
import { APP_STATE, ROLES } from "./constants";

// `detailPrefix` keeps an item active on detail pages that live under another path.
const menuTop = [
  {
    mainTitle: "Workflows",
    mainIcon: Workflow,
    path: ROUTES.HOME,
    detailPrefix: "/articles/",
  },
  {
    mainTitle: "Custom Built",
    mainIcon: Wrench,
    path: ROUTES.CUSTOM_BUILT,
  },
  {
    mainTitle: "Resources",
    mainIcon: BookOpen,
    path: ROUTES.RESOURCES,
  },
  {
    mainTitle: "Blog",
    mainIcon: Newspaper,
    path: ROUTES.BLOG,
    detailPrefix: "/blogs/",
  },
  {
    mainTitle: "About Us",
    mainIcon: Info,
    path: ROUTES.ABOUT,
  },
];

const menuAdmin = [
  {
    mainTitle: "Workflows",
    mainIcon: Workflow,
    appState: APP_STATE.ARTICLE,
    path: ROUTES.ARTICLE.LIST,
    roles: [ROLES.ADMIN],
  },
  {
    mainTitle: "Blog",
    mainIcon: Newspaper,
    appState: APP_STATE.BLOG,
    path: ROUTES.BLOG_ADMIN.LIST,
    roles: [ROLES.ADMIN],
  },
  {
    mainTitle: "Resources",
    mainIcon: BookOpen,
    appState: APP_STATE.RESOURCES,
    path: ROUTES.RESOURCE.LIST,
    roles: [ROLES.ADMIN],
  },
  {
    mainTitle: "Users",
    mainIcon: Users,
    appState: APP_STATE.USER,
    path: ROUTES.USER.LIST,
    roles: [ROLES.ADMIN],
  },
];

const menuConfigs = {
  topBar: menuTop,
  menuAdminBar: menuAdmin,
};

export default menuConfigs;
