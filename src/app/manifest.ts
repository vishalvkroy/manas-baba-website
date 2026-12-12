import type { MetadataRoute } from "next";

/** Lets phones "Add to Home screen" with the right name, icon and colours. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "बाल व्यास मानस जी महाराज",
    short_name: "मानस जी महाराज",
    description: "श्रीराम कथा, श्रीमद्भागवत कथा एवं गौ सेवा: कथा कार्यक्रम, आयोजन एवं संपर्क",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f4ea",
    theme_color: "#542b2a",
    lang: "hi",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
