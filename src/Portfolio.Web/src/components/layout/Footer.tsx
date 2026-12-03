import { Box, Button, Stack, Typography } from '@mui/material';
import { PathEnum } from '@types';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { SiteMark } from './SiteMark';

const footerLinks = [
  { path: PathEnum.About, key: 'navigation.about' },
  { path: PathEnum.Experience, key: 'navigation.experience' },
  { path: PathEnum.Projects, key: 'navigation.projects' },
  { path: PathEnum.Contact, key: 'navigation.contact' },
] as const;

export const Footer = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Box component="footer" sx={{ width: '100%', maxWidth: 1180, mx: 'auto', px: { xs: 2.5, sm: 4 }, pb: 4, minWidth: 0 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ py: 3, borderTop: '1px solid', borderColor: 'divider', alignItems: { xs: 'flex-start', sm: 'center' } }}
      >
        <Box sx={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <SiteMark size={36} />
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontFamily: '"Sora", "Segoe UI", sans-serif', fontSize: '1.05rem', fontWeight: 600, letterSpacing: '-0.03em' }}>
              Horațiu Țibrea
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('footer.role')}
            </Typography>
          </Box>
        </Box>
        <Stack component="nav" direction="row" useFlexGap aria-label={t('footer.navigation')} sx={{ flexWrap: 'wrap' }}>
          {footerLinks.map((link) => (
            <Button key={link.path} color="inherit" size="small" onClick={() => navigate(link.path)} sx={{ color: 'text.secondary' }}>
              {t(link.key)}
            </Button>
          ))}
        </Stack>
      </Stack>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
        <Typography variant="caption" color="text.secondary">
          © {new Date().getFullYear()} Horațiu Țibrea
        </Typography>
        <Button color="inherit" size="small" onClick={() => navigate(PathEnum.Admin)} sx={{ color: 'text.secondary', minWidth: 0 }}>
          {t('footer.admin')}
        </Button>
      </Stack>
    </Box>
  );
};
