import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { resolveSiteUrl } from "../lib/site-url";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = resolveSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MAMIZARA Henri Canisius — Ingénieur MLOps",
    template: "%s | MAMIZARA Henri Canisius",
  },
  description:
    "Ingénierie de l'intelligence. Déployer l'avenir. Portfolio d'un ingénieur MLOps spécialisé en Machine Learning, IA et systèmes intelligents déployés en production.",
  keywords: [
    "MLOps",
    "Machine Learning",
    "Intelligence Artificielle",
    "Deep Learning",
    "MLflow",
    "Docker",
    "Kubernetes",
    "Python",
    "FastAPI",
    "Portfolio",
    "Henri Canisius Mamizara",
  ],
  authors: [{ name: "MAMIZARA Henri Canisius" }],
  creator: "MAMIZARA Henri Canisius",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "MAMIZARA Henri Canisius — Portfolio",
    title: "MAMIZARA Henri Canisius — Ingénierie de l'intelligence. Déployer l'avenir.",
    description:
      "Je transforme des modèles expérimentaux en systèmes intelligents fiables, évolutifs et prêts pour la production.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MAMIZARA Henri Canisius — Ingénieur MLOps",
    description: "Ingénierie de l'intelligence. Déployer l'avenir.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#05070D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-void focus:px-4 focus:py-2 focus:text-sm focus:text-ink focus:ring-2 focus:ring-cyan-glow"
        >
          Aller au contenu principal
        </a>
        {children}
      </body>
    </html>
  );
}
