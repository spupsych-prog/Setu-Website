"use client";

import { useEffect, useRef, useState } from "react";
import loadCal from "@calcom/embed-snippet";
import Link from "next/link";
import { TrackSection } from "@/components/analytics/AnalyticsTrackers";
import { trackBooking } from "@/lib/analytics";

const namespace = "counselling-session";
const calLink = `purva-sreekaanth-pmqvue/${namespace}`;
const scriptUrl = "https://app.cal.com/embed/embed.js";

export default function BookClient() {
  const container = useRef<HTMLDivElement>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;

    const cal = loadCal(scriptUrl);
    cal("init", namespace, { origin: "https://app.cal.com" });
    const embed = cal.ns[namespace];
    let ready = false;
    let failed = false;
    const submissions = new Set<string | undefined>();

    function reportFailure() {
      if (!failed) trackBooking("booking_load_failed");
      failed = true;
      setLoadFailed(true);
    }

    // The hosted SDK adds events independently of the loader's bundled types.
    const listener = {
      action: "*" as const,
      callback: (event: CustomEvent<{ type: string; data: Record<string, unknown> }>) => {
        const { type, data } = event.detail;
        if (type === "bookerReady") {
          if (!ready) trackBooking("booking_ready");
          ready = true;
          setLoadFailed(false);
        } else if (type === "linkFailed") {
          reportFailure();
        } else if (type === "bookingSuccessfulV2") {
          // Keep the UID in memory only to suppress repeat callbacks for this booking.
          const uid = typeof data.uid === "string" ? data.uid : undefined;
          if (!submissions.has(uid)) {
            submissions.add(uid);
            trackBooking("booking_submitted");
          }
        }
      },
    };

    const script = document.querySelector<HTMLScriptElement>(`script[src="${scriptUrl}"]`);
    function onScriptError() {
      // A later visit can retry a blocked download with a fresh command queue.
      cal.loaded = false;
      cal.q.length = 0;
      script?.remove();
      reportFailure();
    }
    script?.addEventListener("error", onScriptError);
    embed("on", listener);
    embed("ui", {
      theme: "auto",
      cssVarsPerTheme: { light: { "cal-brand": "#B8695E" }, dark: { "cal-brand": "#3A6B4F" } },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
    embed("inline", {
      elementOrSelector: element,
      calLink,
      config: { layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "dark" },
    });

    return () => {
      embed("off", listener);
      script?.removeEventListener("error", onScriptError);
    };
  }, []);

  return (
    <TrackSection name="Booking Page Content" className="min-h-screen bg-brand-linen pt-36 pb-24 px-6 text-brand-earth">
      <div className="mx-auto max-w-5xl">
        <header className="text-center mb-12">
          <p className="text-brand-sage text-sm font-medium tracking-widest uppercase mb-4">
            Reservation
          </p>
          <h1 className="text-4xl font-serif mb-4">Book a Counselling Session</h1>
          <p className="text-brand-fog max-w-xl mx-auto italic">
            Select a convenient time for your session. All consultations are confidential and culturally sensitive.
          </p>
        </header>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-brand-sand ring-8 ring-white/50">
          <div
            ref={container}
            className={loadFailed ? "hidden" : "w-full h-full min-h-[700px] overflow-scroll"}
          />
        </div>
        <div className="mt-6 text-center text-sm text-brand-fog">
          {loadFailed && <p role="status" className="mb-2">The calendar could not load.</p>}
          <a href={`https://cal.com/${calLink}`} className="underline">Open the calendar on Cal.com</a>
          <span aria-hidden="true"> · </span>
          <Link href="/privacy" className="underline">Privacy policy</Link>
        </div>
      </div>
    </TrackSection>
  );
}
