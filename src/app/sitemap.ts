import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.mes-solutions.dev";

  const routes = [
    "",
    "/services",
    "/about",
    "/work",
    "/work/constructflow",
    "/work/compass-crm",
    "/work/elite-ball-co",
    "/work/jw-chain-contractors",
    "/work/budnick-health-insurance",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
  }));
}
