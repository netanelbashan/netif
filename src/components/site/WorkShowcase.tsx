import { ArrowUpLeft } from "lucide-react";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ProjectCard } from "@/components/site/ProjectCard";
import { useLang } from "@/lib/i18n";
import {
  DESKTOP_RATIO,
  MOBILE_RATIO,
  displayUrl,
  panDistance,
  projects,
  type Project,
} from "@/lib/projects";

const COUNT = projects.length;
/** Share of a project's scroll distance during which the next one wipes in. */
const WIPE = 0.28;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (value: number) => 1 - (1 - value) ** 3;

// The backdrop holds each project's colour and blends only while the next one wipes in.
const worldStops = projects.flatMap((_, i) => (i === 0 ? [0] : [i - WIPE, i]));
const worldColors = projects.flatMap((project, i) =>
  i === 0 ? [project.world] : [projects[i - 1]!.world, project.world],
);

/** One project's capture: wipes up over the previous one, then scrolls inside the screen. */
function Slide({
  project,
  index,
  position,
  device,
}: {
  project: Project;
  index: number;
  position: MotionValue<number>;
  device: "desktop" | "mobile";
}) {
  const shot = project[device];
  const distance = panDistance(shot, device === "desktop" ? DESKTOP_RATIO : MOBILE_RATIO);
  // The phone trails the browser slightly, so the two screens never move as one flat layer.
  const lag = device === "mobile" ? 0.05 : 0;
  const clipPath = useTransform(position, (value) => {
    const hidden = index === 0 ? 0 : 1 - easeOut(clamp((value - index - lag + WIPE) / WIPE));
    return `inset(${hidden * 100}% 0% 0% 0%)`;
  });
  const y = useTransform(
    position,
    (value) => `${-distance * clamp((value - index - lag - 0.06) / 0.62)}%`,
  );
  return (
    <m.div className="work-slide" style={{ clipPath }}>
      <m.img
        src={shot.src}
        alt=""
        width={1000}
        height={Math.round(1000 * shot.ratio)}
        loading="lazy"
        decoding="async"
        className="work-shot"
        style={{ y }}
      />
    </m.div>
  );
}

function NavItem({
  project,
  index,
  active,
  position,
  onSelect,
}: {
  project: Project;
  index: number;
  active: boolean;
  position: MotionValue<number>;
  onSelect: () => void;
}) {
  const { t } = useLang();
  const scaleX = useTransform(position, (value) => clamp(value - index));
  return (
    <li>
      <button type="button" onClick={onSelect} aria-current={active || undefined}>
        <span className="work-nav-line">
          <m.span style={{ scaleX }} />
        </span>
        <span>{t(project.short, project.shortEn)}</span>
      </button>
    </li>
  );
}

