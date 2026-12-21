import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { LinearProgress } from '@mui/material';
import { siteRoutes } from '../site/siteRoutes';
import Homepage from '../Pages/Homepage';
import Aboutpage from '../Pages/Aboutpage';
import Classespage from '../Pages/Classespage';
import Gallerypage from '../Pages/Gallerypage';
import Contactpage from '../Pages/Contactpage';

// Code splitting: the whole Engineering Lab (and each of its pages) is loaded on demand,
// so visitors to the public site never download it.
const LabLayout = lazy(() => import('../lab/components/LabLayout'));
const LabHome = lazy(() => import('../lab/pages/LabHome'));
const StatePage = lazy(() => import('../lab/pages/StatePage'));
const AsyncPage = lazy(() => import('../lab/pages/AsyncPage'));
const PerformancePage = lazy(() => import('../lab/pages/PerformancePage'));
const TypeScriptPage = lazy(() => import('../lab/pages/TypeScriptPage'));
const HooksPage = lazy(() => import('../lab/pages/HooksPage'));
const TopicPage = lazy(() => import('../lab/pages/TopicPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<LinearProgress />}>
        <Routes>
          {siteRoutes}
          <Route path="/home" element={<Homepage />} />
          <Route path="/about" element={<Aboutpage />} />
          <Route path="/classes" element={<Classespage />} />
          <Route path="/gallery" element={<Gallerypage />} />
          <Route path="/contact" element={<Contactpage />} />
          <Route path="/lab" element={<LabLayout />}>
            <Route index element={<LabHome />} />
            <Route path="state" element={<StatePage />} />
            <Route path="async" element={<AsyncPage />} />
            <Route path="performance" element={<PerformancePage />} />
            <Route path="typescript" element={<TypeScriptPage />} />
            <Route path="hooks" element={<HooksPage />} />
            <Route path=":topic" element={<TopicPage />} />
          </Route>
          <Route path="*" element={<Homepage />} />
        </Routes>
      </Suspense>
    </>
  );
}
