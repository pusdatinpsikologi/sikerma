import HeaderDesktop from '@/components/header-desktop';
import MobileNavigation from '@/components/mobile-navigation';
import type { SharedData } from '@/types';
import { usePage } from '@inertiajs/react';

export default function MobileLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { auth } = usePage<SharedData>().props;
    const { component } = usePage();
    return (
        <div className="relative lg:hidden">
            <HeaderDesktop isAuthenticated={auth.user !== null} />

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

            {/* only show mobile navigation on index page */}
            {(component.includes('index') ||
                component.includes('dashboard')) && <MobileNavigation />}
        </div>
    );
}
