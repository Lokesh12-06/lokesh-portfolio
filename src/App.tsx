import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  VIEWER_PROFILES,
  type ProjectItem,
  type ViewerProfileId,
} from './data/portfolio';
import { OpeningIntro } from './components/OpeningIntro';
import { ProfileSelector } from './components/ProfileSelector';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ContinueExploring } from './components/ContinueExploring';
import { FullStorySection } from './components/FullStorySection';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { SkillUniverse } from './components/SkillUniverse';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { AboutSection } from './components/AboutSection';
import { JourneySection } from './components/JourneySection';
import { ContactFinale } from './components/ContactFinale';

type Stage = 'intro' | 'profiles' | 'main';

const OBSERVED_SECTIONS = [
  'home',
  'full-story',
  'resume',
  'achievements',
  'certifications',
  'skills',
  'projects',
  'about',
  'journey',
  'contact',
];

function getInitialStage(): Stage {
  if (typeof window === 'undefined') return 'intro';
  try {
    const savedProfile = sessionStorage.getItem('lokesh_profile');
    const seenIntro = sessionStorage.getItem('lokesh_intro_seen');
    if (savedProfile && seenIntro) return 'main';
    if (seenIntro) return 'profiles';
  } catch {
    // Ignore storage access errors
  }
  return 'intro';
}

function getInitialProfile(): ViewerProfileId {
  if (typeof window === 'undefined') return 'lokesh';
  try {
    const saved = sessionStorage.getItem('lokesh_profile');
    if (saved === 'lokesh' || saved === 'recruiter' || saved === 'developer') {
      return saved;
    }
  } catch {
    // Ignore
  }
  return 'lokesh';
}

export default function App() {
  const [stage, setStage] = useState<Stage>(getInitialStage);
  const [activeProfile, setActiveProfile] = useState<ViewerProfileId>(getInitialProfile);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleIntroComplete = useCallback(() => {
    setStage('profiles');
  }, []);

  const handleSelectProfile = useCallback((profileId: ViewerProfileId) => {
    setActiveProfile(profileId);
    try {
      sessionStorage.setItem('lokesh_profile', profileId);
      sessionStorage.setItem('lokesh_intro_seen', '1');
    } catch {
      // Ignore
    }
    setStage('main');

    const target = VIEWER_PROFILES.find((p) => p.id === profileId)?.focusSection ?? '#home';
    // Scroll cleanly after main mounts
    setTimeout(() => {
      if (target === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 180);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setStage('intro');
  }, []);

  const handleSwitchProfile = useCallback(() => {
    setStage('profiles');
  }, []);

  // Scroll spy for persistent active navigation highlight
  useEffect(() => {
    if (stage !== 'main') return;

    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === 'about' ? 'home' : id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [stage]);

  return (
    <div className="min-h-screen bg-[#07070b] text-[#f4f3f6] relative overflow-x-hidden">
      {/* Subtle cinematic film grain */}
      <div className="film-grain" aria-hidden="true" />

      <AnimatePresence mode="wait">
        {stage === 'intro' && <OpeningIntro key="intro" onComplete={handleIntroComplete} />}
        {stage === 'profiles' && (
          <ProfileSelector key="profiles" onSelect={handleSelectProfile} />
        )}
      </AnimatePresence>

      {stage === 'main' && (
        <>
          <Navbar
            activeSection={activeSection}
            activeProfile={activeProfile}
            onSwitchProfile={handleSwitchProfile}
          />

          <main className="relative">
            <HeroSection
              activeProfile={activeProfile}
              onReplayIntro={handleReplayIntro}
            />
            <ContinueExploring activeProfile={activeProfile} />
            <FullStorySection />
            <AchievementsSection />
            <CertificationsSection />
            <SkillUniverse />
            <ProjectsSection onSelectProject={setSelectedProject} />
            <AboutSection />
            <JourneySection />
          </main>

          <ContactFinale
            onReplayIntro={handleReplayIntro}
            onSwitchProfile={handleSwitchProfile}
          />

          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </>
      )}
    </div>
  );
}
