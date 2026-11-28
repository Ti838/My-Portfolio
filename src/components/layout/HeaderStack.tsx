"use client";

import { usePathname } from "next/navigation";
import { useAdmin } from "@/components/admin/AdminProvider";
import AdminOverlay from "../admin/AdminOverlay";
import Navbar from "./Navbar";
import { useState, useEffect } from "react";
import { X, ArrowUpRight, Megaphone } from "lucide-react";

export default function HeaderStack({
  personalInfo,
  settings = {},
}: {
  personalInfo?: any;
  settings?: Record<string, string>;
}) {
  useAdmin();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isAdminRoute = pathname?.startsWith("/admin");
  const announcementActive = settings.announcement_active === "true";
  const announcementText = (settings.announcement_text || "").trim();
  const announcementLink = (settings.announcement_link || "").trim();

  return (
    <>
      {mounted && <AdminOverlay />}
      {!isAdminRoute && announcementActive && announcementText && !bannerDismissed && (
        <div className="relative z-[55] w-full bg-[var(--accent)] text-white px-4 py-2 text-center text-xs font-mono tracking-wide flex items-center justify-center gap-2">
          <Megaphone size={13} className="shrink-0" />
          {announcementLink ? (
            <a
              href={announcementLink}
              target={announcementLink.startsWith("http") ? "_blank" : undefined}
              rel={announcementLink.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1 underline underline-offset-2 hover:opacity-90"
            >
              <span>{announcementText}</span>
              <ArrowUpRight size={12} />
            </a>
          ) : (
            <span>{announcementText}</span>
          )}
          <button
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-black/15 transition-colors"
          >
            <X size={13} />
          </button>
        </div>
      )}
      {!isAdminRoute && <Navbar logoImage={personalInfo?.logoImage} />}
    </>
  );
}
