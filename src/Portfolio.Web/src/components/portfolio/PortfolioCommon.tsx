import { Box, Chip, CircularProgress, Icon, Paper, Stack, Typography } from '@mui/material';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

export const PageContainer = ({ children }: { children: ReactNode }) => <Box sx={{ width: '100%', minWidth: 0 }}>{children}</Box>;

export const PageTransition = ({ children }: { children: ReactNode }) => (
  <Box sx={{ animation: 'page-in 420ms ease both', '@media (prefers-reduced-motion: reduce)': { animation: 'none' } }}>{children}</Box>
);

export const SectionTitle = ({
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}) => (
  <Stack spacing={1.25} sx={{ maxWidth: 640, mx: align === 'center' ? 'auto' : 0, textAlign: align, mb: { xs: 3, md: 4 } }}>
    {eyebrow && (
      <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: '.08em' }}>
        {eyebrow}
      </Typography>
    )}
    <Typography component="h2" variant="h3" sx={{ fontWeight: 500, fontSize: { xs: '2rem', md: '2.5rem' }, lineHeight: 1.15 }}>
      {title}
    </Typography>
    {description && (
      <Typography color="text.secondary" sx={{ fontSize: '1.05rem', lineHeight: 1.75 }}>
        {description}
      </Typography>
    )}
  </Stack>
);

export const Reveal = ({ children }: { children: ReactNode; delay?: number }) => <Box>{children}</Box>;

export const TechChip = ({ label, onClick, selected }: { label: string; onClick?: () => void; selected?: boolean }) => (
  <Chip
    label={label}
    size="small"
    clickable={Boolean(onClick)}
    color={selected ? 'primary' : 'default'}
    variant={selected ? 'filled' : 'outlined'}
    onClick={onClick}
  />
);

export const EmptyState = ({ title, description, action }: { title: string; description: string; action?: ReactNode }) => (
  <Paper sx={{ p: { xs: 4, md: 6 }, textAlign: 'center', borderStyle: 'dashed' }}>
    <Icon color="primary" sx={{ fontSize: 38, mb: 1.5 }}>
      hourglass_empty
    </Icon>
    <Typography variant="h6" sx={{ mb: 1 }}>
      {title}
    </Typography>
    <Typography color="text.secondary">{description}</Typography>
    {action && <Box sx={{ mt: 2.5 }}>{action}</Box>}
  </Paper>
);

export const LoadingState = () => {
  const { t } = useTranslation();
  return (
    <Stack role="status" spacing={2} sx={{ alignItems: 'center', py: 8 }}>
      <CircularProgress />
      <Typography color="text.secondary">{t('states.loading')}</Typography>
    </Stack>
  );
};

export const ErrorState = ({ message }: { message: string }) => (
  <Paper role="alert" sx={{ p: 3, borderColor: 'error.main' }}>
    <Typography color="error.main">{message}</Typography>
  </Paper>
);
