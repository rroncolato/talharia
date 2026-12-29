import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // landing estática da Coleção Presença em public/presenca
    return [
      { source: "/presenca", destination: "/presenca/index.html" },
      { source: "/stl", destination: "/stl/index.html" },
      { source: "/calendario-obrigado", destination: "/calendario-obrigado/index.html" },
      { source: "/home", destination: "/home/index.html" },
    ];
  },
};

export default nextConfig;
