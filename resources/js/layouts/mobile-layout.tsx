import HeaderDesktop from '@/components/header-desktop';
import MobileNavigation from '@/components/mobile-navigation';

export default function MobileLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="relative lg:hidden">
            <HeaderDesktop isAuthenticated={true} />

            <div className="absolute">
                <img
                    src="/sikerma-bg-top.png"
                    alt="Sikerma Background Top"
                    width="100%"
                    className="h-auto lg:hidden"
                />
            </div>
            <div className="absolute top-[85px] right-0">
                <img
                    src="/sikerma-bg-bottom.png"
                    alt="Sikerma Background Top"
                    width="100%"
                    className="h-auto lg:hidden"
                />
            </div>
            {children}
            <MobileNavigation />
        </div>
    );
}
