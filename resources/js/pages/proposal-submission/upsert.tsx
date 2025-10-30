import ProposalSubmissionForm from '@/components/proposal-submission-form';

export default function UpsertProposalSubmission() {
    return (
        <div className="flex flex-col items-center justify-center py-10">
            <h1 className="text-3xl font-bold">Upsert Proposal Submission</h1>

            <ProposalSubmissionForm />
        </div>
    );
}
