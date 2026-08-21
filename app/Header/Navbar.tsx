'use client';

import { AppBar, Toolbar, Box, Button, IconButton, Drawer, List, ListItem } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useState } from 'react';
import Link from 'next/link';
import { NavbarProps } from './Header.types';

export default function Navbar({ navLinks, logoText = 'the Photo Bus', logoSubtext = 'PHOTO BOOTH CO.' }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    

    <AppBar
      position="fixed"
      color="transparent"
      elevation={0}
      sx={{ top: 0, left: 0, width: '100%' }}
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
            <Box
              component="span"
              sx={{
                fontFamily: "'Pacifico', cursive",
                fontSize: { xs: '1.8rem', md: '2.2rem' },
                color: '#e05a4e',
                display: 'block',
                lineHeight: 1,
              }}
            >
              {logoText}
            </Box>
            <Box
              component="span"
              sx={{
                fontSize: '0.65rem',
                letterSpacing: 2,
                color: '#e05a4e',
                display: 'block',
              }}
            >
              {logoSubtext}
            </Box>
          </Box>
        </Link>

        {/* Desktop Menu */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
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
              {link.label}
            </Button>
          ))}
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
                {link.label}
              </Button>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}