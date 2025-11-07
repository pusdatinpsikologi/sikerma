import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';

export default function Actor() {
    const { staff_and_civitas } = usePage<SharedInterface>().props;
    console.log(staff_and_civitas);
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold">Actor</h1>
        </div>
    );
}
