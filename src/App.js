import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import AppRoutes from './Routers/AppRoutes';
import ErrorBoundary from './Components/ErrorBoundary';
import EnrollmentDrawer from './Components/EnrollmentDrawer';
import { EnrollmentProvider } from './store/enrollment/EnrollmentContext';
import { useLocation } from 'react-router-dom';
import { sitePaths } from './site/siteRoutes';
import './Assets/Css/main.css';

const theme = createTheme({
  palette: {
    primary: { main: '#d81b60' },
    secondary: { main: '#5e35b1' },
    background: { default: '#faf7fb' },
    text: { primary: '#1d1530', secondary: '#5f5873' },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: '"Segoe UI", "Helvetica Neue", Roboto, Arial, sans-serif',
    h2: { fontWeight: 800, letterSpacing: '-1px' },
    h3: { fontWeight: 800, letterSpacing: '-0.5px' },
    h4: { fontWeight: 800 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 50, padding: '10px 26px' } } },
    MuiCard: { styleOverrides: { root: { boxShadow: '0 8px 30px rgba(60,20,90,.10)', transition: 'transform .25s, box-shadow .25s', '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 16px 40px rgba(60,20,90,.18)' } } } },
  },
});

export default function App() {
  const { pathname } = useLocation();
  // The converted site and management pages bring their own header, footer and CSS.
  if (sitePaths.includes(pathname.replace(/(.)\/$/, '$1'))) return <AppRoutes />;
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <EnrollmentProvider>
        <Navbar />
        <ErrorBoundary title="This page ran into a problem">
          <AppRoutes />
        </ErrorBoundary>
        <Footer />
        <EnrollmentDrawer />
      </EnrollmentProvider>
    </ThemeProvider>
  );
}
