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

const DAILY_AI_SLICES = [
  {
    index: '01',
    title: { zh: '日常主力 AI 工具链分工', en: 'Daily Multi-AI Toolchain' },
    meta: { zh: 'Claude · Cursor · Codex · Gemini', en: 'Claude · Cursor · Codex · Gemini' },
    body: {
      zh: '不是临时突击尝鲜，而是每天都在高频混用：Claude 帮我拆定位逻辑与克制改写文案，Gemini 跑多模态素材理解，Cursor / Codex 直接把脑中交互做成可点网页——做 FLORA 时，从聊透 4 种花习性到调通摄像头追踪防抖，全在日常工作流里一天跑完。',
      en: 'Used daily as a real workflow—not a one-off demo: Claude sharpens positioning and messaging restraint, Gemini handles multimodal asset prep, and Cursor/Codex turn ideas into live interactive pages within a single day.',
    },
  },
  {
    index: '02',
    title: { zh: '高频用 Agent 的真实体感', en: 'First-Hand Agent Friction Notes' },
    meta: { zh: '桌面 Agent · 跨端委派 · 失败阈值', en: 'Desktop Agents · Handoffs · Limits' },
    body: {
      zh: '平时拿海内外多款 Agent 处理竞品调研、日程汇总、发票整理等真实杂活，切身踩过「授权弹窗劝退、长任务中断卡死、幻觉硬发」的坑。正是这种重度用户的痛感，让我在做 FLORA 时第一时间加上“无摄像头滑块兜底”，把权限门槛降到最低。',
      en: 'Using domestic and global Agents daily for real research, summaries, and admin work exposed exact drop-off moments—permission walls, mid-run stalls, and fragile automation—which is why I built a zero-camera slider fallback into FLORA from hour one.',
    },
  },
  {
    index: '03',
    title: { zh: '把极客玩意翻译给普通人', en: 'Translating Tech into Mass Delight' },
    meta: { zh: '3 秒上手 · 自然直觉 · 主动分享', en: '3-Sec Intuition · Organic Sharing' },
    body: {
      zh: 'AI 重度用户最容易陷入技术自嗨；我的习惯是每玩透一个新能力，就拿给非科技圈的朋友试玩——不用解释什么是“手部 21 关键点”，只要张手花开、捏指花合，对方 3 秒就能笑出来并顺手录屏转发。这正是做大众 AI 产品营销最核心的体感。',
      en: 'Power users easily slip into jargon. My personal test is handing every new prototype to non-tech friends: skip explaining 21-point hand tracking—when an open palm blooms a flower in 3 seconds, they smile and record it themselves.',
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
              ? 'AI 重度用户的周末个人实作 · 多模态视觉交互原型（本人出镜实拍）'
              : 'Heavy AI User Side Project · Multimodal Vision Prototype (Filmed Solo)'}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-white">
            {lang === 'zh'
              ? 'FLORA · 把日常玩 AI 的灵感做成「3 秒上手」的手势控花网页'
              : 'FLORA · Turning Everyday AI Tinkering into a 3-Second Gesture Web Experience'}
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

      {/* 3-Column Everyday AI Heavy-User Narrative Strip */}
      <ProtoBriefStrip
        lang={lang}
        columns={[
          {
            label: { zh: '01 · 日常灵感触发', en: '01 · Everyday Spark' },
            title: { zh: '不是命题作业，是爱玩 AI 的随手实验', en: 'Born from Daily AI Curiosity' },
            body: {
              zh: '平时习惯一有新奇念头就拉 AI 搭个小玩具：看完花展突想试试「不点任何按钮，张开手就让屏幕里的花跟着呼吸」，当天晚上就动手把脑洞做成了能打开玩的网页。',
              en: 'Whenever a spark hits, I prototype it with AI immediately: after a botanical show I wondered if a flower could breathe with my hand—zero buttons—and built it that same night.',
            },
          },
          {
            label: { zh: '02 · 多 AI 工具接力', en: '02 · Multi-AI Relay' },
            title: { zh: '从画风设定到防抖调优一人跑通', en: 'Solo Relay Across AI Tools' },
            body: {
              zh: '先和 Claude / Gemini 敲定牡丹、芍药、昙花、荷花的昼夜节奏与帧序列，再进 Cursor / Codex 边写边调摄像头关键点平滑算法，反复微调阻尼感直到“跟手不抽搐”。',
              en: 'Co-designed 4 day/night flower moods with Claude & Gemini, then iterated webcam landmark smoothing in Cursor & Codex until petal motion felt fluid rather than jittery.',
            },
          },
          {
            label: { zh: '03 · 重度用户的边界直觉', en: '03 · Friction Instinct' },
            title: { zh: '踩过权限与卡顿的坑，所以默认给兜底', en: 'Built-In Fallback from Real Use' },
            body: {
              zh: '自己天天测各类 AI 应用最怕“一上来就要权限、一识别失败就卡死”，所以专门做了底部手动滑块 + 昼夜切换，哪怕不开摄像头或暗光环境也能 3 秒玩懂。',
              en: 'Daily testing of AI apps taught me permission walls kill curiosity fast—so I paired live hand tracking with a tactile slider fallback that works cleanly even without a camera.',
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
                ? '本人出镜实录 · 点击右侧节点可直达手势开合片段'
                : 'Filmed live solo · Click chapters on the right to jump directly'}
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
              {lang === 'zh' ? '交互打磨细节' : 'Interaction Polish'}
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-zinc-300">
              <li className="flex gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                <span>
                  {lang === 'zh'
                    ? '手掌张合距离 → 平滑阻尼映射到 0%–100% 花朵绽放帧'
                    : 'Palm openness → damped 0%–100% continuous petal scrubbing'}
                </span>
              </li>
              <li className="flex gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                <span>
                  {lang === 'zh'
                    ? '4 类花种按植物习性自动切换昼夜画廊背景（昙花入夜）'
                    : '4 botanical themes auto-switch day/night stages by nature'}
                </span>
              </li>
              <li className="flex gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                <span>
                  {lang === 'zh'
                    ? '摄像头画中画 + 底部手动滑块双轨并行，零权限也能玩'
                    : 'Webcam PIP + manual slider fallback removes permission barriers'}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Daily AI & Agent Heavy-User Texture Strip */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141418]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 bg-[#101014] px-5 py-3">
          <p className="text-xs font-semibold text-white">
            {lang === 'zh'
              ? '日常 AI & Agent 重度使用切片（来自每天真实工作流的体感）'
              : 'Everyday AI & Agent Heavy-User Notes (From Daily Real Workflows)'}
          </p>
          <span className="font-mono text-[11px] text-zinc-400">
            {lang === 'zh' ? '工具接力 · 真实踩坑 · 大众翻译' : 'Toolchain · Real Friction · Plain Language'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-px bg-white/10 md:grid-cols-3">
          {DAILY_AI_SLICES.map((slice) => (
            <div key={slice.index} className="bg-[#141418] p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-blue-400 tabular-nums">
                  {slice.index}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  {t(slice.meta, lang)}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-white">
                {t(slice.title, lang)}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                {t(slice.body, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>

      <AgentTransferBar
        lang={lang}
        headline={{
          zh: '既能天天深度用 AI/Agent 摸清能力边界，也能亲手做出让普通人 3 秒玩懂的传播体验页',
          en: 'Combines Daily Power-User Intuition with Solo Delivery of 3-Second Shareable AI Experiences',
        }}
        detail={{
          zh: '面向阶跃星辰 Personal Agent 与多模态能力发布，我不是站在岸边写稿的营销人——每天都在真实用 Agent 解决杂活、亲手用 Vibe Coding 搭互动原型，因此能把极客能力快速翻译成大众愿意上手并主动转发的产品故事。',
          en: 'For StepFun Personal Agent launches, I market from inside the daily product habit—using Agents for real tasks and shipping interactive Vibe Coding demos solo to bridge raw model power and everyday adoption.',
        }}
      />
    </div>
  );
}
