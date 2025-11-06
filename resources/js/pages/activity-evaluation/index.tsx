import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';

export default function ActivityEvaluation() {
    const { activity_evaluations } = usePage<SharedInterface>().props;
    console.log(activity_evaluations);
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold">Activity Evaluations</h1>
        </div>
    );
}
