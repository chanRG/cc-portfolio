interface DeviceMockupProps {
  type: 'phone' | 'laptop';
  src: string;
  alt: string;
  className?: string;
}

export function DeviceMockup({ type, src, alt, className = '' }: DeviceMockupProps) {
  if (type === 'phone') {
    return (
      <div className={`relative mx-auto w-[240px] md:w-[280px] ${className}`}>
        {/* Phone frame */}
        <div className="relative rounded-[2.5rem] border-[8px] border-ink-deep bg-ink-deep shadow-2xl overflow-hidden">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-ink-deep rounded-b-2xl z-10" />
          {/* Screen */}
          <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2rem] bg-ink">
            <img src={src} alt={alt} className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>
      </div>
    );
  }

  // Laptop
  return (
    <div className={`relative mx-auto max-w-[600px] ${className}`}>
      {/* Screen */}
      <div className="relative rounded-t-xl border-[8px] border-ink-deep bg-ink-deep shadow-2xl overflow-hidden">
        <div className="relative aspect-[16/10] overflow-hidden bg-ink">
          <img src={src} alt={alt} className="w-full h-full object-cover" loading="lazy" />
        </div>
      </div>
      {/* Keyboard base */}
      <div className="relative h-3 bg-ink-soft rounded-b-lg mx-4">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-stone/30 rounded-full mt-1" />
      </div>
    </div>
  );
}
