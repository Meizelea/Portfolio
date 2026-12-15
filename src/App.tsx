import { useEffect, useState } from 'react';
import { Navbar, type ActiveTab } from './components/Navbar';
import { WorkView } from './components/WorkView';
import { InfoView } from './components/InfoView';
import { ResumeModal } from './components/ResumeModal';
import { portfolioData } from './data/portfolio';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('work');
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    document.title = `${portfolioData.profile.shortName} — Portfolio`;
  }, []);

  return (
    <div className="relative min-h-screen bg-[#101010] text-[#f2f2f2]">
      {/* Subtle top ambient radial spotlight */}
      <div aria-hidden="true" className="pw-ambient-top pointer-events-none fixed inset-x-0 top-0 h-[540px]" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main className="flex-1">
          {activeTab === 'work' ? (
            <WorkView onGoToInfo={() => setActiveTab('info')} />
          ) : (
            <InfoView />
          )}
        </main>

        <footer className="border-t border-white/8 px-4 py-8 sm:px-8">
          <div className="mx-auto flex max-w-[1040px] flex-col items-center justify-between gap-3 text-xs text-[#7c7c82] sm:flex-row">
            <p>
              © {new Date().getFullYear()} {portfolioData.profile.fullName} · {portfolioData.profile.shortLocation}
            </p>
            <div className="flex items-center gap-5">
              <a
                href={`mailto:${portfolioData.profile.email}`}
                className="transition-colors hover:text-white"
              >
                {portfolioData.profile.email}
              </a>
              <a
                href={portfolioData.profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                GitHub
              </a>
              <a
                href={portfolioData.profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
