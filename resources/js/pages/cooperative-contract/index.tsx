import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';

export default function CooperativeContract() {
    const { cooperative_contracts } = usePage<SharedInterface>().props;
    console.log(cooperative_contracts);
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold">Cooperative Contract</h1>
        </div>
    );
}
