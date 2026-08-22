'use client';

import { Box, Button, Link as MuiLink, IconButton, Typography } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import NextLink from 'next/link';
import { serviceLinks } from './FooterData';
import { FooterProps } from './Footer.types';

export default function Footer({
  logoText = 'GIF ME',
  logoSubtext = 'PHOTO BOOTH CO.',
  ctaText = 'SEND US A PRICING & DATE INQUIRY',
  ctaHref = '/inquiry',
  nationwideCities = 'Tbilisi | Georgia',
  blogHref = '/blog',
  blogText = 'The Gif Me™ DFW Blog',
  copyrightText = '© All text, photos, and logos are copyright The GIFME™  All Rights Reserved.',
}: FooterProps) {
  return (
    <Box sx={{ bgcolor: '#b3b3b3', py: 6, px: 2, textAlign: 'center' }}>
      {/* 1. CTA Button */}
      <Button
        component={NextLink}
        href={ctaHref}
        variant="outlined"
        sx={{
          color: '#fff',
          borderColor: '#fff',
          letterSpacing: 1,
          fontSize: '0.75rem',
          px: 3,
          py: 1.2,
          mb: 5,
          '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.1)' },
        }}
      >
        {ctaText}
      </Button>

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
              {link.label}
            </MuiLink>
            {i < serviceLinks.length - 1 && '  |  '}
          </Typography>
        ))}
      </Box>

      {/* 3. Small logo */}
      <Box sx={{ mb: 3 }}>
        <Box
          component="span"
          sx={{
            fontFamily: "'Pacifico', cursive",
            fontSize: '1.4rem',
            color: '#e05a4e',
            display: 'block',
          }}
        >
          {logoText}
        </Box>
        <Box
          component="span"
          sx={{
            fontSize: '0.7rem',
            letterSpacing: 3,
            color: '#e05a4e',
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

      {/* 5. Nationwide + blog */}
      <Typography sx={{ color: '#fff', fontSize: '0.8rem', mb: 1 }}>
        THE PHOTO BUS™ NATIONWIDE:{' '}
        <MuiLink sx={{ color: '#fff' }}>{nationwideCities}</MuiLink>
      </Typography>
      <Typography sx={{ color: '#fff', fontSize: '0.8rem', mb: 5 }}>
        Catch up on some recent events on our blog:{' '}
        <MuiLink component={NextLink} href={blogHref} sx={{ color: '#fff' }}>
          {blogText}
        </MuiLink>
      </Typography>

      {/* 6. Copyright */}
      <Typography sx={{ color: '#fff', fontSize: '0.7rem', opacity: 0.8 }}>
        {copyrightText}
      </Typography>
    </Box>
  );
}