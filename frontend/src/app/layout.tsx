import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "../index.css";
import Shell from "../components/Shell";
import personalData from "../data/personalData";
import { buildPortfolioMarkdown } from "../utils/portfolioMarkdown";
import { SITE_URL } from "../utils/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-newsreader" });

const description = "Stephen — Developer Portfolio";

export const viewport: Viewport = {
    themeColor: "#0c0a08",
    colorScheme: "dark",
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: { default: personalData.name, template: `%s | ${personalData.name}` },
    description,
    icons: { icon: "/favicon.svg" },
    openGraph: {
        type: "website",
        siteName: personalData.name,
        title: personalData.name,
        description,
        url: "/",
        images: [personalData.profilePicture],
    },
    twitter: {
        card: "summary_large_image",
    },
};

export default function RootLayout({ children }: { children: ReactNode }) {
    const doc = buildPortfolioMarkdown();

    return (
        <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${jetbrains.variable} ${newsreader.variable}`}>
            <head>
                <link rel="preconnect" href="https://github-contributions-api.jogruber.de" crossOrigin="anonymous" />
            </head>
            <body>
                <Shell doc={doc}>{children}</Shell>
            </body>
        </html>
    );
}
