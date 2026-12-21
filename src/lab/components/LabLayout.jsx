import { Suspense } from 'react';
import { Link as RouterLink, Outlet, useLocation } from 'react-router-dom';
import { Box, Container, LinearProgress, Tab, Tabs } from '@mui/material';
import PageHero from '../../Components/PageHero';
import ErrorBoundary from '../../Components/ErrorBoundary';
import { topics } from '../topics';
import studio from '../../Assets/Images/studio.jpg';

export const labTabs = [
  { label: 'Overview', to: '/lab' },
  { label: 'State Management', to: '/lab/state' },
  { label: 'Async JavaScript', to: '/lab/async' },
  { label: 'Errors & Performance', to: '/lab/performance' },
  { label: 'TypeScript', to: '/lab/typescript' },
  { label: '16 React Hooks', to: '/lab/hooks' },
  ...Object.entries(topics).map(([key, t]) => ({ label: t.label, to: `/lab/${key}` })),
];

export default function LabLayout() {
  const { pathname } = useLocation();
  const current = labTabs.find((t) => t.to === pathname)?.to ?? false;

  return (
    <>
      <PageHero title="Engineering Lab" subtitle="Live, interactive demos of the concepts behind this app" image={studio} />
      <Box sx={{ position: 'sticky', top: 64, zIndex: 10, bgcolor: '#fff', borderBottom: '1px solid #eee' }}>
        <Container>
          <Tabs value={current} variant="scrollable" scrollButtons="auto" allowScrollButtonsMobile aria-label="Lab sections">
            {labTabs.map((t) => (
              <Tab key={t.to} value={t.to} label={t.label} component={RouterLink} to={t.to} sx={{ fontWeight: 700 }} />
            ))}
          </Tabs>
        </Container>
      </Box>
      <Container sx={{ py: { xs: 5, md: 8 } }}>
        {/* Each page is its own lazy chunk, so Suspense shows a loader while it downloads. */}
        <ErrorBoundary title="This lab page failed to load">
          <Suspense fallback={<LinearProgress />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </Container>
    </>
  );
}
