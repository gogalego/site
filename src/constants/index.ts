export interface NavLinkItem {
  id: string
  href: string
  title: string
  index: string
}

export const navLinks: NavLinkItem[] = [
  {
    id: 'home',
    href: '#home',
    title: 'Home',
    index: '01',
  },
  {
    id: 'about',
    href: '#about',
    title: 'About',
    index: '02',
  },
  {
    id: 'workExperience',
    href: '#workExperience',
    title: 'Experience',
    index: '03',
  },
  {
    id: 'projects',
    href: '#projects',
    title: 'Projects',
    index: '04',
  },
  {
    id: 'contact',
    href: '#contact',
    title: 'Contact',
    index: '05',
  },
]

