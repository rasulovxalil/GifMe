export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterProps {
  logoText?: string;
  logoSubtext?: string;
  ctaText?: string;
  ctaHref?: string;
  nationwideCities?: string;
  blogHref?: string;
  blogText?: string;
  copyrightText?: string;
}