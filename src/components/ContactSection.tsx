import { useState, type FormEvent } from 'react';
import { ArrowUp, Check, Copy, Mail, Phone } from 'lucide-react';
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
      return lang === 'zh' ? '请简述沟通主题（至少 8 个字符）' : 'Please include at least 8 characters';
    }
    return null;
  };

  return (
    <>
      <section id="contact" className="scroll-mt-20 bg-[#FAFAFA] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Zero-Friction Direct Contact */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                  {t(UI_COPY.sections.contactHeading, lang)}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-600">
                  {t(UI_COPY.sections.contactSub, lang)}
                </p>

                <div className="mt-8 space-y-3">
                  {/* WeChat / Phone Quick Copy */}
                  <div className="flex items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white px-5 py-4">
                    <div>
                      <p className="text-xs text-zinc-500">
                        {lang === 'zh' ? '微信 / 电话（同号）' : 'WeChat / Phone'}
                      </p>
                      <p className="mt-0.5 font-mono text-base font-semibold text-zinc-950 tabular-nums">
                        {CANDIDATE.wechat}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(CANDIDATE.wechat, 'wechat')}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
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

                  {/* Email Quick Copy + Direct Mailto */}
                  <div className="flex items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white px-5 py-4">
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500">
                        {lang === 'zh' ? '常用邮箱' : 'Email'}
                      </p>
                      <a
                        href={`mailto:${CANDIDATE.email}`}
                        className="mt-0.5 block truncate font-mono text-sm font-medium text-zinc-950 hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                      >
                        {CANDIDATE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(CANDIDATE.email, 'email')}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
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

                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={`mailto:${CANDIDATE.email}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{lang === 'zh' ? '直接发送邮件' : 'Send Email'}</span>
                    </a>
                    <a
                      href={`tel:+86${CANDIDATE.phone}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                    >
                      <Phone className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                      <span>{lang === 'zh' ? '拨打电话' : 'Call Directly'}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Interview Walkthrough Readiness */}
              <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-4">
                <p className="text-xs font-semibold text-zinc-950">
                  {lang === 'zh' ? '面试现场可直接展开演示' : 'Ready for Live Interview Walkthrough'}
                </p>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-zinc-600">
                  <li className="flex gap-2">
                    <span className="font-mono text-[#1D4ED8] tabular-nums">01.</span>
                    <span>
                      {lang === 'zh'
                        ? '现场交互演示 5 个 Vibe Coding 原型与制作工作流'
                        : 'Live walkthrough of all 5 Vibe Coding prototypes & workflow'}
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-mono text-[#1D4ED8] tabular-nums">02.</span>
                    <span>
                      {lang === 'zh'
                        ? '11 款 S 级硬件原始上市策划案、排期表与复盘原稿'
                        : 'Original GTM decks, launch schedules & post-mortems'}
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-mono text-[#1D4ED8] tabular-nums">03.</span>
                    <span>
                      {lang === 'zh'
                        ? '针对阶跃星辰 Personal Agent 首发定位与转化提案交流'
                        : 'Dedicated positioning & launch ideas for StepFun Personal Agent'}
                    </span>
                  </li>
                </ul>
                <div aria-live="polite" className="mt-3 border-t border-zinc-100 pt-2.5 text-[11px] text-zinc-500">
                  {copiedField
                    ? lang === 'zh'
                      ? '联系方式已复制到剪贴板，欢迎直接沟通。'
                      : 'Contact detail copied to clipboard.'
                    : lang === 'zh'
                      ? '常驻上海 · 支持线下 / 线上高效沟通，英语可作工作语言。'
                      : 'Shanghai based · Available for onsite or remote interviews (CN/EN).'}
                </div>
              </div>
            </div>

            {/* Right: Validated Quick Interview Brief Form */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 lg:col-span-7">
              <h3 className="text-base font-semibold text-zinc-950">
                {lang === 'zh' ? '快速发起面试邀请 / 留信' : 'Quick Interview Note'}
              </h3>
              <p className="mt-1 text-xs text-zinc-500">
                {lang === 'zh'
                  ? '填写岗位或沟通时间，将自动生成结构化邮件草稿。'
                  : 'Enter your team and preferred slot to generate a structured email draft.'}
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-700"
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
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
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
                      className="block text-xs font-medium text-zinc-700"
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
                      placeholder={lang === 'zh' ? '例如：阶跃星辰 · Personal Agent' : 'e.g. StepFun · Personal Agent'}
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-700"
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
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                  />
                  {errorMessage('email') && (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {errorMessage('email')}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      {lang === 'zh' ? '沟通内容 / 期望面试时间 *' : 'Message / Preferred Time *'}
                    </label>
                    <div
                      role="group"
                      aria-label={lang === 'zh' ? '快捷填入沟通主题' : 'Quick-fill topics'}
                      className="flex flex-wrap gap-1.5"
                    >
                      {(
                        [
                          {
                            label: lang === 'zh' ? '预约阶跃产品营销面试' : 'Book StepFun Interview',
                            text:
                              lang === 'zh'
                                ? '你好 Aurora，我们是阶跃星辰团队，看到你的产品营销作品集，希望预约一场面试，重点聊聊你的新品定位边界思考与 Vibe Coding 原型实作。'
                                : 'Hi Aurora, we are reaching out from StepFun regarding the Personal Agent Product Marketing role and would love to schedule an interview.',
                          },
                          {
                            label: lang === 'zh' ? '沟通交互原型与打法' : 'Discuss Prototypes & GTM',
                            text:
                              lang === 'zh'
                                ? '你好 Aurora，对你的 Personal Agent 承诺边界校验器与四维定价沙盘很感兴趣，方便约时间沟通你的产品营销方法与落地思路吗？'
                                : 'Hi Aurora, we reviewed your Personal Agent promise auditor and GTM sandboxes—would you be open to a quick walkthrough?',
                          },
                          {
                            label: lang === 'zh' ? '查阅完整上市原稿' : 'Request Full Decks',
                            text:
                              lang === 'zh'
                                ? '你好 Aurora，想进一步查阅 A810、门铃 4 Pro 或米家宠物系列的完整策划复盘原稿，方便安排一次沟通吗？'
                                : 'Hi Aurora, could we review the full original launch decks for A810, Doorbell 4 Pro, or the Mijia Pet series?',
                          },
                        ] as const
                      ).map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => {
                            setForm((prev) => ({ ...prev, message: preset.text }));
                            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                          }}
                          className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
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
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                  />
                  {errorMessage('message') && (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {errorMessage('message')}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center justify-center rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                  >
                    {lang === 'zh' ? '生成面试邮件草稿' : 'Prepare Interview Email'}
                  </button>

                  {submittedHref && (
                    <div
                      role="status"
                      className="flex flex-wrap items-center gap-3 text-xs text-emerald-700"
                    >
                      <span>
                        {lang === 'zh' ? '草稿已就绪：' : 'Draft ready:'}
                      </span>
                      <a
                        href={submittedHref}
                        className="font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-zinc-950"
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

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-zinc-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-zinc-900">{CANDIDATE.wordmark}</span>
            <span aria-hidden="true">·</span>
            <span>{t(CANDIDATE.targetRole, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>© 2026</span>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onLangChange(lang === 'zh' ? 'en' : 'zh')}
              className="font-medium text-zinc-700 transition-colors hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              {lang === 'zh' ? 'Switch to English' : '切换至中文'}
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-medium text-zinc-700 transition-colors hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <span>{lang === 'zh' ? '返回顶部' : 'Back to top'}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
