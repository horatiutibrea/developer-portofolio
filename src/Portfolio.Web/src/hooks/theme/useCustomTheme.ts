import { alpha, createTheme } from '@mui/material/styles';
import { useRootSelector } from '@store';

const display = '"Sora", "Segoe UI", sans-serif';
const sans = '"Manrope", "Segoe UI", sans-serif';

export const useCustomTheme = () => {
  const themeMode = useRootSelector((state) => state.app.theme.themeMode);
  const isDark = themeMode === 'dark';
  const ink = isDark ? '#e9eef6' : '#0c1628';
  const paper = isDark ? '#070d18' : '#f4f7fb';
  const primary = isDark ? '#0196ea' : '#0178c4';
  const copper = isDark ? '#d98a4e' : '#b5642c';

  return createTheme({
    palette: {
      mode: themeMode,
      primary: {
        main: primary,
        light: isDark ? '#7fb9e6' : '#18a6f5',
        dark: isDark ? '#0178c4' : '#015a94',
        contrastText: '#ffffff',
      },
      secondary: {
        main: copper,
        light: isDark ? '#e0a36f' : '#d98a4e',
        dark: isDark ? '#b5642c' : '#8d4a1c',
        contrastText: isDark ? '#070d18' : '#ffffff',
      },
      background: {
        default: paper,
        paper: isDark ? '#0e1829' : '#ffffff',
      },
      text: {
        primary: ink,
        secondary: isDark ? '#9aabc4' : '#4a5d78',
      },
      divider: isDark ? '#1f3150' : alpha('#0c1628', 0.12),
      success: { main: '#3fb67a' },
      warning: { main: '#ffc533' },
      error: { main: '#e8607a' },
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: sans,
      h1: { fontFamily: display, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.08 },
      h2: { fontFamily: display, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.12 },
      h3: { fontFamily: display, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.15 },
      h4: { fontFamily: display, fontWeight: 600, letterSpacing: '-0.02em' },
      h5: { fontFamily: display, fontWeight: 600, letterSpacing: '-0.02em' },
      h6: { fontFamily: display, fontWeight: 600, letterSpacing: '-0.02em' },
      button: { fontFamily: sans, fontWeight: 600, letterSpacing: 0, textTransform: 'none' },
    },
    shadows: [
      'none',
      isDark ? '0 1px 2px rgba(0,0,0,.4)' : '0 1px 2px rgba(12,22,40,.06)',
      isDark ? '0 12px 32px rgba(0,0,0,.45)' : '0 12px 32px rgba(12,22,40,.08)',
      ...Array(22).fill(isDark ? '0 18px 44px rgba(0,0,0,.5)' : '0 18px 44px rgba(12,22,40,.1)'),
    ] as ReturnType<typeof createTheme>['shadows'],
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: paper,
            backgroundImage: [
              isDark
                ? 'radial-gradient(ellipse 48% 36% at 100% -10%, rgba(1,150,234,.22), transparent 62%)'
                : 'radial-gradient(ellipse 48% 36% at 100% -10%, rgba(1,150,234,.16), transparent 60%)',
              isDark
                ? 'radial-gradient(ellipse 34% 28% at -8% 8%, rgba(217,138,78,.16), transparent 58%)'
                : 'radial-gradient(ellipse 34% 28% at -8% 8%, rgba(217,138,78,.14), transparent 58%)',
            ].join(', '),
          },
          '*::selection': { backgroundColor: alpha(primary, 0.28) },
          '.MuiDataGrid-root': { borderRadius: '12px !important', borderColor: `${isDark ? '#1f3150' : alpha(ink, 0.14)} !important` },
          '.MuiDataGrid-columnHeaders': { backgroundColor: isDark ? '#13223a' : '#e8eef6' },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { minHeight: 40, borderRadius: 12, paddingInline: 16, textTransform: 'none' },
          contained: { boxShadow: '0 8px 18px rgba(1,150,234,.28)' },
        },
      },
      MuiIconButton: { styleOverrides: { root: { borderRadius: 12 } } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none', borderRadius: 16 } } },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            border: '1px solid',
            borderColor: isDark ? '#1f3150' : alpha(ink, 0.12),
            borderRadius: 16,
            backgroundColor: isDark ? '#0e1829' : '#ffffff',
            boxShadow: isDark ? 'none' : '0 10px 28px rgba(12,22,40,.06)',
          },
        },
      },
      MuiDialog: { styleOverrides: { paper: { borderRadius: 2 } } },
      MuiTextField: { defaultProps: { variant: 'outlined' } },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            backgroundColor: isDark ? '#13223a' : '#ffffff',
          },
        },
      },
      MuiChip: { styleOverrides: { root: { borderRadius: 999, fontWeight: 600 } } },
      MuiTooltip: { styleOverrides: { tooltip: { borderRadius: 2, fontSize: '0.75rem', padding: '7px 10px' } } },
      MuiTableCell: { styleOverrides: { head: { fontWeight: 600, backgroundColor: isDark ? '#13223a' : '#e8eef6' } } },
    },
  });
};
