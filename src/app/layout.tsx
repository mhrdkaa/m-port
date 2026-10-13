import { PostHogProvider } from "@/components/PostHogProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import Voiceflow from "@/components/VoiceFlow";
import "./globals.css";

const inter = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"] });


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
        {/* <Voiceflow /> */}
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
