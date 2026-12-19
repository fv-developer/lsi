// Built using Hyperiux Vault: https://vault.hyperiux.com
"use client";

import {
  type CSSProperties,
  useLayoutEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

/* Inline stand-in for @gsap/react's useGSAP. Mirrors its default
   `revertOnUpdate: false`: one gsap.context lives for the component's
   lifetime, the callback is re-added when dependencies change, and the
   context is reverted only on unmount. A callback may return its own
   cleanup, which runs before the next re-add and on unmount. */
function useGSAP(
  callback: () => void | (() => void),
  options?: {
    dependencies?: unknown[];
    scope?: { current: Element | null } | Element | null;
  }
) {
  const deps = options?.dependencies ?? [];
  const scope = options?.scope;
  const ctxRef = useRef<gsap.Context | null>(null);
  const cleanupRef = useRef<(() => void) | undefined>(undefined);

  useLayoutEffect(() => {
    const el =
      scope && typeof scope === "object" && "current" in scope
        ? scope.current
        : (scope as Element | null);
    ctxRef.current = gsap.context(() => {}, el ?? undefined);
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = undefined;
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (!ctxRef.current) return;
    cleanupRef.current?.();
    const ret = ctxRef.current.add(callback);
    cleanupRef.current = typeof ret === "function" ? ret : undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export type TimelineItem = {
  id: string;
  order: number;
  heading: string;
  content: string;
};

type SplitTextInstance = InstanceType<typeof SplitText>;

export type TimelineProps = {
  title?: string;
  periodLabel?: string;
  theme?: "light" | "dark";
  textColor?: string;
  mutedTextColor?: string;
  activeColor?: string;
  backgroundColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  topItems?: TimelineItem[];
  bottomItems?: TimelineItem[];
  /** Reveal animation duration, in seconds. */
  duration?: number;
  /** Fallback reveal duration when `duration` is omitted, in seconds. */
  scrollDuration?: number;
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};

  const mediaQueryList = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQueryList.addEventListener("change", callback);

  return () => mediaQueryList.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;

  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}

function getServerReducedMotionSnapshot() {
  return false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );
}

const defaultTopJourneyData: TimelineItem[] = [
  {
    id: "course-info",
    order: 1,
    heading: "Course Information",
    content:
      "Understand our programmes, curriculum, duration, eligibility and learning opportunities.",
  },
  {
    id: "career-guidance",
    order: 3,
    heading: "Career Guidance",
    content:
      "Explore career pathways across nutrition, dietetics, wellness, healthcare, sports nutrition, research and related fields.",
  },
  {
    id: "counselling",
    order: 5,
    heading: "Counselling",
    content:
      "Speak with our admissions team and get personalised guidance based on your academic background and career goals.",
  },
];

const defaultBottomJourneyData: TimelineItem[] = [
  {
    id: "admission-guidance",
    order: 2,
    heading: "Admission Guidance",
    content:
      "Get assistance with eligibility, application procedures, documentation and the admission process.",
  },
  {
    id: "campus-info",
    order: 4,
    heading: "Campus Information",
    content:
      "Get details about our campuses, learning environment, student activities and practical learning opportunities.",
  },
];

export default function Timeline({
  title = "How Can We Help You?",
  periodLabel = "",
  theme = "light",
  textColor,
  mutedTextColor,
  activeColor = "#f78924",
  backgroundColor,
  imageUrl = "/images/contact-us/1-to-1-coaching.webp",
  imageAlt = "LSI 1-to-1 admissions and career counselling",
  topItems = defaultTopJourneyData,
  bottomItems = defaultBottomJourneyData,
  duration,
  scrollDuration = 1.2,
}: TimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wholeSliderRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const animationDuration = duration ?? scrollDuration;
  const normalizedDuration = Math.max(0.2, animationDuration);
  const isDark = theme === "dark";

  const resolvedTextColor = textColor ?? (isDark ? "#ffffff" : "#0b1428");
  const resolvedMutedTextColor =
    mutedTextColor ?? (isDark ? "rgba(255, 255, 255, 0.78)" : "#52525b");
  const resolvedBackground =
    backgroundColor ??
    (isDark
      ? "linear-gradient(135deg, rgb(24, 31, 61) 0%, rgb(36, 51, 102) 55%, rgb(20, 58, 22) 100%)"
      : "linear-gradient(135deg, #f7faff 0%, #edf2fb 50%, #fff5eb 100%)");

  const allJourneyItems = useMemo(
    () => [...topItems, ...bottomItems].sort((a, b) => a.order - b.order),
    [topItems, bottomItems]
  );

  const sectionStyle: CSSProperties = {
    color: resolvedTextColor,
    background: resolvedBackground,
  };
  const activeStyle: CSSProperties = {
    backgroundColor: activeColor,
  };
  const mutedTextStyle: CSSProperties = {
    color: resolvedMutedTextColor,
  };

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      const isMobile = window.innerWidth < 600;
      const slidePercent = isMobile ? -58 : -54;
      const lineWidth = isMobile ? "68%" : "98%";
      const lineStart = isMobile ? "top 30%" : "top 25%";
      const slideEnd = isMobile ? "82% 50%" : "92% bottom";
      const lineEnd = isMobile ? "80% 50%" : "92% bottom";

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: slideEnd,
          scrub: true,
        },
        defaults: {
          ease: "none",
        },
      });

      tl.fromTo(
        wholeSliderRef.current,
        { xPercent: 0 },
        { xPercent: slidePercent }
      );

      if (reducedMotion) {
        gsap.set(".journey-line", { width: lineWidth });
        return;
      }

      gsap.to(".journey-line", {
        width: lineWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: lineStart,
          end: lineEnd,
          scrub: true,
        },
      });
    },
    { dependencies: [reducedMotion], scope: sectionRef }
  );

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      const items = allJourneyItems;

      if (reducedMotion) {
        items.forEach((item) => {
          gsap.set(`.jl-${item.id}`, { scaleY: 1 });
          gsap.set(`.jd-${item.id}`, { scale: 1 });
          gsap.set(`.title-${item.id}`, { opacity: 1, clearProps: "transform" });
          gsap.set(`.description-${item.id}`, {
            opacity: 1,
            clearProps: "transform",
          });
        });
        return;
      }

      items.forEach((item) => {
        gsap.set(`.jl-${item.id}`, {
          scaleY: 0,
          transformOrigin: "bottom bottom",
        });
        gsap.set(`.jd-${item.id}`, { scale: 0 });
        gsap.set(`.title-${item.id}`, { opacity: 1 });
        gsap.set(`.description-${item.id}`, { opacity: 1 });
      });

      const titleSplits: Partial<Record<string, SplitTextInstance>> = {};
      const descriptionSplits: Partial<Record<string, SplitTextInstance>> = {};

      items.forEach((item) => {
        titleSplits[item.id] = new SplitText(`.title-${item.id}`, {
          type: "chars, words, lines",
          mask: "lines",
        });

        descriptionSplits[item.id] = new SplitText(`.description-${item.id}`, {
          type: "chars, words, lines",
          mask: "lines",
        });
      });

      const createItemTimeline = (
        item: TimelineItem,
        startPos: number,
        endPos: number
      ) => {
        const lineSelector = `.jl-${item.id}`;
        const dotSelector = `.jd-${item.id}`;
        const titleLines = titleSplits[item.id]?.lines || [];
        const descriptionLines = descriptionSplits[item.id]?.lines || [];

        const isTop = topItems.some((topItem) => topItem.id === item.id);

        if (!isTop) {
          gsap.set(lineSelector, { transformOrigin: "top top" });
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: `${startPos}% 30%`,
            end: `${endPos}% 50%`,
            scrub: true,
          },
        });

        timeline
          .to(lineSelector, {
            scaleY: 1,
            duration: normalizedDuration * 0.4,
          })
          .to(
            dotSelector,
            {
              scale: 1,
              duration: normalizedDuration * 0.4,
            },
            "<"
          )
          .fromTo(
            titleLines,
            { y: 100 },
            {
              y: 0,
              delay: -0.8 * normalizedDuration,
              duration: normalizedDuration,
              stagger: 0.02,
              ease: "power2.out",
            }
          )
          .fromTo(
            descriptionLines,
            { y: 100 },
            {
              y: 0,
              duration: normalizedDuration,
              stagger: 0.02,
              ease: "power2.out",
            },
            "<"
          );

        return timeline;
      };

      const isMobile = window.innerWidth < 600;
      const total = Math.max(1, items.length);

      items.forEach((item, index) => {
        const startPos = isMobile
          ? Math.round(16 + (index / total) * 62)
          : Math.round(8 + (index / total) * 66);
        const endPos = Math.min(90, startPos + (isMobile ? 12 : 20));
        createItemTimeline(item, startPos, endPos);
      });

      const handleResize = () => {
        ScrollTrigger.refresh();
      };

      window.addEventListener("resize", handleResize);

      return () => {
        Object.values(titleSplits).forEach((split) => split?.revert?.());
        Object.values(descriptionSplits).forEach((split) => split?.revert?.());
        window.removeEventListener("resize", handleResize);
      };
    },
    { dependencies: [normalizedDuration, reducedMotion, allJourneyItems, topItems], scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="h-[180vw] max-[600px]:h-[340vh] w-full relative"
      style={sectionStyle}
    >
      <div className="h-screen w-full sticky top-[0%] pt-[9%] overflow-hidden max-[600px]:top-[5%]">
        {/* Small Gradient-Faded Grid Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage: isDark
              ? "linear-gradient(to right, rgba(255, 255, 255, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.06) 1px, transparent 1px)"
              : "linear-gradient(to right, rgba(49, 75, 131, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(49, 75, 131, 0.06) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 85% 75% at 50% 50%, rgba(0, 0, 0, 0.95) 35%, rgba(0, 0, 0, 0.25) 75%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 75% at 50% 50%, rgba(0, 0, 0, 0.95) 35%, rgba(0, 0, 0, 0.25) 75%, transparent 100%)",
          }}
        />
        {/* Soft Ambient Gradient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full blur-[110px] z-0"
          style={{
            background: isDark
              ? "rgba(49, 75, 131, 0.28)"
              : "rgba(49, 75, 131, 0.10)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-[420px] w-[420px] rounded-full blur-[110px] z-0"
          style={{
            background: isDark
              ? "rgba(247, 137, 36, 0.18)"
              : "rgba(247, 137, 36, 0.12)",
          }}
        />

        <div
          ref={wholeSliderRef}
          className="relative z-10 mr-[2vw] flex h-[36vw] w-[205vw] items-center gap-[5vw] px-[5vw] max-[600px]:h-[80vh] max-[600px]:w-[640vw] max-[600px]:px-[7vw]"
        >
          <div className="h-full w-[28vw] shrink-0 overflow-hidden rounded-[1vw] max-[600px]:h-[65vw] max-[600px]:w-[85vw] max-[600px]:rounded-[5vw]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={imageAlt}
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="relative h-full w-full">
            <div className="w-full absolute left-0 top-[49%] -translate-y-1/2 flex items-center h-fit">
              <div
                className="h-[.8vw] max-[600px]:h-[2vw] max-[600px]:w-[2vw] w-[.8vw] rounded-full"
                style={activeStyle}
              ></div>
              <div
                className="h-px w-[0%] rounded-full journey-line"
                style={activeStyle}
              ></div>
              <div
                className="h-[.8vw] max-[600px]:h-[2vw] max-[600px]:w-[2vw] w-[.8vw] rounded-full"
                style={activeStyle}
              ></div>
            </div>

            <div className="flex h-1/2 w-full items-center justify-start gap-[.5vw]">
              <div className="h-full w-[20%] shrink-0 pt-[2vw] max-[600px]:h-fit max-[600px]:pt-[5vw]">
                <h2 className="w-[88%] font-heading text-[2.6vw] leading-[1.04] max-[600px]:text-[7.5vw]">
                  {title}
                </h2>
              </div>

              <div className="w-full flex h-full gap-x-[12vw] max-[600px]:gap-x-[36vw]">
                {topItems.map((item) => (
                  <div
                    key={`top-${item.id}`}
                    className="relative h-full w-[36vw] px-[2.2vw] max-[600px]:flex max-[600px]:w-[78vw] max-[600px]:flex-col max-[600px]:px-[7vw]"
                  >
                    <div className="w-full absolute left-0 bottom-0 top-0 h-full">
                      <div
                        className={`size-[1vw] max-[600px]:size-[2.5vw] translate-x-[-50%] relative aspect-square rounded-full jd-${item.id}`}
                        style={activeStyle}
                      ></div>
                      <div
                        className={`h-[94%] w-px origin-bottom rounded-full jl-${item.id}`}
                        style={activeStyle}
                      ></div>
                    </div>

                    <div className="mt-[-1vw] space-y-[0.7vw] max-[600px]:mt-[-2vw]">
                      <h4
                        className={`title-${item.id} font-heading text-[1.85vw] leading-[1.1] max-[600px]:text-[5.5vw]`}
                      >
                        {item.heading}
                      </h4>
                      <p
                        className={`description-${item.id} w-[96%] text-[1.05vw] leading-[1.35] max-[600px]:w-[94%] max-[600px]:text-[3.7vw]`}
                        style={mutedTextStyle}
                      >
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-1/2 flex items-center justify-start w-full">
              <div className="w-[34%] shrink-0 pt-[2vw] max-[600px]:pt-[5vw] max-[600px]:w-[30%] h-full">
                {periodLabel ? (
                  <p
                    className="text-[1.65vw] leading-none max-[600px]:text-[4.2vw]"
                    style={mutedTextStyle}
                  >
                    {periodLabel}
                  </p>
                ) : null}
              </div>

              <div className="w-full flex h-full gap-x-[15vw] ml-[5vw] max-[600px]:gap-x-[36vw] max-[600px]:ml-[6vw]">
                {bottomItems.map((item) => (
                  <div
                    key={`bottom-${item.id}`}
                    className="relative h-full w-[36vw] px-[2.2vw] max-[600px]:w-[78vw] max-[600px]:px-[7vw]"
                  >
                    <div className="w-full absolute left-0 bottom-[-1%] h-full">
                      <div
                        className={`h-[94%] origin-top w-px rounded-full max-[600px]:h-full jl-${item.id}`}
                        style={activeStyle}
                      ></div>
                      <div
                        className={`size-[1vw] max-[600px]:size-[2.5vw] translate-x-[-50%] relative w-auto aspect-square rounded-full jd-${item.id}`}
                        style={activeStyle}
                      ></div>
                    </div>

                    <div className="flex h-full w-full flex-col justify-end space-y-[0.7vw]">
                      <h4
                        className={`title-${item.id} font-heading text-[1.85vw] leading-[1.1] max-[600px]:text-[5.5vw]`}
                      >
                        {item.heading}
                      </h4>
                      <p
                        className={`description-${item.id} w-[96%] text-[1.05vw] leading-[1.35] max-[600px]:w-[94%] max-[600px]:text-[3.7vw]`}
                        style={mutedTextStyle}
                      >
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
