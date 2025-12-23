import DesktopNavigation from "@/components/desktop-navigation";
import HeaderDesktop from "@/components/header-desktop";
import type { SharedInterface } from "@/types";
import { usePage } from "@inertiajs/react";

export default function DesktopLayout({
	children,
	isUseDefaultNavigation = true,
}: {
	children: React.ReactNode;
	isUseDefaultNavigation?: boolean;
}) {
	const { notifications } = usePage<SharedInterface>().props;
	return (
		<div className="hidden lg:block">
			<HeaderDesktop isAuthenticated={true} notifications={notifications} />
			<div className="min-h-screen w-full bg-[url('/sikerma-bg-desktop.png')] bg-contain bg-no-repeat">
				{children}
				{isUseDefaultNavigation && <DesktopNavigation />}
			</div>
		</div>
	);
}
