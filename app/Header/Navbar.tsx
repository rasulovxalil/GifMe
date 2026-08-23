'use client';

import { AppBar, Toolbar, Box, Button, IconButton, Drawer, List, ListItem } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { NavbarProps } from './Header.types';
import logoImg from '../icon.png';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ navLinks, logoText = 'Gif Me', logoSubtext = 'PHOTO BOOTH CO.' }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang } = useLanguage();

  return (
    

    <AppBar
      position="relative"
      color="transparent"
      elevation={0}
      sx={{ top: 0, left: 0, width: '100%', zIndex: 3 }}
    >
      <Toolbar
        disableGutters
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          px: { xs: 2, md: 30 },
          py: 2,
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none' }}>
          <Box>
            <Image
              src={logoImg}
              alt={logoText}
              width={50}
              height={50}
              quality={100}
              style={{ display: 'block' }}
              priority
            />
            <Box
              component="span"
              sx={{
                fontSize: '0.65rem',
                letterSpacing: 2,
                color: '#4055a5',
                display: 'block',
              }}
            >
              {logoSubtext}
            </Box>
          </Box>
        </Link>

        {/* Desktop Menu */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, alignItems: 'center' }}>
          {navLinks.map((link) => (
            <Button
              key={link.href}
              component={Link}
              href={link.href}
              sx={{
                color: '#fff',
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: 0.5,
              }}
            >
              {link.label[lang]}
            </Button>
          ))}

          {/* Language Switcher */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, ml: 1 }}>
            <Button
              onClick={() => setLang('en')}
              sx={{
                color: '#fff',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: 1,
                minWidth: 'auto',
                px: 1,
                opacity: lang === 'en' ? 1 : 0.5,
              }}
            >
              ENG
            </Button>
            <Box component="span" sx={{ color: '#fff', opacity: 0.4 }}>/</Box>
            <Button
              onClick={() => setLang('ka')}
              sx={{
                color: '#fff',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: 1,
                minWidth: 'auto',
                px: 1,
                opacity: lang === 'ka' ? 1 : 0.5,
              }}
            >
              KA
            </Button>
          </Box>
        </Box>

        {/* Mobile Menu Icon */}
        <IconButton
          sx={{ display: { xs: 'flex', md: 'none' }, color: '#fff' }}
          onClick={() => setMobileOpen(true)}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <List sx={{ width: 250 }}>
          {navLinks.map((link) => (
            <ListItem key={link.href} onClick={() => setMobileOpen(false)}>
              <Button component={Link} href={link.href} fullWidth>
                {link.label[lang]}
              </Button>
            </ListItem>
          ))}
          <ListItem sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
            <Button
              onClick={() => setLang('en')}
              sx={{ fontWeight: 700, letterSpacing: 1, opacity: lang === 'en' ? 1 : 0.5 }}
            >
              ENG
            </Button>
            <Box component="span" sx={{ opacity: 0.4 }}>/</Box>
            <Button
              onClick={() => setLang('ka')}
              sx={{ fontWeight: 700, letterSpacing: 1, opacity: lang === 'ka' ? 1 : 0.5 }}
            >
              KA
            </Button>
          </ListItem>
        </List>
      </Drawer>
    </AppBar>
  );
}