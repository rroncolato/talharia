import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/home", destination: "/", permanent: false }];
  },
  async rewrites() {
    // landing estática da Coleção Presença em public/presenca
    return [
      { source: "/presenca", destination: "/presenca/index.html" },
      { source: "/stl", destination: "/stl/index.html" },
      { source: "/cadastro", destination: "/cadastro/index.html" },
      { source: "/calendario-obrigado", destination: "/calendario-obrigado/index.html" },
      { source: "/", destination: "/home/index.html" },
    ];
  },
};

export default nextConfig;
