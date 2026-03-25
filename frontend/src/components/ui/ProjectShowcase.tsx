import type { ProjectShowcase as ProjectType } from '../../types/portfolio';
import { DeviceMockup } from './DeviceMockup';
import { PhotoGrid } from './PhotoGrid';
import { Tag } from './Tag';
import { InView } from '../motion/InView';

interface ProjectShowcaseProps {
  project: ProjectType;
  dark?: boolean;
}

export function ProjectShowcase({ project, dark }: ProjectShowcaseProps) {
  const bg = dark ? 'bg-ink' : 'bg-blush';
  const textPrimary = dark ? 'text-cream' : 'text-ink-deep';
  const textSecondary = dark ? 'text-cream/70' : 'text-ink-soft';
  const textMuted = dark ? 'text-stone' : 'text-stone';

  return (
    <section className={`${bg} py-20 md:py-28 px-6 md:px-12 lg:px-20`}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <InView>
            <div>
              <span className={`font-mono text-xs tracking-widest uppercase ${dark ? 'text-accent' : 'text-accent'}`}>
                {project.category}
              </span>
              <h3 className={`mt-3 font-serif text-3xl md:text-4xl font-bold ${textPrimary}`}>
                {project.title}
              </h3>
              {project.client && (
                <p className={`mt-2 font-mono text-sm ${textMuted}`}>
                  Cliente: {project.client}
                </p>
              )}
              <p className={`mt-1 font-sans text-sm ${textSecondary}`}>
                {project.role}
              </p>
              <p className={`mt-4 font-sans leading-relaxed ${textSecondary}`}>
                {project.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Tag key={tag} label={tag} light={dark} />
                ))}
              </div>
            </div>
          </InView>

          {/* Visual content */}
          <InView delay={0.2}>
            <div>
              {project.mockup_type === 'phone' && (
                <div className="flex justify-center gap-4 md:gap-6">
                  {project.images.map((img, i) => (
                    <DeviceMockup key={img} type="phone" src={img} alt={`${project.title} ${i + 1}`} />
                  ))}
                </div>
              )}

              {project.mockup_type === 'laptop' && (
                <DeviceMockup type="laptop" src={project.images[0]} alt={project.title} />
              )}

              {project.mockup_type === 'magazine' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.images.map((img, i) => (
                    <div key={img} className="relative rounded-lg overflow-hidden shadow-xl">
                      <img src={img} alt={`${project.title} ${i + 1}`} className="w-full h-auto" loading="lazy" />
                    </div>
                  ))}
                </div>
              )}

              {project.mockup_type === 'photo_grid' && (
                <PhotoGrid images={project.images} alt={project.title} />
              )}
            </div>
          </InView>
        </div>
      </div>
    </section>
  );
}
