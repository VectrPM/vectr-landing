/**
 * The landing page lives at vectr.so; the product lives at app.vectr.so.
 * Every link that leaves marketing for the product goes through here.
 */
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://app.vectr.so").replace(/\/$/, "");

export const LOGIN_URL = `${APP_URL}/login`;
export const SIGNUP_URL = `${APP_URL}/signup`;
export const DASHBOARD_URL = `${APP_URL}/dashboard`;

export const REQUEST_ACCESS_URL = "https://forms.gle/eVfHgDwYh9wwbwEM6";
