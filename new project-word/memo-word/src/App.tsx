import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { AnimatePresence } from 'framer-motion';

import { MotionWrapper } from '@/components/design';
import { DashboardPage, ProfileGatewayPage } from '@/features/dashboard';
import { SettingsPage } from '@/features/settings/SettingsPage';
import { StudyPage } from '@/features/study/StudyPage';
import { SummaryPage } from '@/features/summary/SummaryPage';
import { CURRENT_PROFILE_ID_STORAGE_KEY } from '@/store/storageKeys';

function IndexRoute(): JSX.Element {
  const currentProfileId = localStorage.getItem(CURRENT_PROFILE_ID_STORAGE_KEY);
  if (!currentProfileId) {
    return <Navigate to="/profiles" replace />;
  }

  return <DashboardPage />;
}

function AnimatedRoutes(): JSX.Element {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <MotionWrapper>
              <IndexRoute />
            </MotionWrapper>
          }
        />
        <Route
          path="/profiles"
          element={
            <MotionWrapper>
              <ProfileGatewayPage />
            </MotionWrapper>
          }
        />
        <Route
          path="/study"
          element={
            <MotionWrapper>
              <StudyPage />
            </MotionWrapper>
          }
        />
        <Route
          path="/summary"
          element={
            <MotionWrapper>
              <SummaryPage />
            </MotionWrapper>
          }
        />
        <Route
          path="/settings"
          element={
            <MotionWrapper>
              <SettingsPage />
            </MotionWrapper>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App(): JSX.Element {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
