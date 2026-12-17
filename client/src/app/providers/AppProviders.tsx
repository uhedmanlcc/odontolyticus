import type { ReactNode } from "react";
import { AuthProvider } from "@/app/providers/AuthProvider";
import { QueryProvider } from "@/app/providers/QueryProvider";
import { ToastProvider } from "@/app/providers/ToastProvider";

export function AppProviders({ children }: { children: ReactNode }) {
	return (
		<QueryProvider>
			<ToastProvider>
				<AuthProvider>{children}</AuthProvider>
			</ToastProvider>
		</QueryProvider>
	);
}
