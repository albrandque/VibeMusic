import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Domínios permitidos para imagens externas (capas de álbuns)
    remotePatterns: [
      { protocol: "https", hostname: "i.scdn.co" },                  // Spotify
      { protocol: "https", hostname: "lastfn.freetls.fastly.net" },  // Last.fm
      { protocol: "https", hostname: "is1-ssl.mz.static.com" },      // iTunes/Apple
      { protocol: "https", hostname: "*.mzstatic.com" },
    ],
  },
  // Headers de segurança aplicados em todas as rotas
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geoLocation=()" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: https: blob:",
              "media-src 'self' https://api.openai.com https://api.spotify.com https://ws.audioscrobbler.com",
            ].join("; ")
          },
        ],
      },
    ];
  },
};