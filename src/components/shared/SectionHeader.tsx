import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({ label, title, description, align = 'center', className }: SectionHeaderProps) {
  return (
    <div className={cn('mb-10 md:mb-12', align === 'center' && 'text-center', className)}>
      {label && (
        <span className="section-label block mb-2">{label}</span>
      )}
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-dark mb-4">{title}</h2>
      {description && (
        <p className="text-brand-muted text-base md:text-lg leading-relaxed max-w-2xl mx-auto">{description}</p>
      )}
    </div>
  );
}
