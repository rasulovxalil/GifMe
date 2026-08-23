export interface NavLink {
  label: { en: string; ka: string };
  href: string;
}

export interface HeroText {
  heroTitle: string;
  heroDescription: string;
}

// navLinks removed from HeaderProps
export interface HeaderProps {
  logoText?: string;
  logoSubtext?: string;
  heroText: { en: HeroText; ka: HeroText };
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