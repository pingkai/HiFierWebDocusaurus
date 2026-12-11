import React from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Translate, { translate } from "@docusaurus/Translate";
import styles from "./index.module.css";
import HomepageFeatures from "../components/HomepageFeatures";

function HomepageHeader(): React.JSX.Element {
  // 图片链接也走 translate()，默认返回英文版；未单独配置的语言会自动回退到英文版
  const AppStoreBadge = translate({
    id: "homepage.badge.appStore",
    message: "https://s2.loli.net/2025/10/11/aB7XC952UAKkdSr.png",
    description: "App Store download badge image URL",
  });

  const GooglePlayBadge = translate({
    id: "homepage.badge.googlePlay",
    message:
      "https://files.seeusercontent.com/2026/04/07/6oNk/GetItOnGooglePlay_Badge_Web_colo.png",
    description: "Google Play download badge image URL",
  });

  const AndroidAPKBadge = translate({
    id: "homepage.badge.androidApk",
    message:
      "https://files.seeusercontent.com/2026/07/16/gKr2/116086122-1024x303-1.png",
    description: "Android APK download badge image URL",
  });

  return (
    <header
      className={clsx("hero hero--primary", styles.heroBanner)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingLeft: "clamp(1rem, 5vw, 10rem)",
        paddingRight: "clamp(1rem, 5vw, 6rem)",
        backgroundColor: "#FAF3EB",
        flexWrap: "nowrap",
      }}
    >
      <div style={{ flex: 1, minWidth: "300px", maxWidth: "50%" }}>
        <h1
          className="hero__title"
          style={{
            color: "#33271F",
            textAlign: "left",
            fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
            fontWeight: 700,
            lineHeight: 1.2,
          }}
        >
          HiFier
          <br />
          <Translate id="homepage.hero.tagline">Hi-Res Music Player</Translate>
        </h1>

        <p
          className="hero__subtitle"
          style={{
            color: "#33271F",
            textAlign: "left",
            fontSize: "clamp(1rem, 2vw, 1.5rem)",
            lineHeight: 1.5,
          }}
        >
          <Translate id="homepage.hero.subtitle">
            USB DAC exclusive & DoP output, native DSD / SACD ISO / CUE
            playback, and built-in AutoEq.
          </Translate>
        </p>

        {/* 下载按钮组 */}
        <div
          className={styles.buttons}
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "1rem",
            flexWrap: "wrap",
            justifyContent: "flex-start",
            marginTop: "1.5rem",
          }}
        >
          <a
            href="https://apps.apple.com/app/id6740998246"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block" }}
          >
            <img
              src={AppStoreBadge}
              style={{ width: "10rem", height: "auto" }}
              alt={translate({
                id: "homepage.badge.appStore.alt",
                message: "Download HiFier on the App Store",
              })}
            />
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=top.mediacare.hifier"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block" }}
          >
            <img
              src={GooglePlayBadge}
              style={{ width: "11rem", height: "auto" }}
              alt={translate({
                id: "homepage.badge.googlePlay.alt",
                message: "Get HiFier on Google Play",
              })}
            />
          </a>
          <a
            href="https://www.pgyer.com/hifier"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block" }}
          >
            <img
              src={AndroidAPKBadge}
              style={{ width: "11rem", height: "auto" }}
              alt={translate({
                id: "homepage.badge.androidApk.alt",
                message: "Download HiFier Android APK",
              })}
            />
          </a>
        </div>
      </div>

      {/* 右侧图片 */}
      <div
        style={{ flex: 1, minWidth: 0, maxWidth: "50%", textAlign: "right" }}
      >
        <img
          src="https://files.seeusercontent.com/2026/04/07/0Uat/music_phone.png"
          srcSet="https://files.seeusercontent.com/2026/04/07/Jgo1/music_phone2x.png 2x, https://files.seeusercontent.com/2026/04/07/Qw4f/music_phone3x.png 3x"
          style={{ width: "100%", height: "auto", maxWidth: 500 }}
          alt={translate({
            id: "homepage.hero.previewAlt",
            message: "HiFier Hi-Fi Music Player mobile interface preview",
          })}
        />
      </div>
    </header>
  );
}

export default function Home(): React.JSX.Element {
  return (
    <Layout
      title={translate({
        id: "homepage.meta.title",
        message: "HiFi Music Player",
      })}
      description={translate({
        id: "homepage.meta.description",
        message:
          "HiFier official website: Cross-platform Hi-Fi music player with USB DAC exclusive mode, DoP, DSD, SACD ISO, CUE, AutoEq parametric EQ, and NAS/cloud streaming.",
      })}
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
