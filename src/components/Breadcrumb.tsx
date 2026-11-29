import SiteLink from './SiteLink';
import type { BreadcrumbItem } from '@/lib/breadcrumbs';

export default function Breadcrumb({ items }: { items: readonly BreadcrumbItem[] }) {
  // The main directory has no ancestor; do not show two links to that same page.
  if (items.length < 2) return null;
  return <nav className="breadcrumb" aria-label="Breadcrumb">
    <ol>{items.map((item, index) => <li key={item.path}>
      {index > 0 && <span className="breadcrumb-separator" aria-hidden="true">/</span>}
      {index === items.length - 1
        ? <span aria-current="page">{item.name}</span>
        : <SiteLink href={item.path}>{item.name}</SiteLink>}
    </li>)}</ol>
  </nav>;
}
