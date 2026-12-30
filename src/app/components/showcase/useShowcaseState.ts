"use client";

import { useEffect, useState, type RefObject } from "react";
import { ORBITS } from "./scenes";

export interface ShowcaseState {
  /** The app in the big phone, or -1. Always -1 where each app has its own phone. */
  activeIndex: number;
  /** The app whose own phone was reached last (small windows), or -1. */
  inlineIndex: number;
  /** Which feature is up, for every app. Ones scrolled past keep their last. */
  beats: number[];
  /** The active app has opened far enough to watch. */
  open: boolean;
  /** Features step with the scroll. False before hydration and for reduced motion. */
  reel: boolean;
  showNavigation: boolean;
  heroVisible: boolean;
}

const INITIAL: ShowcaseState = {
  activeIndex: -1, inlineIndex: -1, beats: [], open: false, reel: false, showNavigation: false, heroVisible: true,
};

// These three match the media queries in showcase.module.css.
const STAGE = "(min-width: 901px) and (prefers-reduced-motion: no-preference)";
const STILL = "(prefers-reduced-motion: reduce), (max-width: 900px) and (max-height: 520px)";
const REDUCED = "(prefers-reduced-motion: reduce)";

/** The element whose scroll steps an app's features, and the height that stays pinned. */
function trackOf(chapter: HTMLElement) {
  const inline = !window.matchMedia(STAGE).matches;
  const track = inline ? chapter.querySelector<HTMLElement>("[data-beats]")! : chapter;
  return { track, pinned: chapter.querySelector<HTMLElement>(inline ? "[data-beats-pin]" : "[data-chapter-inner]")!.offsetHeight };
}

/** Scrolls to the middle of one feature's stretch. */
export function scrollToBeat(chapter: HTMLElement, beat: number, count: number) {
  const { track, pinned } = trackOf(chapter);
  const top = track.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + ((beat + 0.4) / count) * (track.offsetHeight - pinned), behavior: "smooth" });
}

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * What an app's phone loads. The one before the current app stays whole while it
 * leaves the screen; the one after gets its first feature ready.
 */
export function loadFor(index: number, current: number): "all" | "first" | "none" {
  if (current >= 0 && (index === current || index === current - 1)) return "all";
  return index === current + 1 ? "first" : "none";
}

