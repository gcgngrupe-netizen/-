import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { AuthProvider } from './context/AuthContext.tsx';
import { DesignProvider } from './context/DesignContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <DesignProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </DesignProvider>
    </ErrorBoundary>
  </StrictMode>
);
