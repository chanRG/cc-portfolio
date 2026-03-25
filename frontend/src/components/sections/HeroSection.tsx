import { TextReveal } from '../motion/TextReveal';
import { ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  name: string;
  tagline: string;
  portraitSrc: string;
}

export function HeroSection({ name, tagline, portraitSrc }: HeroSectionProps) {
  const [firstName, lastName] = name.split(' ');

  return (
    <section id="hero" className="relative min-h-screen bg-ink flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center pt-16">
        {/* Text */}
        <div>
          <h1 className="font-serif font-bold text-cream leading-[0.9] tracking-tight">
            <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
              <TextReveal text={firstName || ''} delay={0.3} />
            </span>
            <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
              <TextReveal text={lastName || ''} delay={0.5} />
            </span>
          </h1>
          <p
            className="mt-6 md:mt-8 font-mono text-sm md:text-base text-accent tracking-wide animate-[fadeInUp_0.6s_ease-out_1s_forwards]"
            style={{ opacity: 0 }}
          >
            {tagline}
          </p>
        </div>

        {/* Portrait */}
        <div
          className="relative flex justify-center lg:justify-end animate-[fadeInUp_0.8s_ease-out_0.4s_forwards]"
          style={{ opacity: 0 }}
        >
          <div className="relative w-64 sm:w-72 md:w-80 lg:w-96">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
              <img
                src={portraitSrc}
                alt={name}
                className="w-full h-full object-cover grayscale"
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-accent/30 rounded-sm -z-10" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/40 hover:text-accent transition-colors duration-200 cursor-pointer animate-bounce"
        aria-label="Desplazar hacia abajo"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
