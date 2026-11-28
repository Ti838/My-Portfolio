// REFINED
import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";
import { AdminProvider } from "@/components/admin/AdminProvider";
import HeaderStack from "@/components/layout/HeaderStack";
import AdminModalsRenderer from "@/components/admin/AdminModalsRenderer";
import ThemeProvider from "@/components/providers/ThemeProvider";
import SmoothScroll from "@/components/layout/SmoothScroll";
import VerticalStamps from "@/components/ui/VerticalStamps";
import GlobalEffects from "@/components/ui/GlobalEffects";

import { getPersonalInfo, getProjects, getAchievements, getExperiences, getEducation, getSkills, getSocialLinks, getSiteSettingsMap } from "@/data/portfolio";

export async function generateMetadata(): Promise<Metadata> {
  const [personalInfo, settings] = await Promise.all([
    getPersonalInfo(),
    getSiteSettingsMap(),
  ]);
  const siteName = personalInfo?.name || "Timon Biswas";
  const tagline = (settings.site_tagline || personalInfo?.tagline || "").trim();
  const fullTitle = tagline ? `${siteName} — ${tagline}` : siteName;
  const customFavicon = settings.favicon_url?.trim();
  
  return {
    metadataBase: (() => {
      try {
        return new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://timonbiswas.vercel.app");
      } catch {
        return new URL("https://timonbiswas.vercel.app");
      }
    })(),
    title: {
      default: fullTitle,
      template: `%s | ${siteName}`,
    },
    description: personalInfo?.bio || "Personal portfolio of Timon Biswas",
    keywords: ["Timon Biswas", "CSE", "SMUCT", "ICPC", "AI", "Machine Learning", "Competitive Programming", "Bangladesh"],
    authors: [{ name: siteName, url: "https://timonbiswas.vercel.app" }],
    creator: siteName,
    openGraph: {
      type: "website",
      locale: "en_US",
      url: "/",
      siteName: `${siteName} Portfolio`,
      title: siteName,
      description: personalInfo?.bio || "Personal portfolio",
      images: [{ url: "/profile.jpg", width: 800, height: 800, alt: siteName }],
    },
    twitter: {
      card: "summary_large_image",
      title: siteName,
      description: personalInfo?.bio || "Personal portfolio",
      images: ["/profile.jpg"],
    },
    robots: { index: true, follow: true },
    icons: customFavicon && customFavicon !== "/favicon.svg"
      ? {
          icon: [{ url: `${customFavicon}?v=2`, type: "image/png" }],
          shortcut: `${customFavicon}?v=2`,
          apple: `${customFavicon}?v=2`,
        }
      : {
          icon: [{ url: "/favicon.png?v=2", type: "image/png" }],
          shortcut: "/favicon.png?v=2",
          apple: "/favicon.png?v=2",
        },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [personalInfo, projects, achievements, experiences, education, skillData, socialLinks, settings] = await Promise.all([
    getPersonalInfo(),
    getProjects(),
    getAchievements(),
    getExperiences(),
    getEducation(),
    getSkills(),
    getSocialLinks(),
    getSiteSettingsMap()
  ]);

  const accentColor = /^#[0-9a-fA-F]{6}$/.test(settings.accent_color || "")
    ? settings.accent_color
    : undefined;

  return (
    <html lang="en" suppressHydrationWarning className="overflow-x-hidden">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Caveat:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="antialiased noise-bg overflow-x-hidden"
        style={{
          background: "var(--bg-primary)",
          color: "var(--text-primary)",
          ...(accentColor ? ({ "--accent": accentColor } as React.CSSProperties) : {}),
        }}
      >
        <ThemeProvider>
          {/* Clean background established by globals.css */ }
          <SmoothScroll>
            <AdminProvider>
              <div className="relative z-10 flex min-h-screen flex-col">
                <GlobalEffects />
                
                {/* The side stamps are fixed to the edges on desktop */}
                <VerticalStamps position="left" />
                <VerticalStamps position="right" />
                
                {/* Wrap main layout content in padding so it doesn't overlap with the side stamps (w-16 on md) */}
                <div className="w-full flex-1 mx-auto max-w-full md:px-16">
                  <HeaderStack personalInfo={personalInfo} settings={settings} />
                  <AdminModalsRenderer 
                    personalInfo={personalInfo} 
                    projects={projects} 
                    achievements={achievements} 
                    experiences={experiences}
                    education={education}
                    skills={skillData.flatMap((c:any) => c.skills)}
                    skillCategories={skillData}
                    socialLinks={socialLinks}
                  />
                  <main className="min-h-screen selection:bg-accent/20 selection:text-accent">{children}</main>
                  <Footer socialLinks={socialLinks} tagline={personalInfo?.tagline} />
                </div>
              </div>
              <Toaster
                position="bottom-right"
                toastOptions={{
                  style: { 
                    borderRadius: "12px", 
                    background: "#111111", 
                    color: "#f0ece4", 
                    border: "1px solid #222222",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.875rem",
                  },
                }}
              />
            </AdminProvider>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
