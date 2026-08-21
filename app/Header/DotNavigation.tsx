import { Box } from '@mui/material';
import { DotNavigationProps } from './Header.types';

export default function DotNavigation({ totalDots, activeIndex }: DotNavigationProps) {
  return (
    <Box
      sx={{
        position: 'absolute',
        right: { xs: 12, md: 24 },
        top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        zIndex: 2,
      }}
    >
      {Array.from({ length: totalDots }).map((_, i) => (
        <Box
          key={i}
          sx={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            border: '1px solid #fff',
            backgroundColor: i === activeIndex ? '#fff' : 'transparent',
          }}
        />
      ))}
    </Box>
  );
}