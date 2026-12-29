declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & {
      queue?: unknown[][];
      callMethod?: (...args: unknown[]) => void;
      push?: unknown;
      loaded?: boolean;
      version?: string;
    };
  }
}
let allowed = false;
const ga = import.meta.env.VITE_GA_ID as string | undefined;
const meta = import.meta.env.VITE_META_PIXEL_ID as string | undefined;
export function setConsent(accept: boolean) {
  allowed = accept;
  if (!accept) {
    if (ga) Object.assign(window, { ["ga-disable-" + ga]: true });
    window.gtag?.("consent", "update", {
      analytics_storage: "denied",
      ad_storage: "denied",
    });
    window.fbq?.("consent", "revoke");
    return;
  }
  if (ga) Object.assign(window, { ["ga-disable-" + ga]: false });
  window.gtag?.("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "denied",
  });
  window.fbq?.("consent", "grant");
  if (ga && /^G-[A-Z0-9]+$/.test(ga) && !document.getElementById("ga-script")) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer!.push(arguments);
    };
    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("config", ga, { send_page_view: true });
    const s = document.createElement("script");
    s.id = "ga-script";
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ga;
    document.head.append(s);
  }
  if (meta && /^\d+$/.test(meta) && !document.getElementById("meta-script")) {
    const q = ((...args: unknown[]) => {
      if (q.callMethod) q.callMethod(...args);
      else q.queue!.push(args);
    }) as NonNullable<Window["fbq"]>;
    q.queue = [];
    q.loaded = true;
    q.version = "2.0";
    window.fbq = q;
    q("init", meta);
    q("track", "PageView");
    const s = document.createElement("script");
    s.id = "meta-script";
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.append(s);
  }
}
export function track(event: string, params: Record<string, string> = {}) {
  if (!allowed) return;
  if (ga) window.gtag?.("event", event, params);
  if (meta) window.fbq?.("trackCustom", event, params);
}
