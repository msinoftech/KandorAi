import type { MetadataRoute } from "next";
import { BASE_URL } from "../lib/config";

const base = BASE_URL.replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    { url: base, priority: 1, changeFrequency: "weekly" },
    { url: `${base}/ai-agents`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${base}/ai-bookkeeping`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${base}/about-us`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/pricing`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${base}/fractional-cfo-services`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/payroll-services`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/bookkeeping-services`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/tax-preparation-services`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/privacy-policy`, priority: 0.5, changeFrequency: "yearly" },
  ];

  return routes;
}
