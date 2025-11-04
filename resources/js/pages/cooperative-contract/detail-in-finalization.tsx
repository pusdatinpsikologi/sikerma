import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';

export default function CooperativeContractDetailInFinalization() {
    const { cooperative_contract_final } = usePage<SharedInterface>().props;
    console.log(cooperative_contract_final);
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold">
                Cooperative Contract Detail in Finalization
            </h1>
        </div>
    );
}
