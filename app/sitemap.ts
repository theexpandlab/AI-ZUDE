import type { MetadataRoute } from "next";
import { FACTS } from "@/content/facts";

const base = FACTS.buildSite;

export default function sitemap(): MetadataRoute.Sitemap {
  // Only routes that exist at deploy time. Extend as remaining Phase 2 pages
  // ship (/best-course-creation-agencies). "/build" is intentionally
  // absent — it 308-redirects to "/".
  const routes = [
    "",
    "/method",
    "/whats-included",
    "/pricing",
    "/results",
    "/faq",
    "/about",
    "/kajabi",
    "/skool",
    "/gohighlevel",
    "/compare/course-agency-vs-freelancer",
    "/compare/done-for-you-vs-diy-course-platform",
    "/compare/kajabi-vs-skool-vs-gohighlevel",
    "/best-course-creation-agencies",
    "/guides",
    "/guides/course-launch-agency-profit-split",
    "/guides/first-high-ticket-course-price",
    "/guides/course-launch-help-busy-founder",
    "/guides/fix-course-student-drop-off",
    "/guides/therapist-ce-course",
    "/guides/course-vs-cohort-vs-membership",
    "/guides/cost-to-hire-someone-to-build-an-online-course",
  ];
  const lastModified = new Date();
  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : 0.8,
  }));
}
