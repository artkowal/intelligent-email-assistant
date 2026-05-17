import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import { Box, CircularProgress, Fade, ThemeProvider } from '@mui/material';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import theme from './theme/theme.js';
import { EmailsProvider } from './context/EmailsContext.jsx';

function RouteLoader() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        bgcolor: 'background.default',
      }}
    >
      <Fade in timeout={300}>
        <CircularProgress size={40} thickness={4} sx={{ color: theme.palette.text.primary }} />
      </Fade>
    </Box>
  );
}

const App = lazy(() => import('./App.jsx'))
const PageWrapper = lazy(() => import('./components/PageWrapper.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))
const InboxPage = lazy(() => import('./pages/InboxPage.jsx'))
const EmailDetailPage = lazy(() => import('./pages/EmailDetailPage.jsx'))
const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'))

const withSuspense = (element) => <Suspense fallback={<RouteLoader />}>{element}</Suspense>

const router = createBrowserRouter([
  {
    path: '/',
    element: withSuspense(<PageWrapper><App /></PageWrapper>),
    children: [
      { index: true, element: <Navigate to="/inbox" replace /> },
      { path: 'inbox', element: withSuspense(<InboxPage />) },
      { path: 'email/:id', element: withSuspense(<EmailDetailPage />) },
      { path: 'dashboard', element: withSuspense(<DashboardPage />) },
    ],
  },
  {
    path: '*',
    element: withSuspense(<PageWrapper><NotFoundPage /></PageWrapper>),
  },
], { basename: '/intelligent-email-assistant/' });

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <EmailsProvider>
        <RouterProvider router={router} />
      </EmailsProvider>
    </ThemeProvider>
  </StrictMode>,
)
