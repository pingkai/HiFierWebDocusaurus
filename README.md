# HiFier - High-Quality Music Player

<img src="./doc/img/app_icon_light.png" alt="HiFier logo" width="128" />

[简体中文版](./README_zh-hans.md)

## Repository Description

This repository contains the source code for the official HiFier website: [hifier.mediacare.top](https://hifier.mediacare.top/). HiFier is not open-source software, so this repository does not contain any source code of the HiFier app itself.

The Android APK provided in the repository's [Releases](https://github.com/pingkai/HiFierWebDocusaurus/releases) is intended solely for users in Mainland China who do not have access to Google Play Services. Using this version on devices with Google Play or in other regions will prevent in-app purchases from activating.

You can report issues in this repository's [Issues](https://github.com/pingkai/HiFierWebDocusaurus/issues) section, including bug reports, feature requests, and usage questions.

## Download

[App Store](https://apps.apple.com/app/id6740998246)

[Google Play](https://play.google.com/store/apps/details?id=top.mediacare.hifier)

#### Android Users in Mainland China

[vivo App Store](https://h5coml.vivo.com.cn/h5coml/appdetail_h5/browser_v2/index.html?appId=4649600)

[Pgyer](https://www.pgyer.com/hifier)

## About HiFier

As an audiophile with ears slightly more sensitive than average—capable of picking up high-frequency details most people miss—and a veteran multimedia developer, I bring years of media player engineering experience to HiFier. During my time at Alibaba, I authored the [Alibaba Cloud Next-Generation Player SDK](https://help.aliyun.com/zh/vod/developer-reference/vod-player-sdk-overview?spm=a2c4g.11186623.0.0.76de461848RrPS). Its playback engine was open-sourced on GitHub as [CicadaPlayer](https://github.com/alibaba/CicadaPlayer), though open-source updates paused after my departure. HiFier continues to build upon this engine, as I know its architecture and codebase inside and out. I extended it specifically for music playback while preserving and refining its original design—which also allows HiFier on Android to support video playback even in USB Exclusive Mode. In today's wireless internet era, HiFier focuses heavily on network streaming capabilities with extensive optimizations, while making local playback effortless.

I have adhered to three core principles throughout the development of HiFier:

### Sound Quality First

Because I am the author of the playback engine itself, I have complete control over every stage of the audio pipeline and ensure zero unnecessary processing is applied during playback. By default, HiFier delivers **bit-perfect** output, processing audio data only when strictly necessary (such as when hardware format support is limited)—a goal general-purpose player engines simply do not share.

On iOS, HiFier supports DoP (DSD over PCM) encapsulation to output raw DSD to USB DACs. On Android, it uses USB Exclusive Mode to communicate directly with USB DACs—bypassing system resampling, audio mixing, and software volume controls that severely degrade sound quality—to achieve bit-perfect output, with full DSD support as well.

### A Productivity Tool

While listening to music isn't traditionally considered "productivity," it is undoubtedly a tool for mental productivity that provides vital emotional value. HiFier is positioned as a productivity tool designed for heavy music listeners and even commercial environments. Inspired by the satisfying, reliable feel of DeWalt power tools that make hard work enjoyable, HiFier strives to be simple, intuitive, and dependable.

#### Keep the Complexity to Ourselves, Leave the Simplicity to You

**Minimize user steps:**

1. HiFier implements discovery protocols for servers such as Samba and Jellyfin. Simply open the app on your phone to discover servers instantly—not through slow LAN scanning—and connect with a single login.
2. HiFier integrates AutoEq. Instead of visiting the AutoEq website, finding your headphone model, configuring parameters, and manually entering EQ values on your phone, you simply search for your headphone model inside HiFier and let the app handle the rest. HiFier also expands the AutoEq database via the Squiglink ecosystem to fetch the latest headphone measurements in real time. You don't have to worry about the technical details—just pick your headphones, and HiFier automatically applies the optimal parameters.

**Minimize user configuration:** When designing any feature, HiFier avoids dumping dozens of confusing parameters onto users to figure out on their own—which, in my view, is a sign of poor product design. Instead, it presents the optimal configuration out of the box, while still giving users ample freedom in subjective areas like visual themes.

**No feature bloat, no half-baked features:** Every feature in HiFier is built to be genuinely useful to the majority of users, with zero bloat. For example, playback speed control is available, yet hidden when listening to regular music—appearing only when playing audiobooks or spoken-word content. Conversely, music recognition appears right where you need it.

Similarly, most users do not know how to configure an equalizer or understand terms like preamp, limiter, high-shelf, low-shelf, PEQ, or convolution—and manual tweaking usually degrades sound quality. Rather than offering a manual EQ, HiFier solves the core need (compensating for headphone frequency response) internally via AutoEq, passing the ideal EQ parameters directly to the playback engine.

When accessing local folders on Android, HiFier delivers the exact same full-featured experience as internal and network files—including CUE sheets, SACD ISOs, album art, and lyrics—so there is no jarring inconsistency. The same applies to DLNA casting: any file accessible in the app can be cast, without arbitrary format restrictions. Incomplete features create friction and leave users guessing when something will break.

Because HiFier uses its own built-in playback engine rather than the phone's system player, format support remains completely consistent across platforms and devices. Many players rely on system decoders and can't even tell users which formats work, forcing them to check their phone's specs. HiFier doesn't even bother listing a "supported formats" page because it's unnecessary mental clutter.

#### One-Handed Operation for Everyday Use

Aside from a few tasks that naturally require two hands (such as typing text), almost all core actions in HiFier can be performed comfortably with one hand. You can pin favorite folders, artists, and recent connections right to the home screen for instant access, and even cast via DLNA or adjust receiver volume one-handed—bringing true tool-like ergonomics to your music experience.

## Modern, Polished Interface

Positioning HiFier as a productivity tool does not mean settling for a barebones UI. With today's powerful smartphones, a clunky interface on an entertainment app only dampens the mood.

1. Rich, colorful UI crafted with gradients, translucency, and blur effects.
2. Built-in 2D graphics engine to overcome Android's poor native blur support.
3. Curated selection of vibrant background themes, each carefully tested and refined.
4. Real-time audio visualizer backgrounds that bring the playback screen to life.
5. Word-by-word synced lyrics rendering.

All visual effects automatically pause when you close the relevant screen or switch the app to the background, ensuring zero unnecessary battery drain.

## Key Features

1. **Supported Cloud Drives:** Baidu Netdisk, 115 Cloud, Aliyun Drive, Quark Cloud Drive, Guangya Cloud Drive, Google Drive, OneDrive, pCloud, Dropbox, Box.
2. **Supported File Servers:** Windows File Sharing (Samba / SMB), WebDAV.
3. **Supported Media Servers:** Jellyfin, Emby, Navidrome, Audio Station, fnOS Music (飞牛音乐).
4. **Supported Audio Extensions:** `mp3`, `wav`, `aac`, `flac`, `ogg`, `wma`, `aiff`, `alac`, `ape`, `m4a`, `dsf`, `dff`, `ac3`, `eac3`, `truehd`, `dts`, `dtshd`, `dtsma`, `aif`, `opus`, `wv`, `tak`, `mka`.
5. **Supported Video Extensions:** `mp4`, `mkv`, `mov`, `wmv`, `flv`, `webm`, `m4v`, `3gp`, `ts`.
6. **Other Supported File Extensions:** `jpg`, `jpeg`, `png`, `iso`, `cue`, `m4b`, `lrc`, `pdf`.
7. **Audiophile Output:** DSD over PCM (DoP) output; USB Exclusive Mode on Android.
8. **Music Recognition:** Identify playing tracks *(not yet available on Android)*.
9. **Apple Ecosystem:** CarPlay and iCloud data sync *(iOS exclusive)*.
10. **Batch Download.**
11. **Variable Playback Speed.**
12. **Audio Enhancement & Visualizer.**
13. **AutoEq Integration.**
14. **Online Album Art & Lyrics Matching.**
15. **Two-Way DLNA Casting & Receiving.**