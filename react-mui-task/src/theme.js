import { createTheme } from '@mui/material/styles'

const serif = "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif"
const sans = "-apple-system, 'Helvetica Neue', Helvetica, Arial, sans-serif"

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#2c4f86' },
        secondary: { main: '#a3341f' },
        success: { main: '#2f6b45' },
        background: { default: '#f7f4ec', paper: '#fffdf8' },
        text: { primary: '#1f1d18', secondary: '#6f6a5f' },
        divider: '#d8d2c3',
      },
    },
    dark: {
      palette: {
        primary: { main: '#8fb0e8' },
        secondary: { main: '#e39a86' },
        success: { main: '#7cc49a' },
        background: { default: '#1b1a17', paper: '#24221d' },
        text: { primary: '#e9e4d8', secondary: '#9b9586' },
        divider: '#3a372f',
      },
    },
  },
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: sans,
    h1: { fontFamily: serif, fontWeight: 400, fontSize: '2.75rem', lineHeight: 1.1 },
    h2: { fontFamily: serif, fontWeight: 400, fontSize: '2rem' },
    h3: { fontFamily: serif, fontWeight: 400, fontSize: '1.375rem' },
    button: { textTransform: 'none', fontWeight: 600 },
    overline: { fontWeight: 600, letterSpacing: '0.08em' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
    },
    MuiPaper: {
      defaultProps: { variant: 'outlined' },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'inherit' },
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.vars.palette.background.default,
          borderBottom: `1px solid ${theme.vars.palette.divider}`,
        }),
      },
    },
  },
})
