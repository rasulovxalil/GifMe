'use client';

import { Box, Link as MuiLink, IconButton, Typography } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import NextLink from 'next/link';
import Image from 'next/image';
import { serviceLinks } from './FooterData';
import { FooterProps } from './Footer.types';
import logoImg from '../icon.png';
import { useLanguage } from '../context/LanguageContext';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const ka_theme = createTheme({
  typography: {
    fontFamily: '"bpg_banner_caps", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});


export default function Footer({
  logoText = 'GIF ME',
  logoSubtext = '',
  copyrightText = '© All text, photos, and logos are copyright The GIFME™  All Rights Reserved.',
}: FooterProps) {
  const { lang } = useLanguage();

  return (
    <ThemeProvider theme={ka_theme}>
      <Box sx={{ bgcolor: '#b3b3b3', py: 6, px: 2, textAlign: 'center' }}>


        {/* 2. Services list */}
        <Box sx={{ maxWidth: 900, mx: 'auto', mb: 5 }}>
          {serviceLinks.map((link, i) => (
            <Typography
              key={link.href}
              component="span"
              sx={{ fontSize: '0.85rem', color: '#fff' }}
            >
              <MuiLink
                component={NextLink}
                href={link.href}
                sx={{ color: '#fff', textDecorationColor: '#fff' }}
              >
                {link.label[lang]}
              </MuiLink>
              {i < serviceLinks.length - 1 && '  |  '}
            </Typography>
          ))}
        </Box>

        {/* 3. Small logo */}
        <Box sx={{ mb: 3 }}>
          <Image
            src={logoImg}
            alt={logoText}
            width={40}
            height={40}
            quality={100}
            style={{ display: 'block', margin: '0 auto' }}
          />
          <Box
            component="span"
            sx={{
              fontSize: '0.7rem',
              letterSpacing: 3,
              color: '#4055a5',
              display: 'block',
              mt: 0.5,
            }}
          >
            {logoSubtext}
          </Box>
        </Box>

        {/* 4. Social icons */}
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 4 }}>
          <IconButton
            href="https://www.facebook.com/GIFmeGlobal/"
            target="_blank"
            sx={{ bgcolor: '#fff', '&:hover': { bgcolor: '#eee' } }}
          >
            <FacebookIcon fontSize="small" />
          </IconButton>
          <IconButton
            href="https://twitter.com"
            target="_blank"
            sx={{ bgcolor: '#fff', '&:hover': { bgcolor: '#eee' } }}
          >
            <TwitterIcon fontSize="small" />
          </IconButton>
          <IconButton
            href="https://www.instagram.com/smartphotospage/"
            target="_blank"
            sx={{ bgcolor: '#fff', '&:hover': { bgcolor: '#eee' } }}
          >
            <InstagramIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* 6. Copyright */}
        <Typography sx={{ color: '#fff', fontSize: '0.7rem', opacity: 0.8 }}>
          {copyrightText}
        </Typography>
      </Box>
    </ThemeProvider>
  );
}