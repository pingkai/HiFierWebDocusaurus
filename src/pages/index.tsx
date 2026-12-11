import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Translate, { translate } from '@docusaurus/Translate';
import styles from './index.module.css';
import HomepageFeatures from '../components/HomepageFeatures';

function HomepageHeader(): React.JSX.Element {
  const AppStoreBadge = translate({
    id: 'homepage.badge.appStore',
    message: 'https://s2.loli.net/2025/10/11/aB7XC952UAKkdSr.png',
    description: 'App Store download badge image URL',
  });

  const GooglePlayBadge = translate({
    id: 'homepage.badge.googlePlay',
    message:
      'https://files.seeusercontent.com/2026/04/07/6oNk/GetItOnGooglePlay_Badge_Web_colo.png',
    description: 'Google Play download badge image URL',
  });

  const AndroidAPKBadge = translate({
    id: 'homepage.badge.androidApk',
    message: 'https://files.seeusercontent.com/2026/07/16/gKr2/116086122-1024x303-1.png',
    description: 'Android APK download badge image URL',
  });

  return (
    <header
      className={clsx(
        'border-hairline bg-surface text-ink relative overflow-hidden border-b py-12 transition-colors duration-300 lg:py-20',
        styles.heroBanner,
      )}
    >
      {/* 氛围光晕 */}
      <div
        aria-hidden="true"
        className="bg-accent-soft pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full blur-3xl transition-colors duration-300 sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="bg-accent-soft pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full opacity-70 blur-3xl transition-colors duration-300"
      />

      {/* 统一控制左右 padding 与最大宽度 */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-10 px-5 sm:px-8 lg:flex-row lg:gap-12 lg:px-12 xl:px-16">
        {/* 左侧文案与下载按钮 */}
        <div className="order-last w-full min-w-0 text-left lg:order-first lg:max-w-[60%] lg:flex-1">
          <div className="border-hairline bg-card text-ink-muted mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium shadow-xs backdrop-blur-sm transition-colors duration-300 sm:text-sm dark:text-[#EFE4D6]">
            <span className="bg-accent h-2 w-2 animate-pulse rounded-full" />
            <span>Bit-Perfect · DSD · AutoEq</span>
          </div>

          <h1
            className="hero__title text-ink mb-4 text-left leading-[1.15] font-bold tracking-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
          >
            <span className="bg-linear-to-r from-[#241A14] via-[#5A3E28] to-[#9E6B2B] bg-clip-text text-transparent dark:from-[#FFF9F0] dark:via-[#EBC694] dark:to-[#D4984E]">
              HiFier
            </span>
            <br />
            <span className="lg:whitespace-nowrap">
              <Translate id="homepage.hero.tagline">Hi-Res Music Player</Translate>
            </span>
          </h1>

          <p
            className="hero__subtitle text-ink-muted max-w-2xl text-left leading-relaxed font-normal dark:text-[#E6D9C8]"
            style={{ fontSize: 'clamp(1rem, 1.8vw, 1.35rem)' }}
          >
            <Translate id="homepage.hero.subtitle">
              USB DAC exclusive & DoP output, native DSD / SACD ISO / CUE playback, and built-in
              AutoEq.
            </Translate>
          </p>

          {/* 下载按钮组 */}
          <div
            className={clsx(
              styles.buttons,
              'mt-7 flex flex-row flex-wrap items-center justify-start gap-2.5 sm:gap-3 xl:flex-nowrap',
            )}
          >
            <a
              href="https://apps.apple.com/app/id6740998246"
              target="_blank"
              rel="noopener noreferrer"
              className="group focus-visible:outline-accent inline-flex shrink-0 items-center rounded-xl p-1 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <img
                src={AppStoreBadge}
                className="h-14 w-36 rounded-lg transition-transform duration-300 group-hover:brightness-105 sm:w-36 xl:w-40"
                alt={translate({
                  id: 'homepage.badge.appStore.alt',
                  message: 'Download HiFier on the App Store',
                })}
              />
            </a>

            <a
              href="https://play.google.com/store/apps/details?id=top.mediacare.hifier"
              target="_blank"
              rel="noopener noreferrer"
              className="group focus-visible:outline-accent inline-flex shrink-0 items-center rounded-xl p-1 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <img
                src={GooglePlayBadge}
                className="h-14 w-36 rounded-lg transition-transform duration-300 group-hover:brightness-105 sm:w-40 xl:w-44"
                alt={translate({
                  id: 'homepage.badge.googlePlay.alt',
                  message: 'Get HiFier on Google Play',
                })}
              />
            </a>

            <a
              href="https://www.pgyer.com/hifier"
              target="_blank"
              rel="noopener noreferrer"
              className="group focus-visible:outline-accent inline-flex shrink-0 items-center rounded-xl border-2 border-[#FFFFFF77] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <img
                src={AndroidAPKBadge}
                className="h-14 w-36 rounded-lg transition-transform duration-300 group-hover:brightness-105 sm:w-40 xl:w-44"
                alt={translate({
                  id: 'homepage.badge.androidApk.alt',
                  message: 'Download HiFier Android APK',
                })}
              />
            </a>
          </div>
        </div>

        {/* 右侧手机预览图 */}
        <div className="order-first flex w-full justify-center lg:order-last lg:max-w-[40%] lg:flex-1 lg:justify-end">
          <div className="group relative inline-block">
            <div
              aria-hidden="true"
              className="bg-accent-soft pointer-events-none absolute inset-6 rounded-3xl opacity-65 blur-2xl transition-all duration-500 group-hover:scale-110 group-hover:opacity-100"
            />
            <img
              src="https://files.seeusercontent.com/2026/04/07/0Uat/music_phone.png"
              srcSet="https://files.seeusercontent.com/2026/04/07/Jgo1/music_phone2x.png 2x, https://files.seeusercontent.com/2026/04/07/Qw4f/music_phone3x.png 3x"
              className="relative h-auto w-full max-w-[500px] transition-all duration-500 ease-out select-none group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:rotate-[-1deg] group-hover:drop-shadow-2xl"
              alt={translate({
                id: 'homepage.hero.previewAlt',
                message: 'HiFier Hi-Fi Music Player mobile interface preview',
              })}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home(): React.JSX.Element {
  return (
    <Layout
      title={translate({
        id: 'homepage.meta.title',
        message: 'HiFi Music Player',
      })}
      description={translate({
        id: 'homepage.meta.description',
        message:
          'HiFier official website: Cross-platform Hi-Fi music player with USB DAC exclusive mode, DoP, DSD, SACD ISO, CUE, AutoEq parametric EQ, and NAS/cloud streaming.',
      })}
    >
      <HomepageHeader />
      <main className="bg-surface-subtle relative transition-colors duration-300">
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
