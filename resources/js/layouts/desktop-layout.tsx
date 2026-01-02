import DesktopNavigation from "@/components/desktop-navigation";
import HeaderDesktop from "@/components/header-desktop";
import { useKeycloakAutoRefresh } from "@/hooks/use-refresh-token";
import type { SharedInterface } from "@/types";
import { usePage } from "@inertiajs/react";

export default function DesktopLayout({
	children,
	isUseDefaultNavigation = true,
}: {
	children: React.ReactNode;
	isUseDefaultNavigation?: boolean;
}) {
	const { notifications, auth } = usePage<SharedInterface>().props;
	useKeycloakAutoRefresh(auth.token);

	return (
		<div className="hidden lg:block">
			<HeaderDesktop isAuthenticated={true} notifications={notifications} />
			<div
				className="min-h-screen w-full  bg-contain bg-no-repeat"
				style={{ backgroundImage: "url('/sikerma-bg-desktop.avif')" }}
			>
				{children}
				{isUseDefaultNavigation && <DesktopNavigation />}
			</div>
		</div>
	);
}
