import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export type ActiveTab = 'work' | 'info';

interface NavbarProps {
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
  onOpenResume: () => void;
}

export function Navbar({ activeTab, onChangeTab, onOpenResume }: NavbarProps) {
  const { profile } = portfolioData;

  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-4 pb-3 sm:px-8 sm:pt-6">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-center gap-4 md:grid-cols-3">
        {/* Left: Name & Role */}
        <div className="justify-self-start">
          <button
            type="button"
            onClick={() => {
              onChangeTab('work');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-left transition-opacity hover:opacity-80 focus:outline-none"
          >
            <span className="block text-[15px] font-medium tracking-tight text-[#f2f2f2]">
              {profile.shortName}
            </span>
            <span className="block text-xs text-[#7c7c82]">{profile.roleLabel}</span>
          </button>
        </div>

        {/* Center: Floating Glass Pill Switcher (Work | Info) */}
        <nav
          aria-label="View switcher"
          className="col-span-2 order-3 justify-self-center md:col-span-1 md:order-2"
        >
          <div className="relative inline-flex items-center rounded-full border border-white/12 bg-[#1c1c1e]/85 p-1 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
            {(['work', 'info'] as ActiveTab[]).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    onChangeTab(tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-5 py-1.5 text-[13px] font-medium capitalize transition-all duration-200 focus:outline-none ${
                    isActive
                      ? 'bg-white/[0.11] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                      : 'text-[#8e8e93] hover:text-white'
                  }`}
                >
                  {/* Signature subtle top white glow pill indicator */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-[5px] left-1/2 h-[3px] w-6 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_3px_rgba(255,255,255,0.65)]"
                    />
                  )}
                  {tab === 'work' ? 'Work' : 'Info'}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Right: LinkedIn & Resume */}
        <div className="order-2 flex items-center gap-5 justify-self-end text-[13px] font-medium text-[#d4d4d8] md:order-3">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-white"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#8e8e93]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1 transition-colors hover:text-white focus:outline-none"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#8e8e93]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
