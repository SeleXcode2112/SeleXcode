import { useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ContactInfoProvider } from './context/ContactInfoContext';
import { ResumeProvider } from './context/ResumeContext';
import { ThemeProvider } from './context/ThemeContext';
import { AppRoutes } from './routes/AppRoutes';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Loader } from './components/common/Loader';

export default function App() {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <ContactInfoProvider>
            <ResumeProvider>
              {booting && <Loader fullScreen size="lg" label="Build · Innovate · Grow" />}
              <ErrorBoundary>
                <AppRoutes />
              </ErrorBoundary>
            </ResumeProvider>
          </ContactInfoProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
