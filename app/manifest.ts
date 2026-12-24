import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Cortes Belverde",
    short_name: "Belverde",
    description: "Barbearia Cortes Belverde na Amora.",
    lang: "pt-PT",
    start_url: "/",
    display: "standalone",
    background_color: "#f3f3ef",
    theme_color: "#25292d",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
