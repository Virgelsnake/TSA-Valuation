import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { HierarchyNavigator } from './components/HierarchyNavigator';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#094179',
      light: '#0c4d8f',
      dark: '#073563',
    },
    secondary: {
      main: '#B6991E',
      light: '#c9aa22',
      dark: '#a38a1b',
    },
    background: {
      default: '#094179',
      paper: '#0c4d8f',
    },
    text: {
      primary: '#FFFFFF',
      secondary: 'rgba(255,255,255,0.7)',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#094179',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: '#B6991E',
          },
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <HierarchyNavigator />
    </ThemeProvider>
  );
}

export default App;
