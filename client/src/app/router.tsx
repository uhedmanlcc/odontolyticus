import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { useAuth } from "@/features/auth";
import {
	CreatePatientPage,
	EditPatientPage,
	PatientDetailsPage,
	PatientsListPage,
} from "@/features/patients";
import CalendarFeature from "@/features/calendar/CalendarFeature";
import InventoryFeature from "@/features/inventory/InventoryFeature";
import StatisticsFeature from "@/features/statistics/StatisticsFeature";
import HomePage from "@/app/pages/HomePage";
import LandingPage from "@/app/pages/LandingPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import NotFoundPage from "@/app/pages/NotFoundPage";
import RegisterPage from "@/features/auth/pages/RegisterPage";

function LandingRoute() {
	const { isDemoSession, isLoading, session } = useAuth();

	if (isLoading) {
		return <p role="status">Cargando...</p>;
	}

	return session || isDemoSession ? <Navigate to={ROUTES.home} replace /> : <LandingPage />;
}

function GuestRoute() {
	const { isDemoSession, isLoading, session } = useAuth();

	if (isLoading) {
		return <p role="status">Cargando...</p>;
	}

	return session || isDemoSession ? <Navigate to={ROUTES.home} replace /> : <Outlet />;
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

	return session ? <Outlet /> : <Navigate to={ROUTES.login} replace state={{ from: location }} />;
}

export function AppRouter() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<LandingRoute />} />
				<Route element={<GuestRoute />}>
					<Route path={ROUTES.login} element={<LoginPage />} />
					<Route path={ROUTES.register} element={<RegisterPage />} />
				</Route>
				<Route path={ROUTES.home} element={<ProtectedRoute />}>
					<Route element={<HomePage />}>
						<Route index element={<Navigate to="patients" replace />} />
						<Route path="patients" element={<PatientsListPage />} />
						<Route path="patients/new" element={<CreatePatientPage />} />
						<Route path="patients/:id" element={<PatientDetailsPage />} />
						<Route path="patients/:id/edit" element={<EditPatientPage />} />
						<Route path="calendar" element={<CalendarFeature />} />
						<Route path="statistics" element={<StatisticsFeature />} />
						<Route path="inventory" element={<InventoryFeature />} />
					</Route>
				</Route>
				<Route path="*" element={<NotFoundPage />} />
			</Routes>
		</BrowserRouter>
	);
}
