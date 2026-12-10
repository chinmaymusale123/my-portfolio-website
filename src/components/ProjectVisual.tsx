import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  type: ProjectItem['visualType'];
  compact?: boolean;
}

export function ProjectVisual({ type, compact = false }: ProjectVisualProps) {
  const heightClass = compact ? 'h-44' : 'h-60';

  if (type === 'geore') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-slate-200 bg-[#0F172A] text-white`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 480 220" className="h-full w-full" fill="none">
          <defs>
            <pattern id="geore-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" stroke="#1E293B" strokeWidth="1" />
            </pattern>
            <linearGradient id="swath" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#0EA5E9" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.32" />
            </linearGradient>
          </defs>
          <rect width="480" height="220" fill="url(#geore-grid)" />
          {/* Topographic contour bands */}
          <path
            d="M40 168 C110 120, 175 182, 245 128 C315 74, 375 126, 445 78"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <path
            d="M25 190 C110 144, 185 202, 260 148 C335 94, 395 148, 460 105"
            stroke="#2563EB"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          {/* Satellite swath corridor */}
          <polygon points="95,22 255,22 390,198 210,198" fill="url(#swath)" stroke="#60A5FA" strokeWidth="1" />
          {/* Scan target frame */}
          <rect x="192" y="76" width="96" height="68" stroke="#F8FAFC" strokeWidth="1.25" strokeDasharray="4 3" />
          <circle cx="240" cy="110" r="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="240" y1="62" x2="240" y2="158" stroke="#94A3B8" strokeOpacity="0.45" strokeDasharray="2 3" />
          <line x1="176" y1="110" x2="304" y2="110" stroke="#94A3B8" strokeOpacity="0.45" strokeDasharray="2 3" />
          {/* Orbital pass arc */}
          <path d="M55 34 Q 240 -6 425 48" stroke="#93C5FD" strokeWidth="1.2" strokeDasharray="5 4" />
          <rect x="232" y="10" width="16" height="8" rx="1.5" fill="#F8FAFC" />
          <line x1="218" y1="14" x2="232" y2="14" stroke="#60A5FA" strokeWidth="2.5" />
          <line x1="248" y1="14" x2="262" y2="14" stroke="#60A5FA" strokeWidth="2.5" />
          {/* Legend annotation */}
          <text x="20" y="28" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
            GEE SWATH · NDVI / FLOOD MASK
          </text>
          <text x="20" y="204" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            LAYER: VEGETATION + WATERLOGGING
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'radiation') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-slate-200 bg-[#0B1120] text-white`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 480 220" className="h-full w-full" fill="none">
          <defs>
            <pattern id="rad-grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" stroke="#1E293B" strokeWidth="0.9" />
            </pattern>
            <linearGradient id="flux-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <rect width="480" height="220" fill="url(#rad-grid)" />
          {/* Threshold reference line */}
          <line x1="36" y1="74" x2="444" y2="74" stroke="#F59E0B" strokeWidth="1" strokeDasharray="5 4" />
          <text x="342" y="66" fill="#FCD34D" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            ALERT THRESHOLD
          </text>
          {/* Multi-horizon solar wind & electron flux trace */}
          <path
            d="M36 164 L78 156 L112 160 L148 138 L182 142 L214 96 L246 58 L274 72 L308 86 L348 118 L392 126 L444 108 L444 188 L36 188 Z"
            fill="url(#flux-fill)"
          />
          <path
            d="M36 164 L78 156 L112 160 L148 138 L182 142 L214 96 L246 58 L274 72 L308 86 L348 118 L392 126 L444 108"
            stroke="#60A5FA"
            strokeWidth="2"
          />
          {/* Horizon markers */}
          <line x1="214" y1="42" x2="214" y2="188" stroke="#475569" strokeDasharray="3 3" />
          <line x1="274" y1="42" x2="274" y2="188" stroke="#475569" strokeDasharray="3 3" />
          <line x1="348" y1="42" x2="348" y2="188" stroke="#475569" strokeDasharray="3 3" />
          <circle cx="246" cy="58" r="4" fill="#F59E0B" />
          <text x="36" y="28" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
            GOES FLUX · WIND/OMNI · KP/DST (2013–2024)
          </text>
          <text x="196" y="204" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            +45m
          </text>
          <text x="263" y="204" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            +6h
          </text>
          <text x="334" y="204" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            +12h
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'cansat') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-slate-900`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 480 220" className="h-full w-full" fill="none">
          <defs>
            <pattern id="can-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" stroke="#E2E8F0" strokeWidth="0.9" />
            </pattern>
          </defs>
          <rect width="480" height="220" fill="url(#can-grid)" />
          {/* Parabolic descent curve */}
          <path
            d="M52 174 Q 165 24 316 154 T 438 176"
            stroke="#2563EB"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          {/* CanSat payload cylinder schematic */}
          <g transform="translate(178, 66)">
            <rect x="0" y="0" width="54" height="82" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.75" />
            <line x1="0" y1="22" x2="54" y2="22" stroke="#CBD5E1" strokeWidth="1.2" />
            <line x1="0" y1="58" x2="54" y2="58" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="10" y="30" width="34" height="20" rx="2" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.2" />
            <line x1="27" y1="-16" x2="27" y2="0" stroke="#0F172A" strokeWidth="1.75" />
            <circle cx="27" cy="-18" r="3" fill="#2563EB" />
            {/* Radio waves */}
            <path d="M62 10 Q 74 20 62 30" stroke="#2563EB" strokeWidth="1.5" />
            <path d="M70 4 Q 86 20 70 36" stroke="#2563EB" strokeOpacity="0.55" strokeWidth="1.5" />
          </g>
          {/* Ground station node */}
          <g transform="translate(350, 128)">
            <rect x="0" y="0" width="94" height="52" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="10" y="21" fill="#0F172A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              LORA RX
            </text>
            <text x="10" y="38" fill="#475569" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              BMP280 · GPS
            </text>
          </g>
          <text x="20" y="26" fill="#475569" fontSize="10" fontFamily="JetBrains Mono, monospace">
            PICO W PAYLOAD · LORA + SD LOGGING
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'sarathi') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-slate-900`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 480 220" className="h-full w-full" fill="none">
          <defs>
            <pattern id="sar-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" stroke="#E2E8F0" strokeWidth="0.9" />
            </pattern>
          </defs>
          <rect width="480" height="220" fill="url(#sar-grid)" />
          {/* Three pipeline stages */}
          <rect x="34" y="76" width="112" height="68" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="48" y="104" fill="#0F172A" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Voice / OCR
          </text>
          <text x="48" y="123" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Multilingual Input
          </text>

          <line x1="146" y1="110" x2="182" y2="110" stroke="#2563EB" strokeWidth="1.6" />
          <polygon points="182,106 190,110 182,114" fill="#2563EB" />

          <rect x="190" y="66" width="118" height="88" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="206" y="98" fill="#1E3A8A" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            RAG + ChromaDB
          </text>
          <text x="206" y="117" fill="#1D4ED8" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Eligibility Match
          </text>
          <text x="206" y="133" fill="#1D4ED8" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Gemini API
          </text>

          <line x1="308" y1="110" x2="342" y2="110" stroke="#2563EB" strokeWidth="1.6" />
          <polygon points="342,106 350,110 342,114" fill="#2563EB" />

          <rect x="350" y="76" width="100" height="68" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="364" y="104" fill="#0F172A" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Readiness
          </text>
          <text x="364" y="123" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Step Guidance
          </text>
          <text x="20" y="26" fill="#475569" fontSize="10" fontFamily="JetBrains Mono, monospace">
            FASTAPI · POSTGRESQL · CHROMADB · OCR
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'duewise') {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-slate-900`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 480 220" className="h-full w-full" fill="none">
          <defs>
            <pattern id="duewise-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" stroke="#E2E8F0" strokeWidth="0.9" />
            </pattern>
          </defs>
          <rect width="480" height="220" fill="url(#duewise-grid)" />
          <rect x="28" y="34" width="424" height="152" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="28" y="34" width="108" height="152" rx="10" fill="#F8FAFC" />
          <line x1="136" y1="34" x2="136" y2="186" stroke="#E2E8F0" />
          <text x="44" y="60" fill="#1E293B" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            DUEWISE
          </text>
          <text x="44" y="90" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono, monospace">
            THIS WEEK
          </text>
          <rect x="44" y="102" width="76" height="7" rx="3.5" fill="#DBEAFE" />
          <rect x="44" y="102" width="51" height="7" rx="3.5" fill="#2563EB" />
          <text x="44" y="128" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono, monospace">
            PROGRESS
          </text>
          <text x="44" y="149" fill="#0F172A" fontSize="15" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            68%
          </text>
          <text x="156" y="57" fill="#0F172A" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            PRIORITY ASSIGNMENTS
          </text>
          <rect x="156" y="70" width="274" height="32" rx="5" fill="#FFF7ED" stroke="#FED7AA" />
          <circle cx="171" cy="86" r="4" fill="#F97316" />
          <text x="183" y="90" fill="#334155" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Research paper · Due tomorrow
          </text>
          <rect x="156" y="109" width="274" height="32" rx="5" fill="#EFF6FF" stroke="#BFDBFE" />
          <circle cx="171" cy="125" r="4" fill="#2563EB" />
          <text x="183" y="129" fill="#334155" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Problem set · 3 days left
          </text>
          <rect x="156" y="150" width="274" height="23" rx="5" fill="#F0FDF4" />
          <text x="168" y="165" fill="#15803D" fontSize="9" fontFamily="JetBrains Mono, monospace">
            AI COACH · NEXT: REVIEW LECTURE NOTES
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-slate-900`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 480 220" className="h-full w-full" fill="none">
        <defs>
          <pattern id="arena-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="#E2E8F0" strokeWidth="0.9" />
          </pattern>
        </defs>
        <rect width="480" height="220" fill="url(#arena-grid)" />
        {/* Arena track path */}
        <path
          d="M52 162 L144 162 L144 82 L292 82 L292 146 L422 146"
          stroke="#CBD5E1"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M52 162 L144 162 L144 82 L292 82 L292 146 L422 146"
          stroke="#2563EB"
          strokeWidth="1.8"
          strokeDasharray="5 4"
        />
        {/* Rover chassis schematic */}
        <g transform="translate(184, 52)">
          <rect x="0" y="10" width="68" height="40" rx="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.75" />
          <rect x="-6" y="4" width="18" height="8" rx="2" fill="#0F172A" />
          <rect x="56" y="4" width="18" height="8" rx="2" fill="#0F172A" />
          <rect x="-6" y="48" width="18" height="8" rx="2" fill="#0F172A" />
          <rect x="56" y="48" width="18" height="8" rx="2" fill="#0F172A" />
          <rect x="18" y="20" width="32" height="20" rx="2" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.2" />
        </g>
        <text x="20" y="26" fill="#475569" fontSize="10" fontFamily="JetBrains Mono, monospace">
          ARDUINO CONTROL · CHASSIS · MOTOR INTEGRATION
        </text>
      </svg>
    </div>
  );
}
