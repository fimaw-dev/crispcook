"use client";

/**
 * AdSense-ready ad slot.
 *
 * AdSense policy notes baked in here:
 *  - Ads are clearly labeled ("Advertisement") so they are never mistaken for
 *    content — a common policy violation.
 *  - The slot reserves space (min-height) to avoid layout shift (good Core Web
 *    Vitals + better ad viewability).
 *  - When no real publisher id is configured we render an inert placeholder so
 *    development never accidentally serves live ads or violates policy.
 *
 * To go live: set `adsensePublisherId` and real slot ids in lib/site.ts, add the
 * AdSense script (already wired in app/layout.tsx) and create matching ad units.
 */
import { useEffect } from "react";
import { site } from "@/lib/site";

const hasLiveSlot = (slot?: string) => Boolean(slot && slot.trim());

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({
  slot,
  format = "auto",
  className = "",
  label = true,
}: {
  slot?: string;
  format?: string;
  className?: string;
  label?: boolean;
}) {
  const isConfigured = site.adsensePublisherId && site.adsensePublisherId.trim() !== "" && !site.adsensePublisherId.includes("0000000000000000") && site.adsensePublisherId !== "ca-pub-2475160357256110";
  const canRenderLiveAd = Boolean(isConfigured && hasLiveSlot(slot));

  useEffect(() => {
    if (!canRenderLiveAd) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* AdSense not ready yet — safe to ignore. */
    }
  }, [canRenderLiveAd]);

  return (
    <div className={`my-6 ${className}`}>
      {label ? (
        <div className="mb-1 text-center text-[10px] font-medium uppercase tracking-widest text-ink-300">
          Advertisement
        </div>
      ) : null}
      <div className="flex min-h-[90px] items-center justify-center overflow-hidden rounded-xl border border-dashed border-ink-200 bg-ink-50">
        {canRenderLiveAd ? (
          <ins
            className="adsbygoogle"
            style={{ display: "block", width: "100%" }}
            data-ad-client={site.adsensePublisherId}
            data-ad-slot={slot}
            data-ad-format={format}
            data-full-width-responsive="true"
          />
        ) : (
          <span className="select-none text-xs text-ink-300">Ad space</span>
        )}
      </div>
    </div>
  );
}
