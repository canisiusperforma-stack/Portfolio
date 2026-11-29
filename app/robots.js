import { profile } from "@/data/profile";

export default function robots() {
  const base = profile.siteUrl.replace(/\/$/, "");

  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