export function useShowcaseState(root: RefObject<HTMLDivElement | null>): ShowcaseState {
  const [state, setState] = useState<ShowcaseState>(INITIAL);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const desktop = window.matchMedia(STAGE);
    const reduced = window.matchMedia(REDUCED);
    const still = window.matchMedia(STILL);
    const world = element.querySelector<HTMLElement>("[data-stage-world]")!;
    const phone = element.querySelector<HTMLElement>("[data-phone-rig]")!;
    const chapters = Array.from(element.querySelectorAll<HTMLElement>("[data-chapter]"));
    const bars = chapters.map((chapter) => Array.from(chapter.querySelectorAll<HTMLElement>("[data-beat]")));
    const headings = Array.from(element.querySelectorAll<HTMLElement>("[data-chapter-heading]"));
    const orbits = Array.from(element.querySelectorAll<HTMLElement>("[data-orbit]"));
    const tiles = Array.from(element.querySelectorAll<HTMLElement>("[data-grid-icon]"));
    let frame = 0;
    let needsMeasure = true;
    let previous = INITIAL;
    let disposed = false;
    let width = 0;
    let height = 0;
    let phoneWidth = 0;
    let phoneHeight = 0;
    let destinations: { x: number; y: number; size: number }[] = [];

    const commit = (next: ShowcaseState) => {
      const changed = (Object.keys(next) as (keyof ShowcaseState)[]).some((key) =>
        key === "beats" ? next.beats.join() !== previous.beats.join() : next[key] !== previous[key]);
      if (!changed) return;
      previous = next;
      setState(next);
    };

    // How far through its features each app is, from how far its pinned part
    // has traveled. Also fills the line beside the feature that's up.
    const stepBeats = (tracks: DOMRect[], pinned: number) => tracks.map((track, index) => {
      const count = bars[index].length;
      const position = clamp(-track.top / Math.max(1, track.height - pinned)) * count;
      const beat = Math.min(count - 1, Math.floor(position));
      bars[index].forEach((bar, i) => bar.style.setProperty("--beat-progress", String(clamp(position - i))));
      return beat;
    });

    const updateInline = () => {
      if (still.matches) { commit(INITIAL); return; }
      const tracks = chapters.map((chapter) => chapter.querySelector("[data-beats]")!.getBoundingClientRect());
      const pinned = chapters[0].querySelector<HTMLElement>("[data-beats-pin]")!.offsetHeight;
      const middle = window.innerHeight / 2;
      commit({
        ...INITIAL,
        reel: true,
        inlineIndex: tracks.filter((track) => track.top < middle).length - 1,
        beats: stepBeats(tracks, pinned),
      });
    };

    const update = () => {
      frame = 0;
      if (!desktop.matches) { element.setAttribute("data-pip-ready", "false"); element.setAttribute("data-grid-ready", "false"); updateInline(); return; }
      if (needsMeasure) {
        width = world.clientWidth;
        height = world.clientHeight;
        phoneWidth = phone.offsetWidth;
        phoneHeight = phone.offsetHeight;
        // Measure the grid once per resize, so icon flights need no per-frame
        // child layout reads. Offsets ignore transforms: the phone may be
        // turned sideways when this runs.
        destinations = tiles.map((tile) => {
          let x = tile.offsetWidth / 2 - phoneWidth / 2;
          let y = tile.offsetHeight / 2 - phoneHeight / 2;
          for (let node: HTMLElement | null = tile; node && node !== phone; node = node.offsetParent as HTMLElement | null) {
            x += node.offsetLeft + (node === tile ? 0 : node.clientLeft);
            y += node.offsetTop + (node === tile ? 0 : node.clientTop);
          }
          return { x, y, size: tile.offsetWidth };
        });
        // A sideways phone has to fit between the window edge and the copy.
        const center = world.getBoundingClientRect().left + width * 0.28;
        const room = headings[0].getBoundingClientRect().left - 36;
        const turnedScale = Math.min(1, (room - 20) / phoneHeight);
        const half = (phoneHeight * turnedScale) / 2;
        element.style.setProperty("--turned-scale", String(turnedScale));
        element.style.setProperty("--turned-x", `${Math.min(Math.max(center, 20 + half), room - half) - center}px`);
        needsMeasure = false;
      }
      const localScroll = -element.getBoundingClientRect().top;
      const intro = clamp(localScroll / (height * 0.92));
      const assembly = smooth(intro);
      const shift = smooth((localScroll / height - 0.87) / 0.43);
      const phoneX = width * 0.22 * (1 - shift);
      const phoneY = (1 - assembly) * height * 0.78;
      const scale = mix(0.78, 1, assembly);
      const rects = chapters.map((chapter) => chapter.getBoundingClientRect());
      let activeIndex = -1;
      for (let i = 0; i < rects.length; i++) { if (rects[i].top <= height * 0.6) activeIndex = i; }
      const lastBottom = rects[rects.length - 1].bottom;
      const exit = smooth((height * 0.76 - lastBottom) / (height * 0.56));
      const showNavigation = activeIndex >= 0 && exit < 0.9;
      const open = activeIndex < 0 ? 0 : smooth((height * 0.6 - rects[activeIndex].top) / (height * 0.3));
      commit({
        activeIndex: exit >= 0.9 ? -1 : activeIndex,
        inlineIndex: -1,
        beats: stepBeats(rects, height),
        open: open > 0.7,
        reel: true,
        showNavigation,
        heroVisible: intro < 0.62,
      });
      const detail = activeIndex < 0 ? 0 : smooth((height * 0.46 - rects[activeIndex].top) / (height * 0.26));
      const activeRect = rects[activeIndex];
      // Pip leaves before the next app takes over. Both directions and anchor
      // jumps derive from geometry, with no timers or per-scroll React state.
      const pipEnter = activeRect ? smooth((height * 0.52 - activeRect.top) / (height * 0.22)) : 0;
      const pipLeave = activeRect ? smooth((height * 0.78 - activeRect.bottom) / (height * 0.18)) : 0;
      element.setAttribute("data-pip-ready", String(pipEnter > 0.55 && pipLeave < 0.95 && showNavigation));
      const gridOpacity = smooth((intro - 0.9) / 0.1);
      // Home icons only take clicks while the assembled grid is what's on screen,
      // never through an open app screen layered above it.
      element.setAttribute("data-grid-ready", String(activeIndex < 0 && gridOpacity > 0.9));
      const set = (name: string, value: number | string) => element.style.setProperty(name, String(value));
      set("--hero-opacity", 1 - smooth(intro / 0.62));
      set("--hero-y", `${-90 * assembly}px`);
      set("--phone-x", `${phoneX}px`);
      set("--phone-y", `${phoneY}px`);
      set("--phone-scale", scale);
      set("--phone-opacity", smooth((intro - 0.12) / 0.36) * (1 - exit));
      set("--grid-opacity", gridOpacity);
      set("--home-opacity", activeIndex < 0 ? 1 : 0);
      set("--open", open);
      set("--detail", detail);
      set("--pip-visibility", pipEnter * (1 - pipLeave));
      set("--pip-y", `${24 * (1 - pipEnter) - 10 * pipLeave}px`);
      set("--assembly-caption", smooth((intro - 0.62) / 0.25) * (1 - shift));
      set("--ring-opacity", (1 - shift) * 0.65);
      orbits.forEach((orb, index) => {
        const source = ORBITS[index % ORBITS.length];
        const target = destinations[index];
        if (!target) return;
        const travel = smooth((intro - 0.10 - index * 0.025) / (0.8 - index * 0.025));
        const targetX = width * 0.28 + phoneX + target.x * scale;
        const targetY = height * 0.5 + 36 + phoneY + target.y * scale;
        const size = mix(source.size, target.size * scale, travel);
        const x = (targetX - width * source.x) * travel;
        const y = (targetY - height * source.y) * travel;
        orb.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${source.angle * (1 - travel)}deg) scale(${size / source.size})`;
        orb.style.opacity = String(1 - smooth((intro - 0.94) / 0.06));
      });
    };
    const schedule = () => { if (!disposed && !frame) frame = requestAnimationFrame(update); };
    const measure = () => { needsMeasure = true; schedule(); };
    const resize = new ResizeObserver(measure);
    resize.observe(world);
    resize.observe(phone);
    chapters.forEach((chapter) => resize.observe(chapter));
    const entrances = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).dataset.entered = "true";
          entrances.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    const configure = () => {
      element.setAttribute("data-entrances", reduced.matches ? "false" : "true");
      chapters.forEach((chapter) => entrances.observe(chapter));
      measure();
    };
    configure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("hashchange", schedule);
    desktop.addEventListener("change", configure);
    still.addEventListener("change", configure);
    reduced.addEventListener("change", configure);
    void document.fonts.ready.then(measure);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      entrances.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("hashchange", schedule);
      desktop.removeEventListener("change", configure);
      still.removeEventListener("change", configure);
      reduced.removeEventListener("change", configure);
    };
  }, [root]);
  return state;
}
