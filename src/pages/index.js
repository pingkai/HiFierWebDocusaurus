import React from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import styles from "./index.module.css";
import HomepageFeatures from "../components/HomepageFeatures";

function HomepageHeader() {
  const { siteConfig, i18n } = useDocusaurusContext();
  const isZh = i18n.currentLocale === "zh-Hans";

  const AppStoreBadge = isZh
    ? "https://s2.loli.net/2025/10/11/hVNlg9kKWyzPuUr.png"
    : "https://s2.loli.net/2025/10/11/aB7XC952UAKkdSr.png";

  const GooglePlayBadge = isZh
    ? "https://files.seeusercontent.com/2026/04/07/Tmu0/GetItOnGooglePlay_Badge_Web_colo.png"
    : "https://files.seeusercontent.com/2026/04/07/6oNk/GetItOnGooglePlay_Badge_Web_colo.png";

  const AndroidAPKBadge =
    "https://files.seeusercontent.com/2026/07/16/gKr2/116086122-1024x303-1.png";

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
          {isZh ? (
            <>
              HiFier
              <br />
              专业高解析度音乐播放器
            </>
          ) : (
            <>
              HiFier
              <br />
              Hi-Res Music Player
            </>
          )}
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
          {isZh
            ? "支持 USB DAC 硬件独占与 DoP 源码输出，兼容 DSD、SACD ISO、CUE 分轨及 AutoEq 耳机校准。"
            : "USB DAC exclusive & DoP output, native DSD / SACD ISO / CUE playback, and built-in AutoEq."}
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
              alt={
                isZh
                  ? "在 App Store 下载 HiFier"
                  : "Download HiFier on the App Store"
              }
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
              alt={
                isZh
                  ? "在 Google Play 获取 HiFier"
                  : "Get HiFier on Google Play"
              }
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
              alt={
                isZh
                  ? "下载 HiFier Android 安装包 (APK)"
                  : "Download HiFier Android APK"
              }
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
          alt={
            isZh
              ? "HiFier 无损音乐播放器手机界面预览"
              : "HiFier Hi-Fi Music Player mobile interface preview"
          }
        />
      </div>
    </header>
  );
}

export default function Home() {
  const { siteConfig, i18n } = useDocusaurusContext();
  const isZh = i18n.currentLocale === "zh-Hans";

  return (
    <Layout
      title={isZh ? "高解析度音乐播放器" : "HiFi Music Player"}
      description={
        isZh
          ? "HiFier 官方主页：面向发烧友的跨平台无损音乐播放器，支持 USB DAC 硬件独占、DoP 源码输出、DSD/SACD ISO、CUE 分轨、AutoEq 耳机校准及 NAS/网盘串流。"
          : "HiFier official website: Cross-platform Hi-Fi music player with USB DAC exclusive mode, DoP, DSD, SACD ISO, CUE, AutoEq parametric EQ, and NAS/cloud streaming."
      }
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
