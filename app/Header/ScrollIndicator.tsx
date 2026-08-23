import { Box, Typography } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

interface ScrollIndicatorProps {
  distance?: number;   // how many pixels to scroll (default: viewport height)
  duration?: number;   // animation duration (ms) - larger value = slower
}

// smooth ("ease-in-out") animation effect
function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function ScrollIndicator({
  distance,
  duration = 1200, // 1.2 seconds - adjust as needed
}: ScrollIndicatorProps) {
  const handleScroll = () => {
    const startY = window.scrollY;
    const targetDistance = distance ?? window.innerHeight;
    const targetY = startY + targetDistance;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      window.scrollTo(0, startY + (targetY - startY) * eased);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  return (
    <Box
      onClick={handleScroll}
      role="button"
      aria-label="Scroll to next section"
      sx={{
        position: 'absolute',
        bottom: 40,
        left: '50%',
        transform: 'translateX(-50%)',
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        alignItems: 'center',
        color: '#fff',
        zIndex: 2,
        cursor: 'pointer',
        '&:hover': {
          opacity: 0.8,
        },
      }}
    >
      <Typography sx={{ fontSize: '0.9rem', letterSpacing: 2, mb: 0.5 }}>
        SCROLL
      </Typography>
      <KeyboardArrowDownIcon fontSize="large" />
    </Box>
  );
}