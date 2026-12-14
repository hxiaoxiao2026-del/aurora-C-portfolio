import { useState, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { CANDIDATE, UI_COPY } from '../data/portfolioData';
import type { ContactFormData, Lang } from '../types/portfolio';
import { buildMailtoHref, t, validateContactForm } from '../utils/pmmCalculators';

interface ContactSectionProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

export function ContactSection({ lang, onLangChange }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'wechat' | 'email' | null>(null);
  const [form, setForm] = useState<ContactFormData>({
    name: '',
    company: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormData, 'required' | 'invalid_email' | 'too_short'>>
  >({});
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);

  const handleCopy = async (value: string, field: 'wechat' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2400);
    } catch {
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2400);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedHref(null);
      return;
    }

    setErrors({});
    const href = buildMailtoHref(form, lang);
    setSubmittedHref(href);
  };

  const errorMessage = (field: keyof ContactFormData) => {
    const code = errors[field];
    if (!code) return null;
    if (code === 'required') {
      return lang === 'zh' ? '请填写此项信息' : 'This field is required';
    }
    if (code === 'invalid_email') {
      return lang === 'zh' ? '请输入有效的邮箱地址' : 'Please enter a valid email address';
    }
    if (code === 'too_short') {
      return lang === 'zh'
        ? '请简述沟通主题（至少 8 个字符）'
        : 'Please include at least 8 characters';
    }
    return null;
  };

  return (
    <>
      <section
        id="contact"
        className="scroll-mt-20 bg-glacial-contact py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 5 Cols: Zero-Friction Direct Contact */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#1449B8] tabular-nums">
                  {lang === 'zh'
                    ? '06 · 预约沟通与现场演示'
                    : '06 · DIRECT CONTACT & LIVE WALKTHROUGH'}
                </p>
                <h2 className="mt-2.5 text-2xl font-extrabold tracking-[-0.03em] text-[#12151C] [text-wrap:balance] sm:text-[32px] sm:leading-[1.18]">
                  {lang === 'zh' ? (
                    <>
                      预约深度沟通
                      <span className="text-[#D4830A]">与现场原型演示</span>
                    </>
                  ) : (
                    <>
                      Start a Conversation{' '}
                      <span className="text-[#D4830A]">&amp; Live Walkthrough</span>
                    </>
                  )}
                </h2>
                <p className="mt-3 text-sm leading-[1.74] text-[#525D70] sm:text-[15px]">
                  {t(UI_COPY.sections.contactSub, lang)}
                </p>

                {/* Unified Hairline Direct Contact Card (WeChat + Email + Instant Actions) */}
                <div className="gallery-shadow mt-7 divide-y divide-[#E6EDF6] overflow-hidden rounded-[22px] border border-[#E6EDF6] bg-white">
                  <div className="flex items-center justify-between gap-4 px-5 py-4">
                    <div>
                      <p className="text-[11px] text-[#7D889B]">
                        {lang === 'zh' ? '微信 / 电话（同号）' : 'WeChat / Phone'}
                      </p>
                      <p className="mt-0.5 font-mono text-base font-bold text-[#12151C] tabular-nums">
                        {CANDIDATE.wechat}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(CANDIDATE.wechat, 'wechat')}
                      className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F7FAFF] px-3.5 py-1.5 text-xs font-semibold text-[#12151C] whitespace-nowrap transition-all duration-200 active:scale-95 hover:border-[#1449B8] hover:bg-[#1449B8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
                    >
                      {copiedField === 'wechat' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === 'zh' ? '已复制' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === 'zh' ? '复制微信号' : 'Copy WeChat'}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4 px-5 py-4">
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#7D889B]">
                        {lang === 'zh' ? '常用邮箱' : 'Email'}
                      </p>
                      <a
                        href={`mailto:${CANDIDATE.email}`}
                        className="mt-0.5 block truncate font-mono text-sm font-semibold text-[#12151C] transition-colors hover:text-[#1449B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
                      >
                        {CANDIDATE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(CANDIDATE.email, 'email')}
                      className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F7FAFF] px-3.5 py-1.5 text-xs font-semibold text-[#12151C] whitespace-nowrap transition-all duration-200 active:scale-95 hover:border-[#1449B8] hover:bg-[#1449B8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === 'zh' ? '已复制' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === 'zh' ? '复制邮箱' : 'Copy Email'}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 bg-[#F7FAFF] px-5 py-3.5">
                    <a
                      href={`mailto:${CANDIDATE.email}`}
                      className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#12151C] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-all duration-200 active:scale-95 hover:bg-[#1449B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'zh' ? '直接发送邮件' : 'Send Email'}</span>
                    </a>
                    <a
                      href={`tel:+86${CANDIDATE.phone}`}
                      className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-4 py-2 text-xs font-semibold text-[#12151C] whitespace-nowrap transition-all duration-200 active:scale-95 hover:border-[#1449B8] hover:text-[#1449B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#1449B8]" aria-hidden="true" />
                      <span>{lang === 'zh' ? '拨打电话' : 'Call Directly'}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Interview Walkthrough Readiness */}
              <div className="mt-7 rounded-[22px] border border-[#E6EDF6] bg-white p-5 gallery-shadow">
                <p className="text-xs font-bold text-[#12151C]">
                  {lang === 'zh' ? '面试现场可直接展开演示' : 'Ready for Live Interview Walkthrough'}
                </p>
                <ul className="mt-3 space-y-2 text-xs leading-[1.7] text-[#525D70]">
                  <li className="flex gap-2.5">
                    <span className="font-mono font-semibold text-[#D4830A] tabular-nums">01.</span>
                    <span>
                      {lang === 'zh'
                        ? '现场点开 5 个 Vibe Coding 交互原型与 3 组真实 AI 失败样本剖析'
                        : 'Live walkthrough of all 5 Vibe Coding prototypes & 3 AI failure audits'}
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-mono font-semibold text-[#D4830A] tabular-nums">02.</span>
                    <span>
                      {lang === 'zh'
                        ? '针对贵司大模型产品展开 30 天周更内容与二创增长方案交流'
                        : 'Walkthrough of a 30-day weekly LLM content & remix growth sprint'}
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-mono font-semibold text-[#D4830A] tabular-nums">03.</span>
                    <span>
                      {lang === 'zh'
                        ? '11 款 S 级首发原稿、A810 影像联合营销 6,000 万+ PV 拆解与 17 支音视频成片复盘'
                        : 'Original GTM decks, A810 60M+ imaging campaign teardowns & 17 commercial films'}
                    </span>
                  </li>
                </ul>
                <div
                  aria-live="polite"
                  className="mt-3.5 border-t border-[#E6EDF6] pt-3 text-[11px] text-[#7D889B]"
                >
                  {copiedField
                    ? lang === 'zh'
                      ? '联系方式已复制到剪贴板，欢迎直接沟通。'
                      : 'Contact detail copied to clipboard.'
                    : lang === 'zh'
                      ? '支持上海 / 北京全职 · 英文可作工作语言，欢迎随时约聊。'
                      : 'Open to Shanghai / Beijing · Working English fluency; onsite or remote.'}
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Validated Quick Interview Brief Form */}
            <div className="rounded-[26px] border border-[#E6EDF6] bg-white p-6 gallery-shadow sm:p-8 lg:col-span-7 lg:p-10">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1449B8]">
                {lang === 'zh' ? 'INTERVIEW BRIEF' : 'INTERVIEW BRIEF'}
              </p>
              <h3 className="mt-1.5 text-xl font-extrabold tracking-[-0.02em] text-[#12151C]">
                {lang === 'zh' ? '快速发起面试邀请 / 留信' : 'Quick Interview Note'}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#7D889B]">
                {lang === 'zh'
                  ? '填写岗位或沟通时间，将自动生成结构化邮件草稿。'
                  : 'Enter your team and preferred slot to generate a structured email draft.'}
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#12151C]"
                    >
                      {lang === 'zh' ? '您的称呼 *' : 'Your Name *'}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={lang === 'zh' ? '例如：陈女士 / 招聘负责人' : 'e.g. Alex Chen'}
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 w-full rounded-[14px] border border-[#DCE6F5] bg-[#F7FAFF]/60 px-3.5 py-2.5 text-sm text-[#12151C] placeholder:text-[#7D889B] transition-colors focus:border-[#1449B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1449B8]/15"
                    />
                    {errorMessage('name') && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errorMessage('name')}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-[#12151C]"
                    >
                      {lang === 'zh' ? '公司 / 团队（选填）' : 'Company / Team (Optional)'}
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, company: e.target.value }))
                      }
                      placeholder={
                        lang === 'zh'
                          ? '例如：AI 大模型公司 · 市场与产品营销团队'
                          : 'e.g. AI Lab · LLM Product Marketing Team'
                      }
                      className="mt-1.5 w-full rounded-[14px] border border-[#DCE6F5] bg-[#F7FAFF]/60 px-3.5 py-2.5 text-sm text-[#12151C] placeholder:text-[#7D889B] transition-colors focus:border-[#1449B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1449B8]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#12151C]"
                  >
                    {lang === 'zh' ? '工作邮箱 *' : 'Work Email *'}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-[14px] border border-[#DCE6F5] bg-[#F7FAFF]/60 px-3.5 py-2.5 text-sm text-[#12151C] placeholder:text-[#7D889B] transition-colors focus:border-[#1449B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1449B8]/15"
                  />
                  {errorMessage('email') && (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {errorMessage('email')}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#12151C]"
                  >
                    {lang === 'zh' ? '沟通内容 / 期望面试时间 *' : 'Message / Preferred Time *'}
                  </label>
                  <div
                    role="group"
                    aria-label={lang === 'zh' ? '快捷填入沟通主题' : 'Quick-fill topics'}
                    className="mt-2 flex flex-wrap gap-1.5"
                  >
                    {(
                      [
                        {
                          label: lang === 'zh' ? '预约大模型产品营销面试' : 'Book LLM Marketing Interview',
                          text:
                            lang === 'zh'
                              ? '你好 Aurora，看到你的大模型产品营销作品集（内容增长结构、卖点翻译验证与 30 天周更方案），希望预约一场面试，重点聊聊你的内容打法与 AI 实作经验。'
                              : 'Hi Aurora, we reviewed your LLM Product Marketing portfolio and would love to schedule an interview to discuss your content strategy and AI prototypes.',
                        },
                        {
                          label: lang === 'zh' ? '沟通 AI 原型与失败样本' : 'Discuss Prototypes & Audits',
                          text:
                            lang === 'zh'
                              ? '你好 Aurora，对你的承诺边界校验器、一稿三版平台转译和 AI 失败样本剖析很感兴趣，方便约时间做一次现场演示吗？'
                              : 'Hi Aurora, we loved your promise-boundary simulator and AI failure-case audits—would you be open to a quick live walkthrough?',
                        },
                        {
                          label: lang === 'zh' ? '查阅完整案例与成片' : 'Request Full Decks & Reels',
                          text:
                            lang === 'zh'
                              ? '你好 Aurora，想进一步查阅 A810 影像联合营销 6,000 万+ PV 复盘、详情页转化原稿及音视频成片作品，方便安排一次沟通吗？'
                              : 'Hi Aurora, could we review the original A810 60M+ imaging campaign deck, PDP conversion data, and commercial film reels?',
                        },
                      ] as const
                    ).map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({ ...prev, message: preset.text }));
                          if (errors.message)
                            setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        className="shrink-0 rounded-full border border-[#DCE6F5] bg-[#F7FAFF] px-3 py-1 text-[11px] font-medium text-[#525D70] whitespace-nowrap transition-all duration-200 active:scale-95 hover:border-[#1449B8] hover:bg-white hover:text-[#1449B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={
                      lang === 'zh'
                        ? '欢迎告知岗位方向或方便沟通的时间段...'
                        : 'Share role details or a convenient time for a quick intro...'
                    }
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full rounded-[14px] border border-[#DCE6F5] bg-[#F7FAFF]/60 px-3.5 py-2.5 text-sm text-[#12151C] placeholder:text-[#7D889B] transition-colors focus:border-[#1449B8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1449B8]/15"
                  />
                  {errorMessage('message') && (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {errorMessage('message')}
                    </p>
                  )}
                </div>

                {/* Primary Signature Tactile Capsule + Radial Orb CTA */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="tactile-capsule group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-semibold text-[#12151C] whitespace-nowrap shrink-0 transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] focus-visible:ring-offset-2"
                  >
                    <span>
                      {lang === 'zh' ? '生成面试邮件草稿' : 'Prepare Interview Email'}
                    </span>
                    <span
                      className="tactile-orb flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform duration-200 group-hover:scale-105"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>

                  {submittedHref && (
                    <div
                      role="status"
                      className="flex flex-wrap items-center gap-3 text-xs text-emerald-700"
                    >
                      <span>{lang === 'zh' ? '草稿已就绪：' : 'Draft ready:'}</span>
                      <a
                        href={submittedHref}
                        className="font-semibold text-[#1449B8] underline underline-offset-4 hover:text-[#0E3791]"
                      >
                        {lang === 'zh' ? '点击打开邮件客户端发送' : 'Open in Mail Client'}
                      </a>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Pure White Editorial Footer */}
      <footer className="border-t border-[#E6EDF6] bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 text-xs text-[#7D889B] sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-bold text-[#12151C]">{CANDIDATE.wordmark}</span>
            <span aria-hidden="true">·</span>
            <span>{t(CANDIDATE.targetRole, lang)}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">© 2026</span>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onLangChange(lang === 'zh' ? 'en' : 'zh')}
              className="font-semibold text-[#525D70] transition-colors hover:text-[#1449B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
            >
              {lang === 'zh' ? 'Switch to English' : '切换至中文'}
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-semibold text-[#525D70] transition-colors hover:text-[#1449B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
            >
              <span>{lang === 'zh' ? '返回顶部' : 'Back to top'}</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#1449B8]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
