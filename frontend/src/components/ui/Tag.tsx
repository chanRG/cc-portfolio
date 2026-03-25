interface TagProps {
  label: string;
  light?: boolean;
}

export function Tag({ label, light }: TagProps) {
  return (
    <span
      className={`inline-block px-3 py-1 font-mono text-xs tracking-wide rounded-full transition-colors duration-200 ${
        light
          ? 'bg-cream/10 text-cream/80 border border-cream/20'
          : 'bg-ink-deep/5 text-ink-soft border border-ink-deep/10'
      }`}
    >
      {label}
    </span>
  );
}
