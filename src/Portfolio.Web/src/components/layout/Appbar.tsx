import { useUser } from '@hooks';
import { Box, Button, Drawer, Icon, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import { setThemeMode, useRootSelector } from '@store';
import { LanguageSwitcher } from '@components-utils';
import { PathEnum, UserRoleEnum } from '@types';
import { checkRole } from '@utils';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import { useState } from 'react';
import { SiteMark } from './SiteMark';

const publicLinks = [
  { path: PathEnum.Home, key: 'navigation.home' },
  { path: PathEnum.About, key: 'navigation.about' },
  { path: PathEnum.Experience, key: 'navigation.experience' },
  { path: PathEnum.Projects, key: 'navigation.projects' },
  { path: PathEnum.Contact, key: 'navigation.contact' },
] as const;

const adminRoles = [UserRoleEnum.Superadmin, UserRoleEnum.Admin];

const frameSx = { width: '100%', maxWidth: 1180, mx: 'auto', px: { xs: 2.5, sm: 4 }, minWidth: 0 };

export const AppBar = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const user = useUser();
  const themeMode = useRootSelector((state) => state.app.theme.themeMode);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isActive = (path: PathEnum) => (path === PathEnum.Home ? location.pathname === path : location.pathname.startsWith(path));

  const goTo = (path: PathEnum) => {
    navigate(path);
    setDrawerOpen(false);
  };

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 1200,
        width: '100%',
        maxWidth: '100%',
        bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'rgba(7,13,24,.84)' : 'rgba(244,247,251,.88)'),
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Stack direction="row" sx={{ ...frameSx, minHeight: 68, alignItems: 'center', gap: 1 }}>
        <Box
          component="button"
          type="button"
          onClick={() => goTo(PathEnum.Home)}
          sx={{
            border: 0,
            p: 0,
            bgcolor: 'transparent',
            color: 'text.primary',
            cursor: 'pointer',
            minWidth: 0,
            flex: '1 1 auto',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
          }}
        >
          <SiteMark size={34} />
          <Typography
            sx={{
              fontFamily: '"Sora", "Segoe UI", sans-serif',
              fontSize: { xs: '0.98rem', sm: '1.15rem' },
              fontWeight: 600,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            Horațiu Țibrea
          </Typography>
        </Box>

        <Stack component="nav" direction="row" spacing={0.25} aria-label={t('navigation.main')} sx={{ ml: 'auto', display: { xs: 'none', lg: 'flex' } }}>
          {publicLinks.map((link) => (
            <Button
              key={link.path}
              color="inherit"
              aria-current={isActive(link.path) ? 'page' : undefined}
              onClick={() => goTo(link.path)}
              sx={{
                color: isActive(link.path) ? 'text.primary' : 'text.secondary',
                fontWeight: isActive(link.path) ? 600 : 500,
                borderBottom: '1px solid',
                borderColor: isActive(link.path) ? 'primary.main' : 'transparent',
                borderRadius: 0,
                transition: 'color 180ms ease, border-color 180ms ease',
              }}
            >
              {t(link.key)}
            </Button>
          ))}
          {user && checkRole(user, adminRoles) && (
            <Button color="inherit" onClick={() => goTo(PathEnum.Users)}>
              {t('navigation.admin')}
            </Button>
          )}
        </Stack>

        <Stack direction="row" spacing={0.25} sx={{ ml: { xs: 'auto', lg: 1 }, alignItems: 'center' }}>
          <Tooltip title={themeMode === 'dark' ? t('general.lightTheme') : t('general.darkTheme')}>
            <IconButton
              aria-label={themeMode === 'dark' ? t('general.lightTheme') : t('general.darkTheme')}
              onClick={() => dispatch(setThemeMode(themeMode === 'dark' ? 'light' : 'dark'))}
            >
              <Icon>{themeMode === 'dark' ? 'light_mode' : 'dark_mode'}</Icon>
            </IconButton>
          </Tooltip>
          <LanguageSwitcher />
          <IconButton aria-label={t('general.menu')} onClick={() => setDrawerOpen(true)} sx={{ display: { lg: 'none' } }}>
            <Icon>menu</Icon>
          </IconButton>
        </Stack>
      </Stack>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{ paper: { sx: { width: 'min(88%, 320px)', p: 2.5, bgcolor: 'background.default', backgroundImage: 'none' } } }}
      >
        <Stack spacing={0.5}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6">{t('general.menu')}</Typography>
            <IconButton aria-label={t('general.close')} onClick={() => setDrawerOpen(false)}>
              <Icon>close</Icon>
            </IconButton>
          </Stack>
          {publicLinks.map((link) => (
            <Button
              key={link.path}
              size="large"
              color="inherit"
              onClick={() => goTo(link.path)}
              sx={{ justifyContent: 'flex-start', py: 1.25, color: isActive(link.path) ? 'primary.main' : 'text.primary' }}
            >
              {t(link.key)}
            </Button>
          ))}
          {user && checkRole(user, adminRoles) && (
            <Button size="large" color="inherit" onClick={() => goTo(PathEnum.Users)} sx={{ justifyContent: 'flex-start' }}>
              {t('navigation.admin')}
            </Button>
          )}
        </Stack>
      </Drawer>
    </Box>
  );
};
