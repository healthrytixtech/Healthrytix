import { HeartHandshake, Landmark, Lightbulb, ShoppingBasket, type LucideProps } from 'lucide-react';
import type { PillarSlug } from '../content/ecoWorld';

const icons = {
  governix: Landmark,
  businix: ShoppingBasket,
  innovix: Lightbulb,
  wellnix: HeartHandshake,
} satisfies Record<PillarSlug, unknown>;

export function PillarIcon({ slug, ...props }: { slug: PillarSlug } & LucideProps) {
  const Icon = icons[slug];
  return <Icon aria-hidden strokeWidth={1.75} {...props} />;
}
