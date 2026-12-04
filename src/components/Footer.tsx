import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#F7F8FA] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} {PROFILE.name}. {PROFILE.location}.
        </p>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
          <a href="#top" className="hover:text-slate-900">
            Back to top
          </a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
            LinkedIn
          </a>
          <a href={PROFILE.emailHref} className="hover:text-slate-900">
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
