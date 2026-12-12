import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HYETAS",
    short_name: "HYETAS",
    description: "Have you ever seen a man throw a shoe — household load, lifted.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#14110e",
    theme_color: "#14110e",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}

// (touched to sync the build sandbox — harmless, delete any time)
