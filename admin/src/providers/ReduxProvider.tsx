import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from '@/redux/store';
import { logout } from '@/redux/slices/authSlice';

const AuthEventInterceptor = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    const handleUnauthorized = () => {
      store.dispatch(logout());
      // Optionnel : rediriger brutalement ici si le state auth ne suffit pas
    };

    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, []);

  return <>{children}</>;
};

export const ReduxProvider = ({ children }: { children: React.ReactNode }) => (
  <Provider store={store}>
    <AuthEventInterceptor>
      {children}
    </AuthEventInterceptor>
  </Provider>
);
