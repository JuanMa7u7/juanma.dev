import type { UiKey } from '../i18n/ui.ts';

export interface NavItem {
  path: string;
  labelKey: UiKey;
}

export const navItems: NavItem[] = [
  { path: '/', labelKey: 'nav.home' },
  { path: '/about/', labelKey: 'nav.about' },
  { path: '/experience/', labelKey: 'nav.experience' },
  { path: '/projects/', labelKey: 'nav.projects' },
  { path: '/skills/', labelKey: 'nav.skills' },
  { path: '/ai/', labelKey: 'nav.ai' },
  { path: '/education/', labelKey: 'nav.education' },
  { path: '/resume/', labelKey: 'nav.resume' },
  { path: '/contact/', labelKey: 'nav.contact' },
];
