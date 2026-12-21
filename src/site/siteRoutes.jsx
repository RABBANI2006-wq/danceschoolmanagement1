import { lazy } from 'react';
import { Route } from 'react-router-dom';

const IndexPage = lazy(() => import('./pages/IndexPage'));
const ManagementAdminDashboardPage = lazy(() => import('./pages/ManagementAdminDashboardPage'));
const ManagementIndexPage = lazy(() => import('./pages/ManagementIndexPage'));
const ManagementInstructorPanelPage = lazy(() => import('./pages/ManagementInstructorPanelPage'));
const ManagementPublicWebsitePage = lazy(() => import('./pages/ManagementPublicWebsitePage'));
const ManagementStudentPortalPage = lazy(() => import('./pages/ManagementStudentPortalPage'));
const WebsiteAboutPage = lazy(() => import('./pages/WebsiteAboutPage'));
const WebsiteContactPage = lazy(() => import('./pages/WebsiteContactPage'));
const WebsiteFaqPage = lazy(() => import('./pages/WebsiteFaqPage'));
const WebsiteForgotPasswordPage = lazy(() => import('./pages/WebsiteForgotPasswordPage'));
const WebsiteFormHandlingPage = lazy(() => import('./pages/WebsiteFormHandlingPage'));
const WebsiteHomePage = lazy(() => import('./pages/WebsiteHomePage'));
const WebsiteIndexPage = lazy(() => import('./pages/WebsiteIndexPage'));
const WebsiteLoginPage = lazy(() => import('./pages/WebsiteLoginPage'));
const WebsitePrivacyPage = lazy(() => import('./pages/WebsitePrivacyPage'));
const WebsiteSignupPage = lazy(() => import('./pages/WebsiteSignupPage'));
const WebsiteTermsPage = lazy(() => import('./pages/WebsiteTermsPage'));
const WebsiteThankYouPage = lazy(() => import('./pages/WebsiteThankYouPage'));

export const siteRoutes = [
  <Route key="/" path="/" element={<IndexPage />} />,
  <Route key="/management/admin-dashboard" path="/management/admin-dashboard" element={<ManagementAdminDashboardPage />} />,
  <Route key="/management" path="/management" element={<ManagementIndexPage />} />,
  <Route key="/management/instructor-panel" path="/management/instructor-panel" element={<ManagementInstructorPanelPage />} />,
  <Route key="/management/public-website" path="/management/public-website" element={<ManagementPublicWebsitePage />} />,
  <Route key="/management/student-portal" path="/management/student-portal" element={<ManagementStudentPortalPage />} />,
  <Route key="/website/about" path="/website/about" element={<WebsiteAboutPage />} />,
  <Route key="/website/contact" path="/website/contact" element={<WebsiteContactPage />} />,
  <Route key="/website/faq" path="/website/faq" element={<WebsiteFaqPage />} />,
  <Route key="/website/forgot-password" path="/website/forgot-password" element={<WebsiteForgotPasswordPage />} />,
  <Route key="/website/form-handling" path="/website/form-handling" element={<WebsiteFormHandlingPage />} />,
  <Route key="/website/home" path="/website/home" element={<WebsiteHomePage />} />,
  <Route key="/website" path="/website" element={<WebsiteIndexPage />} />,
  <Route key="/website/login" path="/website/login" element={<WebsiteLoginPage />} />,
  <Route key="/website/privacy" path="/website/privacy" element={<WebsitePrivacyPage />} />,
  <Route key="/website/signup" path="/website/signup" element={<WebsiteSignupPage />} />,
  <Route key="/website/terms" path="/website/terms" element={<WebsiteTermsPage />} />,
  <Route key="/website/thank-you" path="/website/thank-you" element={<WebsiteThankYouPage />} />,
];
export const sitePaths = ['/', '/management/admin-dashboard', '/management', '/management/instructor-panel', '/management/public-website', '/management/student-portal', '/website/about', '/website/contact', '/website/faq', '/website/forgot-password', '/website/form-handling', '/website/home', '/website', '/website/login', '/website/privacy', '/website/signup', '/website/terms', '/website/thank-you'];
