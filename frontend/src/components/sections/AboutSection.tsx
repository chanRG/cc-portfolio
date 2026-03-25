import { MapPin, Mail } from 'lucide-react';
import { InView } from '../motion/InView';

function LinkedInIcon({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

interface AboutSectionProps {
  bio: string;
  location: string;
  email: string;
  linkedin: string;
}

export function AboutSection({ bio, location, email, linkedin }: AboutSectionProps) {
  return (
    <section id="about" className="bg-blush py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <InView>
          <p className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-ink-deep leading-snug">
            {bio}
          </p>
        </InView>

        <InView delay={0.3}>
          <div className="mt-12 flex flex-col sm:flex-row gap-6 sm:gap-10">
            <div className="flex items-center gap-2 text-ink-soft">
              <MapPin size={18} className="text-accent" />
              <span className="font-sans text-sm">{location}</span>
            </div>
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-2 text-ink-soft hover:text-accent transition-colors duration-200"
            >
              <Mail size={18} className="text-accent" />
              <span className="font-sans text-sm">{email}</span>
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-ink-soft hover:text-accent transition-colors duration-200"
            >
              <LinkedInIcon size={18} className="text-accent" />
              <span className="font-sans text-sm">LinkedIn</span>
            </a>
          </div>
        </InView>
      </div>
    </section>
  );
}
