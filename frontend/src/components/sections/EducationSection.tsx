import type { EducationItem } from '../../types/portfolio';
import { SectionTitle } from '../ui/SectionTitle';
import { TimelineItem } from '../ui/TimelineItem';
import { StaggerChildren, StaggerItem } from '../motion/StaggerChildren';

interface EducationSectionProps {
  education: EducationItem[];
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <section id="education" className="bg-ink py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Formación Académica" light />
        <StaggerChildren>
          {education.map((item, i) => (
            <StaggerItem key={item.title} index={i}>
              <TimelineItem
                title={item.title}
                subtitle={item.institution}
                yearRange={item.year_range}
                description={item.description}
                light
              />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
