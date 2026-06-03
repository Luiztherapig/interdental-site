type TrackingEventName = "PageView" | "Contact" | "SelectPlan";

type TrackingParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

let metaPixelInitialized = false;
let gtmInitialized = false;

const appendScript = (id: string, src: string) => {
  if (document.getElementById(id)) {
    return;
  }

  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
};

export const initMarketingTracking = () => {
  const metaPixelId = import.meta.env.VITE_META_PIXEL_ID;
  const gtmId = import.meta.env.VITE_GTM_ID;

  if (metaPixelId && !metaPixelInitialized) {
    const fbq =
      window.fbq ||
      function (...args: unknown[]) {
        (fbq as unknown as { queue: unknown[] }).queue.push(args);
      };

    if (!window.fbq) {
      (fbq as unknown as { queue: unknown[] }).queue = [];
      (fbq as unknown as { loaded: boolean }).loaded = true;
      (fbq as unknown as { version: string }).version = "2.0";
      window.fbq = fbq;
      window._fbq = fbq;
    }

    window.fbq("init", metaPixelId);
    appendScript("meta-pixel-script", "https://connect.facebook.net/en_US/fbevents.js");
    metaPixelInitialized = true;
  }

  if (gtmId && !gtmInitialized) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    appendScript("gtm-script", `https://www.googletagmanager.com/gtm.js?id=${gtmId}`);
    gtmInitialized = true;
  }
};

export const trackMarketingEvent = (eventName: TrackingEventName, params: TrackingParams = {}) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });

  if (!window.fbq) {
    return;
  }

  if (eventName === "SelectPlan") {
    window.fbq("trackCustom", eventName, params);
    return;
  }

  window.fbq("track", eventName, params);
};
