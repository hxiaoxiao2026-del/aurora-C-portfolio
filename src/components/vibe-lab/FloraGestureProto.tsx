import { useRef, useState } from 'react';
import { Loader2, Play, Volume2 } from 'lucide-react';
import type { Lang } from '../../types/portfolio';
import { assetUrl, t } from '../../utils/pmmCalculators';
import { AgentTransferBar, ProtoBriefStrip } from './ProtoBriefStrip';

interface FloraGestureProtoProps {
  lang: Lang;
}

const VIDEO_FAST_MP4 = assetUrl('/assets/opt/flora-fast.mp4');
const VIDEO_POSTER = assetUrl('/assets/opt/flora-poster.webp');

const VIDEO_CHAPTERS = [
  {
    id: 'peony',
    time: 0,
    timeLabel: '00:00',
    title: { zh: '牡丹 · 浅色画廊开场', en: 'Peony · Light Editorial Opening' },
    desc: {
      zh: '启动摄像头手势追踪，呈现「In full bloom.」花苞初始态与底部控制坞。',
      en: 'Webcam hand tracking enabled, introducing the bud state and bottom control dock.',
    },
  },
  {
    id: 'chinese-peony',
    time: 1.5,
    timeLabel: '00:01',
    title: { zh: '芍药 · 五指张合实时控花', en: 'Chinese Peony · Live Palm Open/Pinch' },
    desc: {
      zh: '张开手掌花瓣瞬时绽放，指尖捏合平滑收拢，绽放度滑块同步联动反馈。',
      en: 'Opening palm expands petals smoothly; pinching folds them back in real time.',
    },
  },
  {
    id: 'epiphyllum',
    time: 14,
    timeLabel: '00:14',
    title: { zh: '昙花 · 暗夜模式隔空绽放', en: 'Queen of the Night · Dark Mode Bloom' },
    desc: {
      zh: '切换至昙花自动转入纯黑暗夜背景，通过手势反复控制夜绽光影开合。',
      en: 'Switching to Epiphyllum shifts into a dark night stage controlled cleanly by hand.',
    },
  },
] as const;

