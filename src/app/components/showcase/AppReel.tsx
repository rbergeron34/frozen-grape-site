"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { AppEntry } from "@/lib/apps";
import { AppScreen, isLandscape } from "./screens";
import styles from "./showcase.module.css";

type AppReelProps = {
  app: AppEntry;
  /** Which feature is up. */
  beat: number;
  /** False until the feature steps are running: the still screen shows instead. */
  reel: boolean;
  /** This app is the one on screen, open enough to watch. */
  playing: boolean;
  /** The app on screen loads every clip; the one after it, only its first. */
  load: "all" | "first" | "none";
};

/** What fills the phone: a short recording or a real screenshot for each feature. */
export function AppReel({ app, beat, reel, playing, load }: AppReelProps) {
  if (!reel || !app.showcaseFeatures.some((feature) => feature.clip || feature.still)) {
    return <AppScreen app={app} eager={load === "all"} />;
  }
  return (
    <>
      {/* Other apps keep only the feature they'd show, so the page doesn't load every picture at once. */}
      {app.showcaseFeatures.map((feature, index) => (load === "all" || index === beat) && (
        <div className={styles.beatLayer} data-current={index === beat} key={feature.title}>
          {feature.clip ? (
            <Clip
              src={`/assets/apps/${app.slug}/clips/${feature.clip}`}
              landscape={isLandscape(app)}
              playing={playing && index === beat}
              load={load === "all" || (load === "first" && index === 0)}
            />
          ) : feature.still ? (
            <Still src={`/assets/apps/${app.slug}/${feature.still}`} landscape={isLandscape(app)} load={load !== "none"} />
          ) : (
            <AppScreen app={app} eager={load === "all"} />
          )}
        </div>
      ))}
    </>
  );
}

function Clip({ src, landscape, playing, load }: { src: string; landscape: boolean; playing: boolean; load: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [saveData] = useState(
    () => typeof navigator !== "undefined" && (navigator as { connection?: { saveData?: boolean } }).connection?.saveData === true,
  );

  // Plays once from the start each time its feature comes up, then rests on the
  // last frame. If the browser refuses (Low Power Mode), the first frame stays.
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (!playing) { element.pause(); return; }
    element.currentTime = 0;
    element.play().catch(() => {});
  }, [playing, load]);

  return (
    <>
      <Still src={`${src}.jpg`} landscape={landscape} load={load} />
      {load && !saveData && (
        <video ref={video} className={styles.clip} src={`${src}.mp4`} muted playsInline preload="auto" tabIndex={-1} disablePictureInPicture disableRemotePlayback />
      )}
    </>
  );
}

function Still({ src, landscape, load }: { src: string; landscape: boolean; load: boolean }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      loading={load ? "eager" : "lazy"}
      sizes={landscape ? "(max-width: 900px) 440px, 724px" : "(max-width: 900px) 248px, 352px"}
      className="object-cover object-top"
    />
  );
}
