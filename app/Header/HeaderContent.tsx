import { Box, Typography, Link as MuiLink } from '@mui/material';
import { HeroContentProps } from './Header.types';

export default function HeaderContent({ title, description, phone, email }: HeroContentProps) {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: { xs: '20%', md: '15%' },
        left: { xs: 3, md: 6 },
        right: { xs: 3, md: '50%' },
        color: '#fff',
        px: { xs: 2, md: 30 },  // padding-left + padding-right
        py: { xs: 2, md: 6 },  // padding-top + padding-bottom
        zIndex: 2,
      }}
    >
      <Typography sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, mb: 2 }}>
        {title}
      </Typography>
      <Typography sx={{ fontSize: { xs: '0.9rem', md: '1rem' }, mb: 3, opacity: 0.9 }}>
        {description}
      </Typography>
      <Typography sx={{ fontSize: '0.95rem' }}>
        {phone} /{' '}
        <MuiLink href="/book" sx={{ color: '#fff', textDecorationColor: '#fff' }}>
          Book a Booth
        </MuiLink>
      </Typography>
      <MuiLink href={`mailto:${email}`} sx={{ color: '#fff', fontSize: '0.95rem' }}>
        {email}
      </MuiLink>
    </Box>
  );
}