/** Desktop: the scene pins and the page scroll drives the sites inside the screens. */
function PinnedShowcase() {
  const { t } = useLang();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const { scrollYProgress: entrance } = useScroll({
    target: track,
    offset: ["start end", "start start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.3 });
  const position = useTransform(smooth, (value) => value * COUNT);
  const backgroundColor = useTransform(position, worldStops, worldColors);
  const scale = useTransform(entrance, [0.2, 1], [0.84, 1]);
  const rotateX = useTransform(entrance, [0.2, 1], [16, 0]);
  const phoneY = useTransform(entrance, [0.2, 1], [140, 0]);

  useMotionValueEvent(position, "change", (value) => {
    setActive(Math.min(COUNT - 1, Math.max(0, Math.floor(value + WIPE / 2))));
  });

  function jumpTo(index: number) {
    const element = track.current;
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.scrollY;
    const travel = element.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((index + 0.04) / COUNT) * travel, behavior: "smooth" });
  }

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const badgeX = useSpring(cursorX, { stiffness: 320, damping: 30, mass: 0.4 });
  const badgeY = useSpring(cursorY, { stiffness: 320, damping: 30, mass: 0.4 });
  const [hovering, setHovering] = useState(false);

  function trackCursor(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    if (!hovering) {
      // Start under the cursor instead of flying in from the last position.
      cursorX.jump(x);
      cursorY.jump(y);
      badgeX.jump(x);
      badgeY.jump(y);
      setHovering(true);
      return;
    }
    cursorX.set(x);
    cursorY.set(y);
  }

  const project = projects[active]!;
  return (
    <div
      ref={track}
      className="work-track"
      style={{ "--work-count": COUNT } as CSSProperties}
      data-testid="work-track"
    >
      <m.div
        className="work-panel"
        style={
          {
            backgroundColor,
            "--world": project.world,
            "--world-ink": project.ink,
          } as never
        }
      >
        <nav className="work-nav" aria-label={t("בחירת פרויקט", "Choose a project")}>
          <ol>
            {projects.map((item, index) => (
              <NavItem
                key={item.url}
                project={item}
                index={index}
                active={index === active}
                position={position}
                onSelect={() => jumpTo(index)}
              />
            ))}
          </ol>
        </nav>

        <div className="work-scene">
          <div className="work-info">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={project.url}
                initial="hidden"
                animate="visible"
                exit="gone"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.06 } },
                  gone: { opacity: 0, y: -16, transition: { duration: 0.16 } },
                }}
              >
                {[
                  <p className="work-type" key="type">
                    {t(project.type, project.typeEn)}
                  </p>,
                  <h3 key="name">{t(project.name, project.nameEn)}</h3>,
                  <p className="work-text" key="text">
                    {t(project.text, project.textEn)}
                  </p>,
                  <a
                    key="link"
                    className="work-visit"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("לצפייה באתר", "View website")}
                    <ArrowUpLeft className="flip-ltr" aria-hidden="true" />
                  </a>,
                ].map((child) => (
                  <m.div
                    key={child.key}
                    variants={{
                      hidden: { opacity: 0, y: 26 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.5, ease: [0.2, 0.7, 0.2, 1] },
                      },
                    }}
                  >
                    {child}
                  </m.div>
                ))}
              </m.div>
            </AnimatePresence>
          </div>

          {/* Duplicates the visible link above, so it stays out of the tab order. */}
          <a
            className="work-devices"
            href={project.url}
            target="_blank"
            rel="noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            onPointerMove={trackCursor}
            onPointerLeave={() => setHovering(false)}
          >
            <m.div
              className="work-browser"
              style={{ scale, rotateX, transformPerspective: 1400, originY: 1 }}
            >
              <div className="work-browser-bar">
                <span className="work-browser-dots" />
                <span className="work-browser-url" dir="ltr">
                  {displayUrl(project.url)}
                </span>
              </div>
              <div className="work-screen">
                {projects.map((item, index) => (
                  <Slide
                    key={item.url}
                    project={item}
                    index={index}
                    position={position}
                    device="desktop"
                  />
                ))}
              </div>
            </m.div>
            <m.div className="work-phone" style={{ y: phoneY }}>
              <div className="work-phone-screen">
                {projects.map((item, index) => (
                  <Slide
                    key={item.url}
                    project={item}
                    index={index}
                    position={position}
                    device="mobile"
                  />
                ))}
              </div>
            </m.div>
            <m.span className="work-cursor" style={{ x: badgeX, y: badgeY }}>
              <span data-visible={hovering || undefined}>{t("לאתר", "Visit")}</span>
            </m.span>
          </a>
        </div>
      </m.div>
    </div>
  );
}

/** Touch screens and reduced motion: a swipeable row of project cards. */
function ProjectRail() {
  const { t } = useLang();
  const rail = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const element = rail.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const items = [...element.children];
    const visible = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = items.indexOf(entry.target);
          if (entry.isIntersecting) visible.add(index);
          else visible.delete(index);
        }
        if (visible.size) setActive(Math.min(...visible));
      },
      { root: element, threshold: 0.9 },
    );
    for (const child of items) observer.observe(child);
    return () => observer.disconnect();
  }, []);

  function goTo(index: number) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.current?.children[index]?.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: reduce ? "auto" : "smooth",
    });
  }

  return (
    <div className="work-rail-wrap">
      <ul className="work-rail" ref={rail}>
        {projects.map((project, index) => (
          <li key={project.url}>
            <ProjectCard project={project} active={index === active} />
          </li>
        ))}
      </ul>
      <div className="work-rail-dots">
        {projects.map((project, index) => (
          <button
            key={project.url}
            type="button"
            onClick={() => goTo(index)}
            aria-label={t(project.name, project.nameEn)}
            aria-current={index === active || undefined}
          />
        ))}
      </div>
    </div>
  );
}

/** Styles show one of the two, by screen width and motion preference. */
export function WorkShowcase() {
  return (
    <>
      <PinnedShowcase />
      <ProjectRail />
    </>
  );
}
