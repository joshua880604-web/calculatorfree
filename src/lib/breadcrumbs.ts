import { calculatorCategory, categoryHref } from './calculator-categories';
import { navigationHref } from './navigation';
import { absoluteURL, directoryPath, siteConfig, type SiteConfig } from './site';

export type BreadcrumbItem = { name: string; path: string };
export const calculatorsBreadcrumb: BreadcrumbItem = { name: 'Calculators', path: directoryPath };

export function pageBreadcrumbs(name: string, path: string): BreadcrumbItem[] {
  return navigationHref(path) === navigationHref(directoryPath)
    ? [calculatorsBreadcrumb]
    : [calculatorsBreadcrumb, { name, path }];
}

export function calculatorBreadcrumbs(calc: { id: string; title: string }, path: string): BreadcrumbItem[] {
  const parent = calculatorCategory(calc.id);
  const parentPath = parent && categoryHref(parent.id);
  return [calculatorsBreadcrumb,
    ...(parent && parentPath && navigationHref(parentPath) !== navigationHref(path)
      ? [{ name: parent.title, path: parentPath }] : []),
    { name: calc.title, path }];
}

export function breadcrumbSchema(items: readonly BreadcrumbItem[], config: SiteConfig = siteConfig()) {
  if (!config.origin || items.length < 2) return undefined;
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem', position: index + 1, name: item.name,
      item: absoluteURL(item.path, config),
    })),
  };
}
