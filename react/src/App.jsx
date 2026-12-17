import { useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppRoutes } from './routes/AppRoutes';
import { Loader } from './components/common/Loader';

export default function App() {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <AuthProvider>
        {booting && <Loader fullScreen size="lg" label="Build · Innovate · Grow" />}
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
