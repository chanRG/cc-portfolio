import { InView } from '../motion/InView';

interface PhotoGridProps {
  images: string[];
  alt: string;
}

export function PhotoGrid({ images, alt }: PhotoGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
      {images.map((src, i) => (
        <InView key={src} delay={i * 0.1}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg group cursor-pointer">
            <img
              src={src}
              alt={`${alt} ${i + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-300" />
          </div>
        </InView>
      ))}
    </div>
  );
}
