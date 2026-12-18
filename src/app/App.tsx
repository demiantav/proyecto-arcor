import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from '@/features/auth/AuthContext';
import { DemoDataProvider } from './DemoDataContext';
import { ErrorBoundary } from './ErrorBoundary';
import { router } from './router';

export function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <DemoDataProvider>
          <RouterProvider router={router} />
        </DemoDataProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
