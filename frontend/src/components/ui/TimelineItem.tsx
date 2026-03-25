import { Tag } from './Tag';

interface TimelineItemProps {
  title: string;
  subtitle: string;
  yearRange: string;
  description?: string;
  tags?: string[];
  light?: boolean;
}

export function TimelineItem({ title, subtitle, yearRange, description, tags, light }: TimelineItemProps) {
  return (
    <div className={`group grid grid-cols-1 md:grid-cols-[140px_1fr] gap-2 md:gap-8 py-6 border-b ${light ? 'border-cream/10' : 'border-ink-deep/10'}`}>
      <span className={`font-mono text-sm ${light ? 'text-stone' : 'text-stone'}`}>
        {yearRange}
      </span>
      <div>
        <h3 className={`font-serif text-xl font-semibold ${light ? 'text-cream' : 'text-ink-deep'} group-hover:text-accent transition-colors duration-200`}>
          {title}
        </h3>
        <p className={`mt-1 font-sans text-sm ${light ? 'text-cream/70' : 'text-ink-soft'}`}>
          {subtitle}
        </p>
        {description && (
          <p className={`mt-2 font-sans text-sm leading-relaxed ${light ? 'text-cream/60' : 'text-stone'}`}>
            {description}
          </p>
        )}
        {tags && tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Tag key={tag} label={tag} light={light} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
