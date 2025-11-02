import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';

export default function ProposalSubmissionDetail() {
    const { proposal_submission } = usePage<SharedInterface>().props;
    console.log(proposal_submission);
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold">Proposal Submission Detail</h1>
        </div>
    );
}
