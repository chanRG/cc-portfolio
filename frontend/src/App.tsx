import { usePortfolioData } from './hooks/usePortfolioData';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ContactSection } from './components/sections/ContactSection';

function App() {
  const { data, loading, error } = usePortfolioData();

  if (loading) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center">
        <p className="text-cream/60 font-sans">Error cargando el portfolio.</p>
      </div>
    );
  }

  const { personal_info, education, experience, projects } = data;

  return (
    <>
      <Navbar />
      <main>
        <HeroSection
          name={personal_info.name}
          tagline={personal_info.tagline}
          portraitSrc="/static/images/profile/carla-portrait-sm.webp"
        />
        <AboutSection
          bio={personal_info.bio}
          location={personal_info.location}
          email={personal_info.email}
          linkedin={personal_info.linkedin}
        />
        <EducationSection education={education} />
        <ExperienceSection experience={experience} />
        <ProjectsSection projects={projects} />
        <ContactSection />
      </main>
      <Footer email={personal_info.email} linkedin={personal_info.linkedin} />
    </>
  );
}

export default App;
