import { RouterProvider, createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import { store, type RootState } from './store/index';
import Menu from './components/Menu';
import Login from './pages/Login';
import Home from './pages/Home';
import Reports from './pages/Reports';
import ErrorPage from './pages/Error';
import './App.css';

// Componente para rutas protegidas
const ProtectedLayout = () => {
  return (
    <>
      <Menu />
      <Outlet />
    </>
  );
};

// Componente para verificar autenticación
const AuthWrapper = ({ children }: { children: React.ReactNode }) => {
  const userData = useSelector((state: RootState) => state.authenticator);
  return userData.isAutenticated ? <>{children}</> : <Navigate to="/" replace />;
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <Login />,
  },
  {
    path: '/',
    element: (
      <AuthWrapper>
        <ProtectedLayout />
      </AuthWrapper>
    ),
    children: [
      {
        path: 'home',
        element: <Home />,
      },
      {
        path: 'reports',
        element: <Reports />,
      },
    ],
  },
  {
    path: '*',
    element: <ErrorPage />, 
  },
], {
  future: {
    v7_relativeSplatPath: true,
    v7_fetcherPersist: true,
  }
});

// Necesitamos un wrapper para usar useSelector fuera del Provider
function AppContent() {
  return <RouterProvider router={router} />;
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;