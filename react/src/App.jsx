import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ContactInfoProvider } from './context/ContactInfoContext';
import { ResumeProvider } from './context/ResumeContext';
import { ThemeProvider } from './context/ThemeContext';
import { AppRoutes } from './routes/AppRoutes';
import { ErrorBoundary } from './components/common/ErrorBoundary';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <ContactInfoProvider>
            <ResumeProvider>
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
