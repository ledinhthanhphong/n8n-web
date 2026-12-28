export const messageGeneral = {
  SOMETHING_WRONG: "An unexpected error occurred",
  ACCESS_DENIED: "Access denied. You do not have permission",
  UNAUTHORIZED: "Unauthorized",
  INVALID_SIGNATURE: "Invalid webhook signature",
  ROUTE_NOT_FOUND: "The requested resource was not found on the server",
  ORIGIN_NOT_ALLOWED: "Not allowed by CORS",
  INVALID_ID: "Invalid ID format",
  DUPLICATE_VALUE: "Duplicate field value entered",
};

export const messageRequired = (string) => `${string} is required`;

export const messageInvalid = (string) => `${string} is invalid`;

export const messageNotFound = (string) => `${string} not found`;

export const messageExisted = (string) => `${string} already exists`;

export const messageUser = {
  USER_LOGIN_FAILED: "Invalid email or password",
  USER_EXISTED_WITH_EMAIL: "A user with this email already exists",
  USER_EXISTED_WITH_PHONE: "A user with this phone number already exists",
  USER_DOES_NOT_EXIST: "User does not exist",
  PASSWORD_OLD_INCORRECT: "Current password is incorrect",
  PASSWORD_CONFIRM_NOT_MATCH: "New password and confirmation do not match",
  PASSWORD_CHANGED: "Password has been changed successfully",
  USER_DELETED: "User has been deleted successfully",
  USER_INACTIVE: "Account is inactive. Please contact the administrator",
};

export const messageArticle = {
  HAS_ORDERS: "This workflow has orders. Unpublish it instead so that buyers keep their download",
};

export const BLOG_MESSAGES = {
  CREATE_SUCCESS: "Create blog successfully",
  GET_ALL_SUCCESS: "Get blogs successfully",
  GET_SUCCESS: "Get blog successfully",
  UPDATE_SUCCESS: "Update blog successfully",
  DELETE_SUCCESS: "Delete blog successfully",
};

export const RESOURCE_MESSAGES = {
  CREATE_SUCCESS: "Create resource successfully",
  GET_LIST_SUCCESS: "Get resources successfully",
  GET_STATS_SUCCESS: "Get resource stats successfully",
  GET_SUCCESS: "Get resource successfully",
  UPDATE_SUCCESS: "Update resource successfully",
  DELETE_SUCCESS: "Delete resource successfully",
};

export const QUOTE_MESSAGES = {
  CREATE_SUCCESS: "Quote request sent successfully",
};

export const SUBSCRIBE_MESSAGES = {
  SUBSCRIBE_SUCCESS: "Subscribed successfully",
};
