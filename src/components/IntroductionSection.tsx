import { PROFILE } from '../data/portfolio';

export function IntroductionSection() {
  return (
    <section id="about" className="border-b border-slate-200 bg-[#F7F8FA] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#2563EB]">01. Introduction</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Practical engineering grounded in curiosity.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <p className="font-[family-name:var(--font-serif-editorial)] text-xl leading-relaxed text-slate-800 sm:text-2xl">
              {PROFILE.summary}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Core Focus Areas</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {PROFILE.interestsIntro}
                </p>
                <p className="mt-3 text-xs font-medium text-slate-500">
                  {PROFILE.focusAreas.join(' · ')}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900">Research &amp; Technical Interests</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {PROFILE.researchInterest}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
