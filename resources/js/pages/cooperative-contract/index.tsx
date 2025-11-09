import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';

export default function CooperativeContract() {
    const { cooperative_contracts } = usePage<SharedInterface>().props;
    console.log(cooperative_contracts);
    return (
        <div>
            <MobileLayout>
                <div className="absolute inset-x-0 top-20 z-20 flex items-center justify-center lg:hidden">
                    <div className="flex flex-col gap-10">
                        <div>yohohohohoh</div>
                    </div>
                </div>
            </MobileLayout>
            <DesktopLayout>
                <div className="flex flex-col gap-6 px-[217px] py-10">
                    <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                        Cooperative Contract
                    </p>
                </div>
            </DesktopLayout>
        </div>
    );
}
