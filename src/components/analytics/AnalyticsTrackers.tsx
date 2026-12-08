"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  trackScrollDepth,
  trackSectionView,
  trackBlogPostCompleted,
} from "@/lib/analytics";

// ── Global scroll-depth tracker ───────────────────────────────────────────────
export function ScrollTracker() {
  const pathname = usePathname();
  const trackedDepths = useRef(new Set<number>());

  useEffect(() => {
    trackedDepths.current.clear();

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const scrollPercentage = (scrollY / docHeight) * 100;
      const thresholds = [25, 50, 75, 90, 100];
      for (const threshold of thresholds) {
        if (scrollPercentage >= threshold && !trackedDepths.current.has(threshold)) {
          trackedDepths.current.add(threshold);
          trackScrollDepth(threshold, pathname);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return null;
}

// ── Section dwell-time tracker ────────────────────────────────────────────────
interface TrackSectionProps {
  id?: string;
  name: string;
  children: React.ReactNode;
  className?: string;
}

export function TrackSection({ id, name, children, className = "" }: TrackSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = containerRef.current;
    if (!section) return;

    let inViewport = false;
    let visibleSince: number | undefined;

    function endView() {
      if (visibleSince === undefined) return;
      const dwellTime = Math.round(performance.now() - visibleSince);
      visibleSince = undefined;
      if (dwellTime > 1000) trackSectionView(name, dwellTime);
    }

    function syncVisibility() {
      if (!inViewport || document.hidden) {
        endView();
      } else {
        visibleSince ??= performance.now();
      }
    }

    // Observe entry and exit so sections taller than the viewport can still be measured.
    const observer = new IntersectionObserver(([entry]) => {
      inViewport = entry.isIntersecting;
      syncVisibility();
    });
    observer.observe(section);

    document.addEventListener("visibilitychange", syncVisibility);
    window.addEventListener("pagehide", endView);
    window.addEventListener("pageshow", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      window.removeEventListener("pagehide", endView);
      window.removeEventListener("pageshow", syncVisibility);
      endView();
    };
  }, [name]);

  return (
    <div id={id} ref={containerRef} className={className}>
      {children}
    </div>
  );
}

// Count time only while the article body is on screen in a visible tab.
export function BlogReadCompletionTracker({
  postTitle,
  readingTime,
  children,
}: {
  postTitle: string;
  readingTime: string;
  children: React.ReactNode;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const minutes = Number.parseInt(readingTime, 10) || 1;
    const minimumTime = minutes * 30_000;
    let elapsed = 0;
    let visibleSince: number | undefined;
    let reachedDepth = false;
    let completed = false;
    let timer: number | undefined;

    function update() {
      window.clearTimeout(timer);
      if (!body || completed) return;
      const now = performance.now();
      if (visibleSince !== undefined) elapsed += now - visibleSince;
      visibleSince = undefined;

      const rect = body.getBoundingClientRect();
      if (document.hidden || rect.height <= 0 || rect.bottom <= 0 || rect.top >= window.innerHeight) return;
      visibleSince = now;
      if (window.innerHeight - rect.top >= rect.height * 0.85) reachedDepth = true;
      if (!reachedDepth) return;

      if (elapsed >= minimumTime) {
        completed = true;
        trackBlogPostCompleted(postTitle);
      } else {
        timer = window.setTimeout(update, minimumTime - elapsed);
      }
    }

    update();
    document.addEventListener("visibilitychange", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [postTitle, readingTime]);

  return <div ref={bodyRef}>{children}</div>;
}
