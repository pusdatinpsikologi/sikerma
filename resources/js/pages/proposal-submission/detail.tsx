import { Button } from '@/components/ui/button';
import type { ProposalReview, SharedInterface } from '@/types';
import { router, useForm, usePage } from '@inertiajs/react';

export default function ProposalSubmissionDetail() {
    const { proposal_submission } = usePage<SharedInterface>().props;

    const { data, setData, errors, post } = useForm<ProposalReview>({
        proposal_submission_id: proposal_submission.app_id,
        status: 'Disetujui',
        notes: 'OK',
    });

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post('/proposal-submission/{id}/review', {
            preserveScroll: true,
            onSuccess: () => {
                router.reload({ only: ['proposal_submission'] });
            },
        });
    }

    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold">Proposal Submission Detail</h1>
            <form onSubmit={submit}>
                <Button type="submit">Review</Button>

                <div>
                    {proposal_submission.approval_logs?.map((approval) => (
                        <div key={approval.app_id}>
                            <p>{approval.status}</p>
                            <p>{approval.notes}</p>
                        </div>
                    ))}
                </div>
            </form>
        </div>
    );
}
