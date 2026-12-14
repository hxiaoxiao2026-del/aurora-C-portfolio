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
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-[#E6EDF6] bg-[#E6EDF6] lg:grid-cols-3">
      {columns.map((col, idx) => (
        <div key={col.label.en} className="bg-[#F7FAFF] p-4.5 sm:p-5">
          <p
            className={`font-mono text-[11px] font-bold tracking-[0.04em] ${
              idx === 1 ? 'text-[#D4830A]' : idx === 2 ? 'text-[#1449B8]' : 'text-[#7D889B]'
            }`}
          >
            {t(col.label, lang)}
          </p>
          <p className="mt-1.5 text-sm font-bold text-[#12151C]">
            {t(col.title, lang)}
          </p>
          <p className="mt-1.5 text-xs leading-[1.7] text-[#525D70]">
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
    <div className="flex flex-col gap-2 rounded-[20px] border border-[#DCE6F5] bg-[#EDF3FC] px-5 py-4.5 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="font-mono text-[11px] font-bold tracking-[0.04em] text-[#1449B8]">
          {lang === 'zh'
            ? '能力迁移 · AI PERSONAL AGENT 产品营销应用'
            : 'TRANSFERABILITY · AI PERSONAL AGENT PRODUCT MARKETING'}
        </p>
        <p className="mt-1 text-sm font-bold text-[#12151C]">
          {t(headline, lang)}
        </p>
        <p className="mt-1 text-xs leading-[1.7] text-[#525D70]">
          {t(detail, lang)}
        </p>
      </div>
    </div>
  );
}
