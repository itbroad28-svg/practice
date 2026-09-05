export const SITE_NAME = "AutoCommerce";
export const SITE_TAGLINE = "AI Ecommerce Automation";

export const ORDER_STATUS_LABEL: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const ORDER_STATUS_COLOR: Record<string, string> = {
  pending: "amber",
  confirmed: "blue",
  processing: "orange",
  shipped: "teal",
  delivered: "green",
  cancelled: "red",
};

export const PAYMENT_STATUS_LABEL: Record<string, string> = {
  paid: "Paid",
  pending: "Pending",
  refunded: "Refunded",
  failed: "Failed",
};

export const VIDEO_STAGE_LABEL: Record<string, string> = {
  script: "Script Generated",
  voice: "Voice Generated",
  media: "Media Assets",
  rendering: "Video Rendering",
  ready: "Ready to Publish",
  published: "Published",
  failed: "Failed",
};

export const PLATFORM_LABEL: Record<string, string> = {
  tiktok: "TikTok",
  facebook: "Facebook",
  instagram: "Instagram",
};

export const CURRENCY = "PKR";
