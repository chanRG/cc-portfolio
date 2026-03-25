import { Mail, ArrowUp } from 'lucide-react';

function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

interface FooterProps {
  email: string;
  linkedin: string;
}

export function Footer({ email, linkedin }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-ink-deep py-8 px-6 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${email}`}
            className="text-cream/60 hover:text-accent transition-colors duration-200"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream/60 hover:text-accent transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={20} />
          </a>
        </div>

        <p className="font-mono text-xs text-cream/40">
          &copy; {new Date().getFullYear()} Carla Cañete
        </p>

        <button
          onClick={scrollToTop}
          className="text-cream/40 hover:text-accent transition-colors duration-200 cursor-pointer"
          aria-label="Volver arriba"
        >
          <ArrowUp size={20} />
        </button>
      </div>
    </footer>
  );
}
