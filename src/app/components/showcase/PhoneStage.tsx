"use client";

import Image from "next/image";
import { FEATURED_APPS } from "@/lib/apps";
import { AppReel } from "./AppReel";
import { isLandscape } from "./screens";
import { SceneDetails } from "./SceneDetails";
import { PipActivity } from "./PipActivity";
import { sceneFor } from "./scenes";
import { loadFor, type ShowcaseState } from "./useShowcaseState";
import styles from "./showcase.module.css";

export function PhoneStage({ state }: { state: ShowcaseState }) {
  const active = FEATURED_APPS[state.activeIndex];
  return (
    <div className={styles.phoneRig} data-phone-rig data-landscape={isLandscape(active)} aria-hidden="true">
      <div className={styles.phoneShadow} />
      <div className={styles.phoneBody}>
        <span className={styles.volumeButton} /><span className={styles.powerButton} />
        <div className={styles.phoneScreen}>
          <div className={styles.homeScreen}>
            <div className={styles.phoneChrome}><span>9:41</span><span>••• ▰</span></div>
            <span className={styles.island} />
            <div className={styles.homeGreeting}><span>A little more thoughtful.</span><strong>Your every day.</strong></div>
            <div className={styles.homeGrid}>
              {/* Pointer shortcut into each chapter. The rig is aria-hidden, so
                  keyboard and screen reader users get the same jump from the rail. */}
              {FEATURED_APPS.map((app) => (
                <a className={styles.homeApp} href={`#app-${app.slug}`} tabIndex={-1} key={app.slug}>
                  <div className={styles.homeTile} data-grid-icon><Image src={app.icon} alt="" fill sizes="64px" /></div>
                  <span>{app.shortName}</span>
                </a>
              ))}
            </div>
            <div className={styles.phoneSignature}><span>✦</span> Made by Frozen Grape</div>
          </div>
          {active && (
            <div className={styles.openingIcon} data-landscape={isLandscape(active)} key={active.slug}>
              <Image src={active.icon} alt="" width={160} height={160} sizes="(max-height: 650px) 100px, 160px" />
              <span>{active.name}</span>
            </div>
          )}
          {FEATURED_APPS.map((app, index) => (
            <div className={styles.screenLayer} data-screen-layer data-active={index === state.activeIndex} data-landscape={isLandscape(app)} key={app.slug}>
              <AppReel
                app={app}
                reel={state.reel}
                beat={state.beats[index] ?? 0}
                playing={index === state.activeIndex && state.open}
                load={loadFor(index, state.activeIndex)}
              />
            </div>
          ))}
          <div className={styles.glassReflection} />
        </div>
      </div>
      <SceneDetails kind={active ? sceneFor(active.slug).detail : undefined} watch={active?.watchScreen} away={(state.beats[state.activeIndex] ?? 0) > 0} />
      {FEATURED_APPS.map((app, index) => (
        <PipActivity
          key={app.slug}
          activity={sceneFor(app.slug).activity}
          active={index === state.activeIndex}
          eager={Math.abs(index - state.activeIndex) <= 1}
        />
      ))}
    </div>
  );
}
