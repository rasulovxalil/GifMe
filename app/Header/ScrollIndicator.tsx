import { Box, Typography } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

export default function ScrollIndicator() {
  return (
    <Box
      sx={{
        position: 'absolute',
        bottom: 40,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        color: '#fff',
        zIndex: 2,
      }}
    >
      <Typography sx={{ fontSize: '0.7rem', letterSpacing: 2, mb: 0.5 }}>
        SCROLL
      </Typography>
      <KeyboardArrowDownIcon />
    </Box>
  );
}