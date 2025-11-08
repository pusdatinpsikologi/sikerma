import MobileLayout from '@/layouts/mobile-layout';

export default function Dashboard() {
    return (
        <MobileLayout>
            <div className="absolute inset-x-0 top-20 z-20 flex items-center justify-center lg:hidden">
                <img
                    src="/sikerma-logo-colorful.svg"
                    alt="Sikerma Logo"
                    className="w-32"
                />
            </div>
        </MobileLayout>
    );
}
