import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';

export default function ActorDetail() {
    const { user_detail } = usePage<SharedInterface>().props;
    console.log(user_detail);
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold">Actor Detail</h1>
        </div>
    );
}
