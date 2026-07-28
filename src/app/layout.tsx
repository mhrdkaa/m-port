import { PostHogProvider } from "@/components/PostHogProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"] });

declare global {
  interface Window {
    voiceflow?: Voiceflow;
  }
}

interface Voiceflow {
  chat: {
    load(config: {
      verify: {
        projectID?: string;
      };
      url: string;
    }): void;
  };
}

export const metadata: Metadata = {
  title: "Putra Mahardika - Full Stack Developer",
  description: "Portfolio of Putra Mahardika, a passionate full-stack developer specializing in modern web technologies, React, Next.js, and innovative digital solutions.",
  keywords: "Putra Mahardika, Full Stack Developer, React, Next.js, Web Development, Portfolio",
  authors: [{ name: "Putra Mahardika" }],
  openGraph: {
    title: "Putra Mahardika - Full Stack Developer",
    description: "Portfolio of Putra mahardika, a passionate full-stack developer specializing in modern web technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Script
          id="voiceflow-widget"
          src="https://cdn.voiceflow.com/widget-next/bundle.mjs"
          strategy="lazyOnload"
          onLoad={() => {
            window.voiceflow?.chat.load({
              verify: {
                projectID: process.env.NEXT_PUBLIC_VOICEFLOW_PROJECT_ID,
              },
              url: "https://general-runtime.voiceflow.com",
            });
          }}
        />
        <PostHogProvider>
          <ThemeProvider>
            {/* <AnimatedBackground /> */}
            {children}
          </ThemeProvider>
        </PostHogProvider>
      </body>
    </html>
  );
}
