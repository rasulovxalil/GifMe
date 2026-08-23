import { NavLink } from './Header.types';

export const navLinks: NavLink[] = [
  { label: { en: 'HOME', ka: 'მთავარი' }, href: '/' },
  { label: { en: 'OUR OPTIONS', ka: 'ჩვენი ვარიანტები' }, href: '/options' },
  { label: { en: 'BRANDED BOOTHS', ka: 'ბრენდირებული ჯიხურები' }, href: '/branded-booths' },
  { label: { en: 'CUSTOMIZE', ka: 'მორგება' }, href: '/customize' },
  { label: { en: 'GALLERY', ka: 'გალერეა' }, href: '/gallery' },
  { label: { en: 'ABOUT', ka: 'ჩვენ შესახებ' }, href: '/about' },
  { label: { en: 'CONTACT', ka: 'კონტაქტი' }, href: '/contact' },
];
