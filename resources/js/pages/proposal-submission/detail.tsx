import CustomButton from '@/components/custom-button';
import ProposalDetail from '@/components/proposal-detail';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import type { ProposalReview, SharedInterface } from '@/types';
import { Link, router, useForm, usePage } from '@inertiajs/react';

export default function ProposalSubmissionDetail() {
    const { proposal_submission, auth } = usePage<SharedInterface>().props;
    const { data, setData, errors, post } = useForm<ProposalReview>({
        proposal_submission_id: proposal_submission.app_id,
        status: 'Disetujui',
        notes: 'OK',
    });
    const user_role = auth.user.roles[0].name as string;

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
        <div>
            <MobileLayout>
                <div className="relative z-20 flex items-center justify-center lg:hidden">
                    <ProposalDetail
                        proposal={proposal_submission}
                        path="/cooperative-contract"
                    >
                        {user_role === 'inisiator_eksekutor' &&
                            proposal_submission.latest_status ===
                                'Menunggu Persetujuan' && (
                                <div className="flex items-center justify-center">
                                    <CustomButton
                                        text="Batalkan Pengajuan"
                                        variant="primary_ui"
                                        className="w-[230px] bg-warm-red hover:bg-warm-red"
                                    />
                                </div>
                            )}

                        {proposal_submission.latest_status === 'Disetujui' && (
                            <div className="z-50 flex items-center justify-center">
                                <Link
                                    href={`/cooperative-contract/${proposal_submission.app_id}/add`}
                                    prefetch="click"
                                >
                                    <CustomButton
                                        text="Proses Kontrak"
                                        variant="primary_ui"
                                        className="w-[230px] bg-dallas-green hover:bg-dallas-green"
                                    />
                                </Link>
                            </div>
                        )}
                    </ProposalDetail>
                </div>
            </MobileLayout>
            <DesktopLayout>
                <div className="flex flex-col gap-6 px-[217px] py-10">
                    <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                        Dashboard
                    </p>
                </div>
            </DesktopLayout>
        </div>
    );
}
