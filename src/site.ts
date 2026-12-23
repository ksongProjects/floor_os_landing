import { siteUrl } from "@/site-url";

/** Links and copy shared across the landing page. Change them here, not in components. */
export const SITE = {
  name: "FloorOS",
  description:
    "FloorOS shows what is stuck on your production floor, why, and who can act. Find the " +
    "bottleneck, close the gaps between jobs, and see every site live.",
  platformUrl: "https://prod.flooros.dev",
  signInUrl: "https://prod.flooros.dev/login",
  androidAppUrl:
    "https://github.com/ksongProjects/production_floor_android/releases/latest/download/production-floor.apk",
  /** Public status page (UptimeRobot), outside our own hosting so it loads during outages. */
  statusUrl: "https://stats.uptimerobot.com/mfL8H7OSSJ",
} as const;

/** In-page contact form section. */
export const contactFormHref = "#contact";

/**
 * Contact form backend (Web3Forms). The access key is public by design: it only lets someone
 * send mail to the inbox it was created for, and that address is never on the page. Set
 * NEXT_PUBLIC_WEB3FORMS_KEY in Vercel; without it the form shows but cannot be sent.
 */
export const CONTACT_FORM = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
  redirectUrl: `${siteUrl}/thanks`,
} as const;
