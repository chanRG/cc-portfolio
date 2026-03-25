import { InView } from '../motion/InView';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export function SectionTitle({ title, subtitle, light }: SectionTitleProps) {
  return (
    <InView className="mb-12 md:mb-16">
      <h2 className={`font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight ${light ? 'text-cream' : 'text-ink-deep'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 font-mono text-sm tracking-wide uppercase ${light ? 'text-stone' : 'text-stone'}`}>
          {subtitle}
        </p>
      )}
    </InView>
  );
}