export function FloraGestureProto({ lang }: FloraGestureProtoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pendingSeekRef = useRef<number | null>(null);
  const [activeChapterId, setActiveChapterId] = useState<string>('peony');
  const [playbackRate, setPlaybackRate] = useState<1 | 0.75>(1);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);

  const playFromOverlay = () => {
    const el = videoRef.current;
    if (!el) return;
    setHasStarted(true);
    setIsBuffering(el.readyState < 3);
    el.playbackRate = playbackRate;
    void el.play().catch(() => {
      setIsBuffering(false);
    });
  };

  const handleJump = (id: string, time: number) => {
    setActiveChapterId(id);
    setHasStarted(true);
    const el = videoRef.current;
    if (!el) return;
    el.playbackRate = playbackRate;
    if (el.readyState >= 1) {
      el.currentTime = time;
      setIsBuffering(el.readyState < 3);
      void el.play().catch(() => {
        setIsBuffering(false);
      });
    } else {
      pendingSeekRef.current = time;
      setIsBuffering(true);
      el.load();
      void el.play().catch(() => {});
    }
  };

  const handleLoadedMetadata = () => {
    const el = videoRef.current;
    if (!el || pendingSeekRef.current === null) return;
    el.currentTime = pendingSeekRef.current;
    el.playbackRate = playbackRate;
    pendingSeekRef.current = null;
    void el.play().catch(() => {
      setIsBuffering(false);
    });
  };

  const handleRateChange = (rate: 1 | 0.75) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  const handleTimeUpdate = () => {
    const current = videoRef.current?.currentTime ?? 0;
    if (current >= 13.5) {
      setActiveChapterId('epiphyllum');
    } else if (current >= 1.2) {
      setActiveChapterId('chinese-peony');
    } else {
      setActiveChapterId('peony');
    }
  };

  return (
    <div
      role="tabpanel"
      id="panel-flora"
      aria-labelledby="tab-flora"
      className="space-y-6"
    >
      <div className="flex flex-col gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-blue-400">
            {lang === 'zh'
              ? '多模态视觉交互原型 · 本人出镜实拍演示'
              : 'Multimodal Vision Prototype · Live On-Camera Walkthrough'}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-white">
            {lang === 'zh'
              ? 'FLORA · 手势隔空控制花朵开合交互网页'
              : 'FLORA · Webcam Hand-Gesture Botanical Web Experience'}
          </h3>
        </div>

        {/* Playback Speed Selector */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-xs text-zinc-400">
            {lang === 'zh' ? '演示倍速' : 'Speed'}
          </span>
          <div
            role="group"
            aria-label={lang === 'zh' ? '选择视频播放倍速' : 'Select playback speed'}
            className="inline-flex rounded-lg border border-white/10 bg-white/[0.05] p-0.5"
          >
            {([1, 0.75] as const).map((rate) => (
              <button
                key={rate}
                type="button"
                aria-pressed={playbackRate === rate}
                onClick={() => handleRateChange(rate)}
                className={`min-h-8 rounded-md px-2.5 font-mono text-xs font-medium tabular-nums whitespace-nowrap transition-colors ${
                  playbackRate === rate
                    ? 'bg-white text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {rate === 1 ? '1.0×' : '0.75×'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3-Column Context / Design / Delivery Strip */}
      <ProtoBriefStrip
        lang={lang}
        columns={[
          {
            label: { zh: '01 · 交互构思', en: '01 · Concept' },
            title: { zh: '零学习成本的隔空手势体验', en: 'Zero-Instruction Gesture Control' },
            body: {
              zh: '将摄像头手部关键点识别转化为自然直觉：五指张开即“绽放”、指尖捏合即“合拢”，普通人 3 秒上手。',
              en: 'Maps webcam hand-tracking to pure intuition: open palm to bloom, pinch fingers to close—understood in 3 seconds.',
            },
          },
          {
            label: { zh: '02 · 视觉与兜底', en: '02 · Craft & Fallback' },
            title: { zh: '明暗双画风切换 + 滑块兜底', en: 'Light/Dark Moods + Slider Fallback' },
            body: {
              zh: '涵盖牡丹、芍药、昙花、荷花四重主题（昙花自动转入暗夜模式），同时内置底部滑块兼顾无摄像头场景。',
              en: 'Switches from light gallery Peony to dark-mode Epiphyllum, with a manual progress bar fallback for camera-free viewing.',
            },
          },
          {
            label: { zh: '03 · 实作验证', en: '03 · Solo Delivery' },
            title: { zh: '个人 Vibe Coding 独立构建与实拍', en: 'Built & Filmed Solo via Vibe Coding' },
            body: {
              zh: '独立完成排版视觉、摄像头手势联动与音频开关，并本人出镜实录完整操作演示，验证端到端原型交付力。',
              en: 'Designed, coded, and recorded live on camera solo—proving rapid end-to-end delivery for interactive launch demos.',
            },
          },
        ]}
      />

      {/* Video Stage + Interactive Chapter & Breakdown Panel */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Video Player Stage */}
        <div className="overflow-hidden rounded-xl border border-white/12 bg-black lg:col-span-8">
          <div className="relative aspect-video w-full bg-black">
            <video
              ref={videoRef}
              poster={VIDEO_POSTER}
              controls={hasStarted}
              playsInline
              preload="metadata"
              onLoadedMetadata={handleLoadedMetadata}
              onTimeUpdate={handleTimeUpdate}
              onWaiting={() => setIsBuffering(true)}
              onCanPlay={() => setIsBuffering(false)}
              onPlaying={() => {
                setHasStarted(true);
                setIsBuffering(false);
              }}
              aria-label={
                lang === 'zh'
                  ? 'FLORA 手势隔空控制花朵开合实拍演示视频'
                  : 'FLORA hand-gesture flower blooming interactive demo video'
              }
              className="h-full w-full object-contain"
            >
              <source src={VIDEO_FAST_MP4} type="video/mp4" />
            </video>

            {!hasStarted && (
              <button
                type="button"
                onClick={playFromOverlay}
                aria-label={
                  lang === 'zh'
                    ? '播放 FLORA 手势隔空控花 28 秒实拍演示'
                    : 'Play 28-second FLORA hand-gesture live demo'
                }
                className="group/play absolute inset-0 flex cursor-pointer items-center justify-center bg-black/25 transition-colors duration-200 hover:bg-black/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80"
              >
                <span className="inline-flex items-center gap-2.5 rounded-xl border border-white/25 bg-zinc-950/85 px-5 py-3 text-sm font-medium text-white shadow-2xl backdrop-blur-md transition-transform duration-150 group-hover/play:scale-[1.03] group-active/play:scale-[0.98]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-zinc-950">
                    <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                  <span>
                    {lang === 'zh' ? '播放 28 秒手势实拍演示' : 'Play 28s Live Gesture Demo'}
                  </span>
                </span>
              </button>
            )}

            {isBuffering && (
              <div
                role="status"
                aria-live="polite"
                className="pointer-events-none absolute top-3.5 right-3.5 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-zinc-950/85 px-3 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-sm"
              >
                <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-400" aria-hidden="true" />
                <span>{lang === 'zh' ? '视频缓冲中...' : 'Buffering...'}</span>
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0C0C0F] px-4 py-3 text-xs text-zinc-300">
            <span className="font-mono text-[11px] text-zinc-400">
              FLORA · FORM IN MOTION · 00:28
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400">
              <Volume2 className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              {lang === 'zh'
                ? '含实录背景音效 · 点击右侧节点可直达手势演示片段'
                : 'Includes audio · Click chapters on the right to jump directly'}
            </span>
          </div>
        </div>

        {/* Interactive Chapter Jumpers & UX Mechanics */}
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#141418] p-5 lg:col-span-4">
          <div>
            <p className="text-xs font-semibold text-white">
              {lang === 'zh' ? '关键演示节点直达' : 'Jump to Key Demo Moments'}
            </p>
            <p className="mt-1 text-[11px] text-zinc-400">
              {lang === 'zh'
                ? '点击任意章节，视频将跳转至对应花种与手势开合画面'
                : 'Select a scene to jump straight to that flower & gesture state'}
            </p>

            <div className="mt-3.5 space-y-2">
              {VIDEO_CHAPTERS.map((chapter) => {
                const isActive = activeChapterId === chapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleJump(chapter.id, chapter.time)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                      isActive
                        ? 'border-white/35 bg-white/[0.08]'
                        : 'border-white/10 bg-[#111114] hover:border-white/25 hover:bg-white/[0.04]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] font-semibold tabular-nums shrink-0 ${
                        isActive ? 'text-blue-400' : 'text-zinc-400'
                      }`}
                    >
                      <Play className="h-3 w-3" aria-hidden="true" />
                      {chapter.timeLabel}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-white">
                        {t(chapter.title, lang)}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-relaxed text-zinc-400">
                        {t(chapter.desc, lang)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Concise Interaction Specs */}
          <div className="mt-4 border-t border-white/10 pt-4">
            <p className="text-[11px] font-semibold tracking-wide text-zinc-400">
              {lang === 'zh' ? '交互设计拆解' : 'Interaction Highlights'}
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-zinc-300">
              <li className="flex gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                <span>
                  {lang === 'zh'
                    ? '手掌张合距离 → 连续帧绽放进度（0%–100%）'
                    : 'Palm openness → continuous bloom frame scrubbing'}
                </span>
              </li>
              <li className="flex gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                <span>
                  {lang === 'zh'
                    ? '4 类花种切换 + 昼夜主题随植物习性自动适配'
                    : '4 botanical scenes with adaptive day/night themes'}
                </span>
              </li>
              <li className="flex gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                <span>
                  {lang === 'zh'
                    ? '摄像头预览窗 + 手动滑块双模式，降低权限门槛'
                    : 'Live webcam PIP + manual slider fallback for accessibility'}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <AgentTransferBar
        lang={lang}
        headline={{
          zh: '把多模态 AI 能力翻译成“3 秒看懂、上手就想转发”的互动体验页',
          en: 'Turn Multimodal AI Capabilities into 3-Second Shareable Interactive Demos',
        }}
        detail={{
          zh: '面向阶跃星辰 Personal Agent 与多模态能力发布，不仅能写清卖点文档，更能独立用 Vibe Coding 做出高审美、可录屏传播的互动验证页，缩短从技术发布到大众口碑的距离。',
          en: 'For StepFun Personal Agent and multimodal launches, I can go beyond messaging docs to solo-build tasteful, camera-ready interactive pages that spark organic user sharing.',
        }}
      />
    </div>
  );
}
