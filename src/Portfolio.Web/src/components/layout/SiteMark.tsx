import { Box } from '@mui/material';

export const SiteMark = ({ size = 32 }: { size?: number }) => (
  <Box
    component="svg"
    viewBox="0 0 32 32"
    aria-hidden
    sx={{ width: size, height: size, display: 'block', flexShrink: 0 }}
  >
    <rect width="32" height="32" rx="9" fill="#07111f" />
    <rect x="7" y="7" width="4.4" height="18" rx="1.3" fill="#e9eef6" />
    <rect x="20.6" y="7" width="4.4" height="18" rx="1.3" fill="#e9eef6" />
    <rect x="7" y="13.8" width="18" height="4.4" rx="1.3" fill="#0196ea" />
    <rect x="21.8" y="21.6" width="5" height="5" rx="1.5" fill="#d98a4e" />
  </Box>
);
