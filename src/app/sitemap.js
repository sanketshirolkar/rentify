import { fetchJSON } from "./lib/api";

export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  // Minimal, safe entries. We won’t block the build if json-server is down.
  let properties = [];
  try {
    properties = await fetchJSON("/properties?_sort=datePosted&_order=desc");
  } catch {
    properties = [];
  }

  const staticRoutes = [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/properties`, lastModified: new Date() },
    { url: `${base}/properties?highlight=true`, lastModified: new Date() },
    { url: `${base}/login`, lastModified: new Date() },
    { url: `${base}/register`, lastModified: new Date() },
  ];

  const propertyRoutes = properties.map((p) => ({
    url: `${base}/properties/${p.id}`,
    lastModified: p.datePosted ? new Date(p.datePosted) : new Date(),
  }));

  return [...staticRoutes, ...propertyRoutes];
}