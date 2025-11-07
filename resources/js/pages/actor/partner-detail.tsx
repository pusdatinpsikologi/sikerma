import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';

export default function ActorPartnerDetail() {
    const { partner } = usePage<SharedInterface>().props;
    console.log(partner);
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold">Actor Partner Detail</h1>
        </div>
    );
}
