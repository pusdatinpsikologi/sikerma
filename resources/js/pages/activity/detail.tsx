import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';

export default function ActivityDetail() {
    const { activity } = usePage<SharedInterface>().props;
    console.log(activity);
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold">Activity Detail</h1>
        </div>
    );
}
