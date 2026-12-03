import { Box, Chip, CircularProgress, Icon, Paper, Stack, Typography } from '@mui/material';
import { ReactNode, useEffect, useRef, useState } from 'react';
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
      <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: '.12em' }}>
        {eyebrow}
      </Typography>
    )}
    <Typography component="h2" variant="h3" sx={{ fontWeight: 600, fontSize: { xs: '2rem', md: '2.6rem' }, lineHeight: 1.15, letterSpacing: '-0.03em' }}>
      {title}
    </Typography>
    {description && (
      <Typography color="text.secondary" sx={{ fontSize: '1.05rem', lineHeight: 1.75 }}>
        {description}
      </Typography>
    )}
  </Stack>
);

export const Reveal = ({ children, delay = 0, component = 'div' }: { children: ReactNode; delay?: number; component?: 'div' | 'li' }) => {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      component={component}
      ref={ref}
      sx={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(14px)',
        transition: `opacity 700ms ease ${delay}ms, transform 700ms cubic-bezier(.2,.7,.2,1) ${delay}ms`,
        '@media (prefers-reduced-motion: reduce)': { opacity: 1, transform: 'none', transition: 'none' },
      }}
    >
      {children}
    </Box>
  );
};

export const TechChip = ({ label, onClick, selected }: { label: string; onClick?: () => void; selected?: boolean }) => (
  <Chip
    label={label}
    size="small"
    clickable={Boolean(onClick)}
    color={selected ? 'primary' : 'default'}
    variant={selected ? 'filled' : 'outlined'}
    onClick={onClick}
    sx={{ transition: 'transform 180ms ease, border-color 180ms ease', '&:hover': { transform: 'translateY(-2px)' } }}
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
