import DesktopNavigation from '@/components/desktop-navigation';
import HeaderDesktop from '@/components/header-desktop';

export default function DesktopLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="hidden lg:block">
            <HeaderDesktop isAuthenticated={true} />

            <div className="relative">
                <div className="absolute w-full">
                    <img
                        src="/sikerma-bg-desktop.png"
                        alt="Sikerma Background Desktop"
                        className="h-auto w-full"
                    />
                </div>
            </div>
            <div className="min-h-screen">
                {children}
                <DesktopNavigation />
            </div>
        </div>
    );
}
