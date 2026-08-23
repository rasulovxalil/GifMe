'use client';

import { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import Navbar from './Navbar';
import HeroContent from './HeaderContent';
import ScrollIndicator from './ScrollIndicator';
import { navLinks } from './NavLinks';
import { HeaderProps } from './Header.types';
import { useLanguage } from '../context/LanguageContext';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const ka_theme = createTheme({
  typography: {
    fontFamily: '"bpg_banner_caps", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});




export default function Header({
  logoText,
  logoSubtext,
  heroText,
  phone,
  email,
  backgroundImageUrl,
}: HeaderProps) {
  const [scrollY, setScrollY] = useState(0);
  const { lang } = useLanguage();
  const { heroTitle, heroDescription } = heroText[lang];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroHeight = 500; // px, approx value matching 50vh (actual height is computed below)
  const opacity = Math.max(1 - scrollY / heroHeight, 0);
  const translateY = scrollY * 0.4; // parallax effect (optional)

  return (

    <ThemeProvider theme={ka_theme}>
      <Box
        sx={{
          position: 'relative',
          height: '50vh',
          overflow: 'hidden',
        }}
      >
        {/* Background image - separate layer so it can fade out via opacity */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.25)), url(${backgroundImageUrl}), linear-gradient(135deg, #2f5d62 0%, #3f7a80 55%, #24393c 100%)`,
            backgroundSize: 'cover, cover, cover',
            backgroundPosition: 'center, center, center',
            opacity,
            transform: `translateY(${translateY}px)`,
            transition: 'opacity 0.1s linear',
          }}
        />

        <Navbar navLinks={navLinks} logoText={logoText} logoSubtext={logoSubtext} />

        <Box sx={{ opacity, position: 'absolute', inset: 0, zIndex: 2 }}>
          <HeroContent
            title={heroTitle}
            description={heroDescription}
            phone={phone}
            email={email}
          />
          <ScrollIndicator distance={600} duration={1000} />
        </Box>
      </Box>
    </ThemeProvider>
  );
}