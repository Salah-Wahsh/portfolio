import { useEffect, useRef, useSyncExternalStore, type RefObject } from "react";

export type Motion = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
};

const QUERY = "(prefers-reduced-motion: reduce)";

const mediaQuery = () => (typeof window === "undefined" ? null : window.matchMedia(QUERY));

const subscribe = (onChange: () => void) => {
  const query = mediaQuery();
  query?.addEventListener("change", onChange);
  return () => query?.removeEventListener("change", onChange);
};

export const useReducedMotion = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => mediaQuery()?.matches ?? true,
    () => true,
  );

let loading: Promise<Motion | null> | null = null;

const loadMotion = (): Promise<Motion | null> => {
  loading ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
    .then(([core, plugin]) => {
      core.gsap.registerPlugin(plugin.ScrollTrigger);
      return { gsap: core.gsap, ScrollTrigger: plugin.ScrollTrigger };
    })
    .catch(() => null);
  return loading;
};

/** Markup renders the finished state, so this only replays it; reduced motion and a failed load both leave it alone. */
export function useDrawing<T extends HTMLElement>(
  setup: (motion: Motion, scope: T) => void,
  deps: readonly unknown[] = [],
): RefObject<T> {
  const scope = useRef<T>(null);
  const latest = useRef(setup);
  latest.current = setup;
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let context: ReturnType<Motion["gsap"]["context"]> | undefined;
    let cancelled = false;
    void loadMotion().then((motion) => {
      const element = scope.current;
      if (!motion || cancelled || !element) return;
      context = motion.gsap.context(() => latest.current(motion, element), element);
    });
    return () => {
      cancelled = true;
      context?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);

  return scope;
}

export const drawOnEnter = ({ gsap }: Motion, scope: Element, selector = ".ink") =>
  gsap.from(selector, {
    strokeDashoffset: 1,
    duration: 0.5,
    ease: "power1.inOut",
    stagger: 0.07,
    scrollTrigger: { trigger: scope, start: "top 85%", once: true },
  });

export const fillOnEnter = ({ gsap }: Motion, scope: Element, count: number) =>
  gsap.from(".cell-fill", {
    opacity: 0,
    duration: 0.2,
    ease: "none",
    stagger: Math.min(0.9 / Math.max(count, 1), 0.06),
    scrollTrigger: { trigger: scope, start: "top 85%", once: true },
  });

export const SQUARE_MB = 80;
export const BEFORE_SQUARES = 77;

export const filledSquares = (progress: number, total = BEFORE_SQUARES): number => {
  const clamped = Math.min(Math.max(progress, 0), 1);
  return Math.max(1, Math.round(total - (total - 1) * clamped));
};
