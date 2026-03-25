import type { ExperienceItem } from '../../types/portfolio';
import { SectionTitle } from '../ui/SectionTitle';
import { TimelineItem } from '../ui/TimelineItem';
import { StaggerChildren, StaggerItem } from '../motion/StaggerChildren';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <section id="experience" className="bg-blush py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Experiencia Laboral" />
        <StaggerChildren>
          {experience.map((item, i) => (
            <StaggerItem key={item.title + item.company} index={i}>
              <TimelineItem
                title={item.title}
                subtitle={item.company}
                yearRange={item.year_range}
                description={item.description}
                tags={item.tags}
              />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
