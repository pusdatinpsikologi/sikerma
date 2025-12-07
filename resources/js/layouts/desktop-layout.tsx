import DesktopNavigation from "@/components/desktop-navigation";
import HeaderDesktop from "@/components/header-desktop";

export default function DesktopLayout({
	children,
	isUseDefaultNavigation = true,
}: {
	children: React.ReactNode;
	isUseDefaultNavigation?: boolean;
}) {
	return (
		<div className="hidden lg:block">
			<HeaderDesktop isAuthenticated={true} />
			<div className="min-h-screen w-full bg-[url('/sikerma-bg-desktop.png')] bg-contain bg-no-repeat">
				{children}
				{isUseDefaultNavigation && <DesktopNavigation />}
			</div>
		</div>
	);
}
