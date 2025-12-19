import DesktopNavigation from "@/components/desktop-navigation";
import HeaderDesktop from "@/components/header-desktop";
import type { NotificationInterface } from "@/types";

export default function DesktopLayout({
	children,
	isUseDefaultNavigation = true,
	isDashboard = false,
	notifications,
}: {
	children: React.ReactNode;
	isUseDefaultNavigation?: boolean;
	isDashboard?: boolean;
	notifications?: NotificationInterface[] | undefined;
}) {
	return (
		<div className="hidden lg:block">
			<HeaderDesktop
				isAuthenticated={true}
				isDashboard={isDashboard}
				notifications={notifications}
			/>
			<div className="min-h-screen w-full bg-[url('/sikerma-bg-desktop.png')] bg-contain bg-no-repeat">
				{children}
				{isUseDefaultNavigation && <DesktopNavigation />}
			</div>
		</div>
	);
}
