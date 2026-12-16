import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import { AuthProvider } from "@/auth/AuthProvider";
import { useAuth } from "@/auth/useAuth";
import CalendarFeature from "@/pages/features/calendar/CalendarFeature";
import InventoryFeature from "@/pages/features/inventory/InventoryFeature";
import PatientsFeature from "@/pages/features/patients/PatientsFeature";
import ViewPatientForm from "@/pages/features/patients/ViewPatientForm";
import CreatePatientForm from "@/pages/features/patients/CreatePatientForm";
import StatisticsFeature from "@/pages/features/statistics/StatisticsFeature";
import HomePage from "@/pages/HomePage";
import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import NotFoundPage from "@/pages/NotFoundPage";
import RegisterPage from "@/pages/RegisterPage";
import { ToastProvider } from "./providers/ToastProvider";
import EditPatientForm from "./pages/features/patients/EditPatientForm";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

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
					Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY para habilitar la
					autenticación.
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

	return session ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />;
}

const queryClient = new QueryClient();

function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<BrowserRouter>
				<ToastProvider>
					<AuthProvider>
						<Routes>
							<Route path="/" element={<LandingRoute />} />
							<Route element={<GuestRoute />}>
								<Route path="/login" element={<LoginPage />} />
								<Route path="/register" element={<RegisterPage />} />
							</Route>
							<Route element={<ProtectedRoute />}>
								<Route path="/home" element={<HomePage />}>
									<Route index element={<Navigate to="patients" replace />} />
									<Route path="patients" element={<PatientsFeature />} />
									<Route path="patients/:id" element={<ViewPatientForm />} />
									<Route path="patients/:id/edit" element={<EditPatientForm />} />
									<Route path="patients/new" element={<CreatePatientForm />} />
									<Route path="calendar" element={<CalendarFeature />} />
									<Route path="statistics" element={<StatisticsFeature />} />
									<Route path="inventory" element={<InventoryFeature />} />
								</Route>
							</Route>
							<Route path="*" element={<NotFoundPage />} />
						</Routes>
					</AuthProvider>
				</ToastProvider>
			</BrowserRouter>
		</QueryClientProvider>
	);
}

export default App;
