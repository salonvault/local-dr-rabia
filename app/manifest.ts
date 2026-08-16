import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dr. Rabia Abid Mughal Dermatologist",
    short_name: "Dr. Rabia",
    description: "Evidence-based skin, hair, nail, and aesthetic dermatology care in Gujranwala.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F5F9FF",
    theme_color: "#0066B3",
  };
}
