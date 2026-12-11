import React from "react";
import clsx from "clsx";
import styles from "./HomepageFeatures.module.css";
import Translate, { translate } from "@docusaurus/Translate";

interface FeatureItem {
  title: React.ReactNode;
  titleText: string;
  Img: string;
  description: React.ReactNode;
}

interface FeatureProps {
  Img: string;
  title: React.ReactNode;
  titleText: string;
  description: React.ReactNode;
}

const FeatureList: FeatureItem[] = [
  {
    title: (
      <Translate id="homepage.features.hi-res.title">High-res Audio</Translate>
    ),
    titleText: translate({
      id: "homepage.features.hi-res.title",
      message: "High-res Audio",
    }),
    Img: "https://s2.loli.net/2025/10/11/Ydx5sp8H3yobQR6.png",
    description: (
      <Translate id="homepage.features.hi-res.description">
        Enjoy lossless and Hi-res Audio playback. Passthough the DSD data to
        your DAC to enjoy High sample rate audio playback.
      </Translate>
    ),
  },
  {
    title: (
      <Translate id="homepage.features.playback.title">
        Online & Offline Playback,
      </Translate>
    ),
    titleText: translate({
      id: "homepage.features.playback.title",
      message: "Online & Offline Playback,",
    }),
    Img: "https://s2.loli.net/2025/10/11/IkV2pO3Kd8WP9o6.png",
    description: (
      <Translate id="homepage.features.playback.description">
        Download your favorite tracks and listen offline anytime. Enjoy with no
        wait from commonly used cloud disks, media servers and file servers.
      </Translate>
    ),
  },
  {
    title: (
      <Translate id="homepage.features.caching.title">
        Caching Playback
      </Translate>
    ),
    titleText: translate({
      id: "homepage.features.caching.title",
      message: "Caching Playback",
    }),
    Img: "https://s2.loli.net/2025/10/11/wU2DB7mECbrsdhp.png",
    description: (
      <Translate id="homepage.features.caching.description">
        Caching your tracks while listening to save your network cost when you
        play them again.
      </Translate>
    ),
  },
  {
    title: (
      <Translate id="homepage.features.artwork.title">
        Online Lyrics & Artwork image
      </Translate>
    ),
    titleText: translate({
      id: "homepage.features.artwork.title",
      message: "Online Lyrics & Artwork image",
    }),
    Img: "https://s2.loli.net/2025/10/11/wtSVlLADu5N718a.png",
    description: (
      <Translate id="homepage.features.artwork.description">
        Display Online Lyric and Artwork image while listening.
      </Translate>
    ),
  },
  {
    title: (
      <Translate id="homepage.features.formats.title">
        Full Formats Support
      </Translate>
    ),
    titleText: translate({
      id: "homepage.features.formats.title",
      message: "Full Formats Support",
    }),
    Img: "https://s2.loli.net/2025/10/11/y5AULthIJNXKrOB.png",
    description: (
      <Translate id="homepage.features.formats.description">
        Support almost all audio formats and common video formats.
      </Translate>
    ),
  },
  {
    title: (
      <Translate id="homepage.features.playlist.title">
        Custom Playlists
      </Translate>
    ),
    titleText: translate({
      id: "homepage.features.playlist.title",
      message: "Custom Playlists",
    }),
    Img: "https://s2.loli.net/2025/10/11/TdA8oeaXnYp4qUE.png",
    description: (
      <Translate id="homepage.features.playlist.description">
        Organize your music your way with customizable playlists.
      </Translate>
    ),
  },
];

function Feature({
  Img,
  title,
  titleText,
  description,
}: FeatureProps): React.JSX.Element {
  return (
    <div className="group border-hairline bg-card hover:border-accent/60 hover:bg-card-hover relative flex flex-col items-center rounded-2xl border p-6 text-center shadow-sm backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl sm:p-8">
      <div
        aria-hidden="true"
        className="bg-accent-soft pointer-events-none absolute top-8 h-24 w-24 rounded-full opacity-55 blur-2xl transition-all duration-300 group-hover:scale-125 group-hover:opacity-95"
      />

      <div className="bg-surface ring-hairline group-hover:ring-accent/50 relative z-10 mb-5 flex h-28 w-28 items-center justify-center rounded-2xl ring-1 transition-all duration-300 group-hover:scale-105 group-hover:rotate-1">
        {Img && (
          <img
            src={Img}
            className={clsx(
              styles.featureSvg,
              "h-20 w-20 object-contain transition-transform duration-300 group-hover:scale-110",
            )}
            alt={titleText}
          />
        )}
      </div>

      <div className="relative z-10">
        <h3 className="text-ink group-hover:text-accent mb-2.5 text-lg font-bold tracking-tight transition-colors duration-300 sm:text-xl">
          {title}
        </h3>
        <p className="text-ink-muted m-0 text-sm leading-relaxed sm:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): React.JSX.Element {
  return (
    <section
      className={clsx(
        styles.features,
        "bg-surface-subtle relative py-14 transition-colors duration-300 sm:py-20",
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {FeatureList.map((props: FeatureItem, idx: number) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
