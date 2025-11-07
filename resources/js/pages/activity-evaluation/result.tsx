import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';

export default function ActivityEvaluationResult() {
    const { activity_evaluation_result } = usePage<SharedInterface>().props;
    console.log(activity_evaluation_result);
    return (
        <div>
            <h1>Activity Evaluation Result</h1>
        </div>
    );
}
