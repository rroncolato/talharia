import type { Metadata } from "next";
import { Jost } from "next/font/google";
import Craques from "./craques";
import "./craques.css";

const jost = Jost({ subsets: ["latin"], variable: "--jost", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://talharia.com.br"),
  alternates: { canonical: "/craques" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/craques",
    siteName: "Talharia",
    title: "Banco dos Craques | Mini mascotes de futebol",
    description: "Pequenos no tamanho. Gigantes na torcida. R$ 20,00 a unidade no lançamento.",
    images: [{ url: "/craques/compartilhar.jpg", width: 1200, height: 630, alt: "Três mini mascotes de futebol sentados no banco de reservas" }],
  },
  twitter: { card: "summary_large_image" },
  title: "Banco dos Craques | Mini mascotes de futebol | Talharia",
  description:
    "Pequenos no tamanho. Gigantes na torcida. Mini mascotes de futebol com 5 cm, impressos em 3D pela Talharia, em Goiânia. R$ 20,00 a unidade no lançamento.",
};

export const viewport = { themeColor: "#0b0c0b" };

export default function Page() {
  return (
    <div lang="pt-BR" className={`bc ${jost.variable}`}>
      <Craques />
    </div>
  );
}
