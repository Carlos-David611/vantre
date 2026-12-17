export default function manifest() {
  return {
    name: "Vantre Studio di design",
    short_name: "Vantre",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0b0c",
    theme_color: "#0b0b0c",
    lang: "it",
    icons: [
      { src: "/icone/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icone/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icone/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
