import type { ProjectShowcase as ProjectType } from '../../types/portfolio';
import { ProjectShowcase } from '../ui/ProjectShowcase';
import { InView } from '../motion/InView';

interface ProjectsSectionProps {
  projects: ProjectType[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <div id="projects">
      {/* Section intro */}
      <section className="bg-ink py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <InView>
            <p className="font-serif text-3xl md:text-4xl font-semibold text-cream leading-snug">
              Me apasiona hacer reportajes, pero también explorar y potenciar la creatividad en múltiples formas
            </p>
          </InView>
        </div>
      </section>

      {/* Project showcases */}
      {projects.map((project, i) => (
        <ProjectShowcase
          key={project.slug}
          project={project}
          dark={i % 2 !== 0}
        />
      ))}
    </div>
  );
}
