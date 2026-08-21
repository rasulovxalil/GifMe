export interface NavLink {
  label: string;
  href: string;
}

// navLinks removed from HeaderProps
export interface HeaderProps {
  logoText?: string;
  logoSubtext?: string;
  heroTitle: string;
  heroDescription: string;
  phone: string;
  email: string;
  backgroundImageUrl: string;
}

export interface NavbarProps {
  navLinks: NavLink[];
  logoText?: string;
  logoSubtext?: string;
}

export interface HeroContentProps {
  title: string;
  description: string;
  phone: string;
  email: string;
}

export interface DotNavigationProps {
  totalDots: number;
  activeIndex: number;
}