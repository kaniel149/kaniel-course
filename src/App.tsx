import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { AccessPage } from './components/pages/AccessPage';
import { DashboardPage } from './components/pages/DashboardPage';
import { LessonPage } from './components/pages/LessonPage';
import { CompletionPage } from './components/pages/CompletionPage';
import { ResourcesPage } from './components/pages/ResourcesPage';
import { detectLanguage } from './i18n';

function App() {
  const defaultLang = detectLanguage();

  return (
    <HashRouter>
      <Routes>
        {/* Redirect root to detected language */}
        <Route path="/" element={<Navigate to={`/${defaultLang}/login`} replace />} />

        {/* Access / Login page - no navbar */}
        <Route path="/:lang/login" element={<AccessPage />} />

        {/* Authenticated routes with navbar */}
        <Route element={<AppLayout />}>
          <Route path="/:lang/dashboard" element={<DashboardPage />} />
          <Route path="/:lang/lesson/:id" element={<LessonPage />} />
          <Route path="/:lang/complete" element={<CompletionPage />} />
          <Route path="/:lang/resources" element={<ResourcesPage />} />
        </Route>

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to={`/${defaultLang}/login`} replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
