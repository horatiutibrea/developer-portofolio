import { SxProps, Theme } from '@mui/material';

export const liftCardSx: SxProps<Theme> = {
  borderRadius: 0,
  boxShadow: 'none',
  transition: 'border-color 160ms ease',
  '&:hover': { borderColor: 'text.primary' },
};
