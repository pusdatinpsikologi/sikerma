import CustomButton from '@/components/custom-button';
import ProposalDetail from '@/components/proposal-detail';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import type { ProposalReview, SharedInterface } from '@/types';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function ProposalSubmissionDetail() {
    const { proposal_submission, auth } = usePage<SharedInterface>().props;
    const [openConfirmation, setOpenConfirmation] = useState(false);
    const { data, setData, errors, post } = useForm<ProposalReview>({
        proposal_submission_id: proposal_submission.app_id,
        status: 'Disetujui',
        notes: 'OK',
    });

    const user_role = auth.user.roles[0].name as string;
    console.log(user_role);

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post('/proposal-submission/{id}/review', {
            preserveScroll: true,
            onSuccess: () => {
                router.reload({ only: ['proposal_submission'] });
            },
        });
    }

    const cancelProposal = () => {
        router.post('/proposal-submission/{id}/cancel', {
            app_id: proposal_submission.app_id,
        });
    };

    return (
        <div>
            <MobileLayout>
                <div className="relative z-20 flex items-center justify-center lg:hidden">
                    <ProposalDetail
                        proposal={proposal_submission}
                        path="/cooperative-contract?tab=proposal"
                    >
                        {user_role === 'inisiator_eksekutor' &&
                            proposal_submission.latest_status ===
                                'Menunggu Persetujuan' && (
                                <div className="flex items-center justify-center">
                                    <CustomButton
                                        text="Batalkan Pengajuan"
                                        variant="primary_ui"
                                        className="w-[230px] bg-warm-red hover:bg-warm-red"
                                        onClick={() =>
                                            setOpenConfirmation(true)
                                        }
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
                    {/* ============================= CANCEL CONFIRMATION DIALOG ============================= */}
                    <Dialog
                        open={openConfirmation}
                        onOpenChange={setOpenConfirmation}
                    >
                        <DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
                            <DialogHeader hidden>
                                <DialogTitle hidden />
                                <DialogDescription hidden />
                            </DialogHeader>
                            <div className="space-y-8">
                                <div className="flex flex-col items-center justify-center">
                                    <img
                                        src="/warning-dialog.svg"
                                        alt="Warning Confirmation Icon"
                                    />
                                    <p className="text-center font-medium text-meteorite">
                                        Batalkan Pengajuan Proposal Kerja Sama
                                        ini?
                                    </p>
                                </div>
                                <div className="flex w-full gap-2">
                                    <CustomButton
                                        text="Ya, Batalkan"
                                        variant="primary_ui"
                                        type="button"
                                        className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
                                        onClick={cancelProposal}
                                    />
                                    <CustomButton
                                        text="Tidak, Lanjutkan"
                                        variant="primary_ui"
                                        type="button"
                                        onClick={() =>
                                            setOpenConfirmation(false)
                                        }
                                        className="bg-yellow-golden text-white-mist hover:bg-yellow-golden"
                                    />
                                </div>
                            </div>
                        </DialogContent>
                    </Dialog>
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
