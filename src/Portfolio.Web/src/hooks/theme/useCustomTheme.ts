import { alpha, createTheme } from '@mui/material/styles';
import { useRootSelector } from '@store';

const serif = '"Newsreader", Georgia, "Times New Roman", serif';
const sans = '"Source Sans 3", "Segoe UI", sans-serif';

export const useCustomTheme = () => {
  const themeMode = useRootSelector((state) => state.app.theme.themeMode);
  const isDark = themeMode === 'dark';
  const ink = isDark ? '#f3eee6' : '#1c1916';
  const paper = isDark ? '#1c1916' : '#f3efe6';
  const primary = isDark ? '#e4b197' : '#8c3b2a';

  return createTheme({
    palette: {
      mode: themeMode,
      primary: {
        main: primary,
        light: isDark ? '#f0d2c2' : '#a85a46',
        dark: isDark ? '#c4846a' : '#6d2c1f',
        contrastText: isDark ? '#1c1916' : '#faf7f1',
      },
      secondary: {
        main: isDark ? '#c4b8aa' : '#5c564c',
        light: isDark ? '#e6ddd2' : '#8a8278',
        dark: isDark ? '#8d8276' : '#3d3832',
      },
      background: {
        default: paper,
        paper: isDark ? '#26221e' : '#faf7f1',
      },
      text: {
        primary: ink,
        secondary: isDark ? '#c4b8aa' : '#5c564c',
      },
      divider: alpha(ink, isDark ? 0.16 : 0.14),
      success: { main: isDark ? '#8faf86' : '#3f6b45' },
      warning: { main: '#a16207' },
      error: { main: '#9f2d2d' },
    },
    shape: { borderRadius: 2 },
    typography: {
      fontFamily: sans,
      h1: { fontFamily: serif, fontWeight: 500, letterSpacing: '-0.02em' },
      h2: { fontFamily: serif, fontWeight: 500, letterSpacing: '-0.02em' },
      h3: { fontFamily: serif, fontWeight: 500, letterSpacing: '-0.02em' },
      h4: { fontFamily: serif, fontWeight: 500 },
      h5: { fontFamily: serif, fontWeight: 500 },
      h6: { fontFamily: serif, fontWeight: 500 },
      button: { fontFamily: sans, fontWeight: 600, letterSpacing: 0, textTransform: 'none' },
    },
    shadows: ['none', ...Array(24).fill('none')] as ReturnType<typeof createTheme>['shadows'],
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: paper,
            backgroundImage: 'none',
          },
          '*::selection': { backgroundColor: alpha(primary, 0.22) },
          '.MuiDataGrid-root': { borderRadius: '2px !important', borderColor: `${alpha(ink, 0.16)} !important` },
          '.MuiDataGrid-columnHeaders': { backgroundColor: isDark ? alpha('#f3eee6', 0.04) : '#efeae1' },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { minHeight: 36, borderRadius: 2, paddingInline: 14, textTransform: 'none' },
          contained: { boxShadow: 'none' },
        },
      },
      MuiIconButton: { styleOverrides: { root: { borderRadius: 2 } } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none', borderRadius: 2 } } },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            border: '1px solid',
            borderColor: alpha(ink, isDark ? 0.16 : 0.14),
            borderRadius: 2,
            boxShadow: 'none',
          },
        },
      },
      MuiDialog: { styleOverrides: { paper: { borderRadius: 2 } } },
      MuiTextField: { defaultProps: { variant: 'outlined' } },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 2,
            backgroundColor: isDark ? alpha('#f3eee6', 0.03) : '#faf7f1',
          },
        },
      },
      MuiChip: { styleOverrides: { root: { borderRadius: 2, fontWeight: 500 } } },
      MuiTooltip: { styleOverrides: { tooltip: { borderRadius: 2, fontSize: '0.75rem', padding: '7px 10px' } } },
      MuiTableCell: { styleOverrides: { head: { fontWeight: 600, backgroundColor: isDark ? alpha('#f3eee6', 0.04) : '#efeae1' } } },
    },
  });
};
