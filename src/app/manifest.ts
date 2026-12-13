import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shree Ram Pavitra Bhojanalaya | श्री राम पवित्र भोजनालय",
    short_name: "Shree Ram Bhojanalaya",
    description:
      "Authentic Pure Vegetarian Indian & Rajasthani dining on Benar Rd, Sarna Doongar, Jaipur for over 35 years.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFDF9",
    theme_color: "#EF5A24",
    icons: [
      {
        src: "/favicon.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
