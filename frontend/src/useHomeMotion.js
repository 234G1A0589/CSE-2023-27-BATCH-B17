import { useLayoutEffect } from "react";

// Only animate near the viewport. Observing a whole row keeps the repeated cards
// and their text out of the scroll event path.
const sections = [
  ".hero-moving-gallery", ".dsa-marquee-container", ".premium-feature-viewport",
  ".section-heading", ".showcase-card", ".dsa-heading", ".learning-content",
  ".learning-preview", ".premium-footer-cta", ".premium-footer-main",
  ".premium-footer-brand-wrapper", ".premium-footer-bottom",
].join(", ");

export function useHomeMotion(root) {
  useLayoutEffect(() => {
    // The lazy homepage can mount after the browser's initial fragment lookup.
    // Leave an existing restored scroll position alone.
    const home = root.current;
    if (window.location.hash && window.scrollY === 0) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target?.parentElement === home) target.scrollIntoView({ behavior: "instant" });
    }
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle("home-in-view", entry.isIntersecting);
      }
    }, { rootMargin: "80px 0px" });
    home.querySelectorAll(sections).forEach(section => observer.observe(section));
    home.classList.add("home-observed");
    return () => {
      observer.disconnect();
      home.classList.remove("home-observed");
    };
  }, [root]);
}

export function useScrollProgress(button, ring) {
  useLayoutEffect(() => {
    const control = button.current;
    const circle = ring.current;
    let distance = 0;
    let frame = 0;
    let lastPercent = -1;

    function paint() {
      frame = 0;
      const ratio = distance > 0 ? window.scrollY / distance : 0;
      const progress = Math.max(0, Math.min(1, ratio)) * 100;
      circle.style.strokeDashoffset = String(100 - progress);
      const percent = Math.round(progress);
      if (percent !== lastPercent) {
        control.title = percent + "%";
        lastPercent = percent;
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    // Recalculate document size only when the layout changes, including web fonts.
    function measure() {
      distance = document.documentElement.scrollHeight - window.innerHeight;
      schedule();
    }

    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [button, ring]);
}
