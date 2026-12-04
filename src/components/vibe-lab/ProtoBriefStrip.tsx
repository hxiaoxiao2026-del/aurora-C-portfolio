import type { BiText, Lang } from '../../types/portfolio';
import { t } from '../../utils/pmmCalculators';

interface BriefColumn {
  label: BiText;
  title: BiText;
  body: BiText;
}

interface ProtoBriefStripProps {
  lang: Lang;
  columns: [BriefColumn, BriefColumn, BriefColumn];
}

export function ProtoBriefStrip({ lang, columns }: ProtoBriefStripProps) {
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 lg:grid-cols-3">
      {columns.map((col, idx) => (
        <div key={col.label.en} className="bg-[#141418] p-4 sm:p-5">
          <p
            className={`font-mono text-[11px] font-medium tracking-wide ${
              idx === 1 ? 'text-amber-400' : idx === 2 ? 'text-blue-400' : 'text-zinc-400'
            }`}
          >
            {t(col.label, lang)}
          </p>
          <p className="mt-1.5 text-sm font-semibold text-white">
            {t(col.title, lang)}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
            {t(col.body, lang)}
          </p>
        </div>
      ))}
    </div>
  );
}

interface AgentTransferBarProps {
  lang: Lang;
  headline: BiText;
  detail: BiText;
}

export function AgentTransferBar({ lang, headline, detail }: AgentTransferBarProps) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-white/10 bg-[#0C0C0F] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="font-mono text-[11px] font-medium tracking-wide text-blue-400">
          {lang === 'zh'
            ? '能力迁移 · Personal Agent 产品营销应用'
            : 'Transferability · Personal Agent Product Marketing'}
        </p>
        <p className="mt-1 text-sm font-semibold text-white">
          {t(headline, lang)}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
          {t(detail, lang)}
        </p>
      </div>
    </div>
  );
}
