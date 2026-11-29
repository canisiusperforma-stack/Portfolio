import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function sitemap() {
  const base = profile.siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  const staticRoutes = ["", "/about", "/projects", "/contact"].map((path) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${base}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes];
}
