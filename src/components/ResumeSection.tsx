import { useEffect, useState } from 'react';
import { Download, ExternalLink, Maximize2, X } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, PROFILE, PROJECTS, SKILL_DOMAINS } from '../data/portfolio';

type ResumeViewMode = 'pdf' | 'summary';

export function ResumeSection() {
  const [viewMode, setViewMode] = useState<ResumeViewMode>('pdf');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  return (
    <section id="resume" className="border-b border-slate-200 bg-[#F7F8FA] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#2563EB]">05. Resume</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Curriculum Vitae
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              Preview the original PDF document directly or switch to the structured reader view.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Resume view format"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-200/75 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'pdf'}
                onClick={() => setViewMode('pdf')}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                  viewMode === 'pdf'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                PDF Preview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'summary'}
                onClick={() => setViewMode('summary')}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                  viewMode === 'summary'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Structured View
              </button>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Expand</span>
            </button>

            <a
              href={PROFILE.resumePath}
              download="Chinmay_Musale_Resume.pdf"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {viewMode === 'pdf' ? (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3">
                <span className="font-[family-name:var(--font-mono)] text-xs text-slate-600">
                  Chinmay_Musale_Resume.pdf · 1 Page
                </span>
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  <span>Open raw PDF</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="h-[680px] w-full bg-slate-100">
                <iframe
                  src={`${PROFILE.resumePath}#view=FitH`}
                  title="Chinmay Musale Resume PDF"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          ) : (
            <div className="p-6 sm:p-10">
              <div className="border-b border-slate-200 pb-6">
                <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  {PROFILE.tagline} · {PROFILE.focusAreas.join(' · ')}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
                </p>
              </div>

              <div className="mt-6 space-y-8">
                <div>
                  <h4 className="text-xs font-semibold text-[#2563EB]">Professional Summary</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{PROFILE.summary}</p>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h4 className="text-xs font-semibold text-[#2563EB]">Education</h4>
                  <p className="mt-2 text-sm font-semibold text-slate-900">
                    {EDUCATION.institution} — {EDUCATION.degree}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {EDUCATION.period} · {EDUCATION.status}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h4 className="text-xs font-semibold text-[#2563EB]">Technical Skills</h4>
                  <div className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {SKILL_DOMAINS.map((domain) => (
                      <p key={domain.id}>
                        <span className="font-semibold text-slate-900">{domain.title}: </span>
                        <span>{domain.items.join(', ')}</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h4 className="text-xs font-semibold text-[#2563EB]">Selected Projects</h4>
                  <div className="mt-3 space-y-4">
                    {PROJECTS.map((project) => (
                      <div key={project.id}>
                        <p className="text-sm font-semibold text-slate-900">
                          {project.title}{' '}
                          <span className="font-normal text-slate-500">· {project.context}</span>
                        </p>
                        <p className="mt-1 text-sm text-slate-600">{project.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h4 className="text-xs font-semibold text-[#2563EB]">
                    Certifications &amp; Professional Development
                  </h4>
                  <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                    {CERTIFICATIONS.map((cert) => (
                      <li key={cert.id}>
                        {cert.title} — <span className="text-slate-500">{cert.issuer} ({cert.dateOrStatus})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Resume Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded resume PDF viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3">
              <p className="text-sm font-semibold text-slate-900">
                {PROFILE.name} — Resume (PDF)
              </p>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumePath}
                  download="Chinmay_Musale_Resume.pdf"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#2563EB]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close resume viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <iframe
              src={`${PROFILE.resumePath}#view=FitH`}
              title="Expanded Chinmay Musale Resume PDF"
              className="h-full w-full flex-1 border-0 bg-slate-100"
            />
          </div>
        </div>
      )}
    </section>
  );
}
