import { useState } from 'react';
import { CERTIFICATIONS, EDUCATION, type CertificationItem } from '../data/portfolio';

type CertDomain = 'All' | CertificationItem['domain'];

const DOMAIN_FILTERS: CertDomain[] = ['All', 'Cybersecurity', 'Data & AI', 'Robotics'];

export function EducationSection() {
  const [domain, setDomain] = useState<CertDomain>('All');

  const filteredCerts =
    domain === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.domain === domain);

  return (
    <section id="education" className="border-b border-slate-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Academic Degree */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#2563EB]">04. Education &amp; Credentials</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Academic foundation and specialized training.
            </h2>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F7F8FA] p-6">
              <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#2563EB] tabular-nums">
                {EDUCATION.period}
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900">{EDUCATION.institution}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{EDUCATION.degree}</p>
              <p className="mt-4 border-t border-slate-200 pt-4 text-xs font-medium text-slate-500">
                {EDUCATION.status}
              </p>
            </div>
          </div>

          {/* Right Column: Certifications & Professional Development */}
          <div className="lg:col-span-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <h3 className="text-base font-semibold text-slate-900">
                Certifications &amp; Professional Development
              </h3>

              <div
                role="tablist"
                aria-label="Filter certifications"
                className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
              >
                {DOMAIN_FILTERS.map((item) => {
                  const active = domain === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setDomain(item)}
                      className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
              {filteredCerts.map((cert) => (
                <div key={cert.id} className="py-4">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                    <h4 className="text-sm font-semibold text-slate-900">{cert.title}</h4>
                    <span className="font-[family-name:var(--font-mono)] text-xs text-slate-500 whitespace-nowrap shrink-0 tabular-nums">
                      {cert.dateOrStatus}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    <span>{cert.issuer}</span>
                    <span aria-hidden="true" className="mx-2 text-slate-300">
                      ·
                    </span>
                    <span>{cert.domain}</span>
                  </p>
                  {cert.details && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{cert.details}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
