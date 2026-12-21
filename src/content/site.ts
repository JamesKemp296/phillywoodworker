export type NavItem = {
  label: string
  href: string
  disabled?: boolean
}

export const site = {
  name: 'Philly Woodworker',
  tagline: 'Furniture and chair maker based in Philadelphia',
  description:
    'Chairs, tables, and casework built by hand in Philadelphia. A portfolio and gallery of furniture made with traditional joinery and natural finishes.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://phillywoodworker.com',
  location: 'Philadelphia, PA',
  email: 'hello@phillywoodworker.com',
  instagram: 'https://www.instagram.com/phillywoodworker',
  instagramHandle: '@phillywoodworker',
  nav: [
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'About', href: '/about' },
    { label: 'Shop', href: '/shop', disabled: true },
  ] satisfies NavItem[],
}
