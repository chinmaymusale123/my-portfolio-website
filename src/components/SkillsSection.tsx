import { useState } from 'react';
import { SKILL_DOMAINS } from '../data/portfolio';

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleDomains =
    selectedId === 'all'
      ? SKILL_DOMAINS
      : SKILL_DOMAINS.filter((domain) => domain.id === selectedId);

  return (
    <section id="skills" className="border-b border-slate-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#2563EB]">02. Technical Skills</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Software, data pipelines, and embedded hardware.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skill domains"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === 'all'}
              onClick={() => setSelectedId('all')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                selectedId === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Domains
            </button>
            {SKILL_DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={selectedId === domain.id}
                onClick={() => setSelectedId(domain.id)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                  selectedId === domain.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {domain.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 divide-y divide-slate-200 border-t border-b border-slate-200">
          {visibleDomains.map((domain) => (
            <div
              key={domain.id}
              className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="md:col-span-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-slate-400 tabular-nums">
                    {domain.index}
                  </span>
                  <h3 className="text-base font-semibold text-slate-900">{domain.title}</h3>
                </div>
                <p className="mt-1 pl-7 text-xs text-slate-500">{domain.focus}</p>
              </div>

              <div className="md:col-span-8">
                <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-2 text-sm text-slate-700">
                  {domain.items.map((item, idx) => (
                    <li key={item} className="inline-flex items-baseline gap-3">
                      <span className="font-medium text-slate-800">{item}</span>
                      {idx < domain.items.length - 1 && (
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
