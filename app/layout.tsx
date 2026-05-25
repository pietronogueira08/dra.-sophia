import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://drasophiapessanha.com.br"),
  title: "Dra. Sophia Pessanha — Ginecologia & Obstetrícia | Campos dos Goytacazes - RJ",
  description:
    "Consultas de Ginecologia Geral, Preventiva e Obstetrícia (Pré-natal de Alto Risco) com a Dra. Sophia Rangel Pessanha em Campos dos Goytacazes - RJ. Agende sua consulta com cuidado personalizado e excelência clínica.",
  keywords: [
    "ginecologista campos dos goytacazes",
    "obstetra campos dos goytacazes",
    "pré-natal alto risco campos rj",
    "dra sophia pessanha",
    "ginecologia obstetrícia campos rj",
    "consulta ginecológica fmc",
  ],
  authors: [{ name: "Dra. Sophia Rangel Pessanha" }],
  creator: "Consultório Dra. Sophia Pessanha",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://drasophiapessanha.com.br",
    siteName: "Dra. Sophia Pessanha",
    title: "Dra. Sophia Pessanha — Ginecologia & Obstetrícia",
    description:
      "Cuidado médico feminino com acolhimento e excelência clínica. Ginecologia Geral e Obstetrícia em Campos dos Goytacazes - RJ.",
    images: [
      {
        url: "/images/sophia-jaleco.jpg",
        width: 1200,
        height: 630,
        alt: "Dra. Sophia Pessanha — Ginecologista e Obstetra",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dra. Sophia Pessanha — Ginecologia & Obstetrícia",
    description: "Cuidado médico feminino com acolhimento e excelência clínica.",
    images: ["/images/sophia-jaleco.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalClinic",
      "@id": "https://drasophiapessanha.com.br/#clinic",
      name: "Consultório Dra. Sophia Pessanha",
      description:
        "Consultório especializado em Ginecologia Geral, Preventiva e Obstetrícia com Pré-natal de Alto Risco.",
      url: "https://drasophiapessanha.com.br",
      telephone: "+552299829-0604",
      medicalSpecialty: [
        "https://schema.org/Obstetrics",
        "https://schema.org/Gynecology",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Campos dos Goytacazes",
        addressRegion: "RJ",
        addressCountry: "BR",
      },
      areaServed: {
        "@type": "City",
        name: "Campos dos Goytacazes",
      },
      image: "https://drasophiapessanha.com.br/images/sophia-jaleco.jpg",
    },
    {
      "@type": "Physician",
      "@id": "https://drasophiapessanha.com.br/#physician",
      name: "Dra. Sophia Rangel Pessanha",
      jobTitle: "Médica Ginecologista e Obstetra",
      medicalSpecialty: [
        "https://schema.org/Gynecology",
        "https://schema.org/Obstetrics",
      ],
      worksFor: {
        "@id": "https://drasophiapessanha.com.br/#clinic",
      },
      image: "https://drasophiapessanha.com.br/images/sophia-jaleco.jpg",
      url: "https://drasophiapessanha.com.br",
      sameAs: ["https://wa.me/5522998290604"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
