import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import { AuthProvider } from "./auth/AuthProvider";
import { useAuth } from "./auth/useAuth";
import HomePage from "./pages/HomePage";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import RegisterPage from "./pages/RegisterPage";

function LandingRoute() {
  const { isDemoSession, isLoading, session } = useAuth();

  if (isLoading) {
    return <p role="status">Cargando...</p>;
  }

  return session || isDemoSession ? <Navigate to="/home" replace /> : <LandingPage />;
}

function GuestRoute() {
  const { isDemoSession, isLoading, session } = useAuth();

  if (isLoading) {
    return <p role="status">Cargando...</p>;
  }

  return session || isDemoSession ? <Navigate to="/home" replace /> : <Outlet />;
}

function ProtectedRoute() {
  const { initializationError, isConfigured, isDemoSession, isLoading, session } = useAuth();
  const location = useLocation();

  if (isDemoSession) {
    return <Outlet />;
  }

  if (!isConfigured) {
    return (
      <main>
        <p role="alert">
          Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY para habilitar la autenticación.
        </p>
      </main>
    );
  }

  if (isLoading) {
    return <p role="status">Cargando...</p>;
  }

  if (initializationError) {
    return <p role="alert">No se pudo verificar la sesión: {initializationError}</p>;
  }

  return session ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingRoute />} />
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>
          <Route element={<ProtectedRoute />}>
            <Route path="/home" element={<HomePage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
