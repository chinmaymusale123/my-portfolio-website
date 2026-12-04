import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HIGHLIGHTS_STRIP, PROFILE } from '../data/portfolio';

type SchematicMode = 'space' | 'geospatial' | 'embedded';

const SCHEMATIC_MODES: {
  id: SchematicMode;
  label: string;
  caption: string;
  spec: string;
}[] = [
  {
    id: 'space',
    label: 'Space Weather',
    caption: 'L1 solar-wind propagation delay to GEO electron flux warning horizons (30–45m, 6h, 12h).',
    spec: 'GOES · Wind/OMNI · Kp/Dst',
  },
  {
    id: 'geospatial',
    label: 'Earth Observation',
    caption: 'Natural-language queries over Google Earth Engine imagery for NDVI, crop, and flood mapping.',
    spec: 'Google Earth Engine · Python',
  },
  {
    id: 'embedded',
    label: 'CanSat Telemetry',
    caption: 'Raspberry Pi Pico W atmospheric payload streaming BMP280, MPU6050, and GPS over LoRa.',
    spec: 'Pico W · LoRa · SD Logging',
  },
];

export function Hero() {
  const [mode, setMode] = useState<SchematicMode>('space');
  const activeMode = SCHEMATIC_MODES.find((m) => m.id === mode) ?? SCHEMATIC_MODES[0];

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-12 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-slate-600">
                <span>{PROFILE.tagline}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                <span>REVA University</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                <span>{PROFILE.location}</span>
              </p>

              <h1 className="mt-5 max-w-2xl text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-slate-900">
                Engineering across space telemetry and applied AI.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>Explore Selected Works</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:text-[#2563EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors duration-150 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors duration-150 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Equal-Height Interactive Focus Schematic */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F7F8FA] p-5">
              {/* Interactive Domain Switcher */}
              <div className="flex items-center justify-between gap-2">
                <div
                  role="tablist"
                  aria-label="Engineering focus area preview"
                  className="inline-flex w-full items-center gap-1 rounded-lg bg-slate-200/75 p-1"
                >
                  {SCHEMATIC_MODES.map((item) => {
                    const active = item.id === mode;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setMode(item.id)}
                        className={`flex-1 rounded-md px-2.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                          active
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Domain Vector Diagram */}
              <div className="my-4 flex-1 overflow-hidden rounded-xl border border-slate-200 bg-[#0F172A]">
                {mode === 'space' && (
                  <svg viewBox="0 0 420 230" className="h-full min-h-[200px] w-full" fill="none" aria-hidden="true">
                    <defs>
                      <pattern id="hero-space-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                        <path d="M 24 0 L 0 0 0 24" stroke="#1E293B" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="420" height="230" fill="url(#hero-space-grid)" />
                    {/* Sun / L1 point */}
                    <circle cx="56" cy="115" r="24" fill="#F59E0B" fillOpacity="0.18" stroke="#F59E0B" strokeWidth="1.4" />
                    <circle cx="56" cy="115" r="9" fill="#FBBF24" />
                    <text x="44" y="156" fill="#FCD34D" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      L1 WIND
                    </text>

                    {/* Solar wind stream lines */}
                    <path d="M88 100 C150 92, 200 104, 260 98" stroke="#60A5FA" strokeWidth="1.4" strokeDasharray="4 4" />
                    <path d="M88 115 C150 118, 200 112, 260 115" stroke="#2563EB" strokeWidth="1.8" />
                    <path d="M88 130 C150 138, 200 126, 260 132" stroke="#60A5FA" strokeWidth="1.4" strokeDasharray="4 4" />

                    {/* Magnetosphere bow shock */}
                    <path d="M278 52 C240 85, 240 145, 278 178" stroke="#93C5FD" strokeWidth="1.5" />
                    {/* Earth + GEO ring */}
                    <circle cx="332" cy="115" r="56" stroke="#334155" strokeWidth="1.2" strokeDasharray="4 3" />
                    <circle cx="332" cy="115" r="22" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="1.4" />
                    <circle cx="276" cy="115" r="4.5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
                    <text x="298" y="188" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      GEO ORBIT · GOES
                    </text>
                    <text x="18" y="24" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      PROPAGATION DELAY MODEL · 2013–2024
                    </text>
                  </svg>
                )}

                {mode === 'geospatial' && (
                  <svg viewBox="0 0 420 230" className="h-full min-h-[200px] w-full" fill="none" aria-hidden="true">
                    <defs>
                      <pattern id="hero-geo-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                        <path d="M 24 0 L 0 0 0 24" stroke="#1E293B" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="420" height="230" fill="url(#hero-geo-grid)" />
                    <polygon points="102,42 246,42 328,186 154,186" fill="#2563EB" fillOpacity="0.22" stroke="#60A5FA" strokeWidth="1.2" />
                    <path d="M68 152 C142 114, 212 162, 356 96" stroke="#34D399" strokeOpacity="0.7" strokeWidth="1.6" />
                    <rect x="164" y="84" width="92" height="62" stroke="#F8FAFC" strokeWidth="1.2" strokeDasharray="3 3" />
                    <circle cx="210" cy="115" r="4" fill="#34D399" />
                    <text x="18" y="24" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      REMOTE SENSING · NDVI &amp; WATER MAPPING
                    </text>
                    <text x="18" y="212" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      PLAIN-LANGUAGE QUERY TO HEATMAP &amp; PDF
                    </text>
                  </svg>
                )}

                {mode === 'embedded' && (
                  <svg viewBox="0 0 420 230" className="h-full min-h-[200px] w-full" fill="none" aria-hidden="true">
                    <defs>
                      <pattern id="hero-can-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                        <path d="M 24 0 L 0 0 0 24" stroke="#1E293B" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="420" height="230" fill="url(#hero-can-grid)" />
                    <path d="M44 176 Q 158 34 294 148 T 386 172" stroke="#60A5FA" strokeWidth="1.8" strokeDasharray="5 4" />
                    <rect x="136" y="76" width="52" height="72" rx="6" fill="#1E293B" stroke="#93C5FD" strokeWidth="1.5" />
                    <rect x="146" y="96" width="32" height="22" rx="2" fill="#2563EB" fillOpacity="0.35" stroke="#60A5FA" strokeWidth="1" />
                    <line x1="162" y1="58" x2="162" y2="76" stroke="#93C5FD" strokeWidth="1.5" />
                    <path d="M200 94 Q 214 106 200 118" stroke="#60A5FA" strokeWidth="1.5" />
                    <path d="M209 86 Q 228 106 209 126" stroke="#60A5FA" strokeOpacity="0.6" strokeWidth="1.5" />
                    <rect x="278" y="132" width="96" height="46" rx="5" fill="#1E293B" stroke="#475569" strokeWidth="1.2" />
                    <text x="290" y="152" fill="#F8FAFC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      LIVE FLIGHT UI
                    </text>
                    <text x="290" y="167" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                      1ST BRANCH · 2ND
                    </text>
                    <text x="18" y="24" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      CANSAT ATMOSPHERIC PAYLOAD
                    </text>
                  </svg>
                )}
              </div>

              {/* Concise Caption Footer */}
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#2563EB]">
                  {activeMode.spec}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {activeMode.caption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip below Hero Split */}
        <div className="mt-12 grid grid-cols-2 border-t border-slate-200 pt-8 gap-6 sm:grid-cols-4">
          {HIGHLIGHTS_STRIP.map((item) => (
            <div key={item.label}>
              <p className="font-[family-name:var(--font-mono)] text-2xl font-medium tracking-tight text-slate-900 tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{item.label}</p>
              <p className="mt-0.5 text-xs text-slate-500">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
