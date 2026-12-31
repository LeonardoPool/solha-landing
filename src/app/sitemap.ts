import type { MetadataRoute } from "next";

const BASE_URL = "https://solha.mx";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/cotizador", "/galeria", "/inversion", "/contacto"];
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
