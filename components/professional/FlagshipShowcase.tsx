"use client";
import { useRef } from "react";
import type { Flagship } from "@/data/portfolio";
import StatCell from "@/components/professional/StatCell";
import QuickQuoteMock from "@/components/professional/mocks/QuickQuoteMock";
import FlagshipVideo from "@/components/professional/FlagshipVideo";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { usePointerTilt } from "@/hooks/usePointerTilt";
import styles from "./FlagshipShowcase.module.css";

/**
 * One flagship product as a scroll-driven story: a sticky visual panel
 * (CSS product mock) pins while the narrative steps scroll past it.
 * Scroll progress is exposed as --p on the root, which the mocks read for
 * their parallax layers. Reveal/cascade nodes are picked up by the world's
 * existing useReveal pass — no extra wiring here.
 *
 * A flagship with a recorded demo (mock "video") lays out wide instead: the
 * video spans the container above the story, because its captions are drawn
 * for a full screen and would be unreadable in the 460px column. It does not
 * tilt, so its controls stay where the pointer expects them.
 */
export default function FlagshipShowcase({
  flagship,
  reduceMotion,
}: {
  flagship: Flagship;
  reduceMotion: boolean;
}) {
  const rootRef = useRef<HTMLElement>(null);
  useScrollProgress(rootRef, { reduceMotion, setVar: true });
  // The product panel leans toward the pointer, like something you could pick up.
  const panelRef = useRef<HTMLDivElement>(null);
  usePointerTilt(panelRef, { reduceMotion });

  const steps = (
    <div data-cascade className={flagship.video ? styles.stepsWide : styles.steps}>
      {flagship.steps.map((step) => (
        <div key={step.label} data-reveal="0" className={styles.step}>
          <div className={styles.stepLabel}>{step.label}</div>
          <h4 className={styles.stepTitle}>{step.title}</h4>
          <p className={styles.stepBody}>{step.body}</p>
          {step.link && (
            <a
              href={step.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.stepLink}
            >
              {step.linkLabel} →
            </a>
          )}
        </div>
      ))}
    </div>
  );
  const stack = (
    <div className={styles.stack}>
      {flagship.stack.map((s) => (
        <span key={s} className={styles.stackChip}>
          {s}
        </span>
      ))}
    </div>
  );
  const metricsAndCta = (
    <>
      <div
        data-reveal="0"
        className={flagship.video ? styles.metricsWide : styles.metricsGrid}
      >
        {flagship.metrics.map((m) => (
          <StatCell key={m.l} stat={m} reduceMotion={reduceMotion} />
        ))}
      </div>

      {flagship.link && (
        <div data-reveal="0" className={styles.ctaRow}>
          <a
            href={flagship.link}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaBtn}
          >
            {flagship.linkLabel} →
          </a>
        </div>
      )}
    </>
  );

  return (
    <article ref={rootRef} className={styles.showcase}>
      <header data-reveal="0" className={styles.head}>
        <div className={styles.kicker}>{flagship.kicker}</div>
        <h3 className={styles.name}>
          {flagship.name}
          {flagship.badge && (
            <span className={styles.badge}>{flagship.badge}</span>
          )}
        </h3>
        <p className={styles.oneLiner}>{flagship.oneLiner}</p>
      </header>

      {flagship.mock === "video" && flagship.video ? (
        <>
          <div data-reveal="0" className={styles.videoStage}>
            <div className={styles.videoPanel}>
              <div className={styles.visualBar} />
              <FlagshipVideo
                src={flagship.video.src}
                poster={flagship.video.poster}
                label={flagship.video.label}
                reduceMotion={reduceMotion}
              />
            </div>
            <p className={styles.videoCaption}>{flagship.video.caption}</p>
            {stack}
          </div>
          {steps}
          {metricsAndCta}
        </>
      ) : (
        <div className={styles.grid}>
          <div className={styles.visualCol}>
            <div data-reveal="0" className={styles.stickyBox}>
              <div ref={panelRef} className={styles.visualPanel}>
                <div className={styles.visualBar} />
                <QuickQuoteMock img={flagship.mockImg} />
              </div>
              {stack}
            </div>
          </div>

          <div className={styles.narrative}>
            {steps}
            {metricsAndCta}
          </div>
        </div>
      )}
    </article>
  );
}
