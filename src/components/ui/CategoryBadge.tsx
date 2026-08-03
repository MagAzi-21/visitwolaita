import { cn } from '@/lib/utils';

interface CategoryBadgeProps {
  category: 'nature' | 'historical' | 'cultural';
  className?: string;
}

const categoryConfig = {
  nature: {
    label: 'Nature',
    classes: 'bg-emerald-700/10 text-emerald-700 border-emerald-700/20',
  },
  historical: {
    label: 'Historical',
    classes: 'bg-brand-gold/10 text-amber-700 border-brand-gold/20',
  },
  cultural: {
    label: 'Cultural',
    classes: 'bg-brand-red/10 text-brand-red border-brand-red/20',
  },
};

export default function CategoryBadge({ category, className }: CategoryBadgeProps) {
  const config = categoryConfig[category];

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider border',
        config.classes,
        className
      )}
    >
      {config.label}
    </span>
  );
}
