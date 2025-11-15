import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';

export default function Activities() {
    const { activities } = usePage<SharedInterface>().props;
    console.log(activities);
    return (
        // <div className="flex flex-col items-center justify-center">
        //     <h1 className="text-3xl font-bold">List of Activities</h1>

        //     {activities.map((activity) => {
        //         return (
        //             <div key={activity.activities.app_id}>
        //                 <h2 className="text-2xl font-bold">
        //                     {activity.activities.name}
        //                 </h2>
        //                 <p className="text-xl">
        //                     {new Date(
        //                         `${activity.activities.end_date}Z`,
        //                     ).toLocaleDateString()}
        //                 </p>
        //             </div>
        //         );
        //     })}
        // </div>
        <div>
            <MobileLayout>
                <div className="absolute inset-x-0 top-20 z-20 flex items-center justify-center lg:hidden">
                    <div className="flex flex-col gap-10">
                        <div>
                            <img
                                src="/sikerma-logo-colorful.svg"
                                alt="Sikerma Logo"
                                className="w-32"
                            />
                        </div>
                        <div>yohohohohoh</div>
                    </div>
                </div>
            </MobileLayout>
            <DesktopLayout>
                <div className="flex flex-col gap-6 px-[217px] py-10">
                    <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                        Kegiatan
                    </p>
                </div>
            </DesktopLayout>
        </div>
    );
}
