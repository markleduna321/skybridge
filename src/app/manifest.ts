import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SkyBridge Business Solutions",
    short_name: "SkyBridge",
    description: "Your Partner in Business Growth",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f295c",
  };
}
