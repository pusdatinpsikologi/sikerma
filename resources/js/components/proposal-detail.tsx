import { formatCurrency, formatDate } from '@/lib/utils';
import type { ProposalReview, ProposalSubmissionDetail } from '@/types';
import { Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import CustomButton from './custom-button';
import CustomCard from './custom-card';
import CustomFilePreview from './custom-file-preview';
import CustomHeader from './custom-header';
import { default as CustomTag } from './custom-tag';
import CustomTextarea from './custom-textarea';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from './ui/dialog';

export default function ProposalDetail({
    proposal,
    children,
    path,
    user_role,
}: {
    proposal: ProposalSubmissionDetail;
    children: React.ReactNode;
    path: string;
    user_role?: string;
}) {
    const [openConfirmation, setOpenConfirmation] = useState(false);
    const { data, setData, errors, post } = useForm<ProposalReview>({
        proposal_submission_id: proposal.app_id,
        status: '',
        notes: '',
    });

    console.log(proposal);

    const formatApprovalDate = (date: Date) => {
        const dateObject = new Date(date);
        const pad = (n: number) => n.toString().padStart(2, '0');
        return `${pad(dateObject.getDate())}-${pad(dateObject.getMonth() + 1)}-${dateObject.getFullYear()} ${pad(dateObject.getHours())}:${pad(dateObject.getMinutes())}`;
    };

    const getBackgroundColorCard = () => {
        if (proposal.latest_status === 'Disetujui') {
            return 'bg-green-pale shadow-green-card';
        }
        if (
            proposal.latest_status === 'Menunggu Persetujuan' ||
            proposal.latest_status === 'Revisi'
        ) {
            return 'bg-blue-pale shadow-blue-card';
        }
    };

    const getTagColor = (status: string) => {
        if (status === 'Disetujui') {
            return 'bg-lime-green';
        }
        if (status === 'Menunggu Persetujuan' || status === 'Revisi') {
            return 'bg-tight-blue';
        }
    };

    const onClickStatus = (status: string) => {
        if (status === 'Menunggu Persetujuan') {
            setOpenConfirmation(true);
        }
    };

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post('/proposal-submission/{id}/review', {
            preserveScroll: true,
            onSuccess: () => {
                setOpenConfirmation(false);
                router.reload({ only: ['proposal_submission'] });
            },
        });
    }

    return (
        <div className="absolute inset-x-0 top-10 gap-4 space-y-6 overflow-auto pb-3 font-inter">
            <CustomHeader name="Detail Pengajuan" path={path} />

            <div className="space-y-[15px] px-5">
                <div className="flex flex-wrap justify-between">
                    <div className="flex flex-col">
                        <p className="text-sm text-soft-gray">Submit:</p>
                        <p className="text-sm font-semibold">
                            {formatDate(proposal.created_at, {
                                dateStyle: 'medium',
                            })}
                        </p>
                    </div>
                    <div className="flex flex-col">
                        <p className="text-sm text-soft-gray">Tenggat:</p>
                        <p className="text-sm font-semibold">
                            {formatDate(proposal.submission_response_deadline, {
                                dateStyle: 'medium',
                            })}
                        </p>
                    </div>
                    <div className="flex flex-col">
                        <p className="text-sm text-soft-gray">ID Pengajuan:</p>
                        <p className="text-sm font-semibold">{proposal.code}</p>
                    </div>
                </div>

                <div className="space-y-3">
                    <p className="font-quicksand font-bold">Perihal</p>
                    <CustomCard
                        className={`space-y-5 font-inter ${getBackgroundColorCard()}`}
                    >
                        <CustomTag
                            classNames={`uppercase ${getTagColor(proposal.latest_status)}`}
                        >
                            <p className="text-[13px] font-bold">
                                {proposal.latest_status}
                            </p>
                        </CustomTag>
                        <div className="space-y-4">
                            <div>
                                <p className="text-sm text-soft-gray">
                                    Kerja Sama
                                </p>
                                <p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
                                    {proposal.cooperation_name}
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-10">
                                <div>
                                    <p className="text-sm text-soft-gray">
                                        Area Kerja Sama
                                    </p>
                                    <p className="font-medium text-meteorite">
                                        {proposal.cooperation_area}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-soft-gray">
                                        Aktifitas
                                    </p>
                                    <p className="font-medium text-meteorite">
                                        {proposal.cooperation_activity}
                                    </p>
                                </div>
                            </div>
                            <div>
                                <p className="text-sm text-soft-gray">
                                    Ruang Lingkup
                                </p>
                                <p className="text-meteorite">
                                    {proposal.cooperation_scope}
                                </p>
                            </div>
                        </div>
                    </CustomCard>
                </div>

                <div className="flex gap-2">
                    {proposal.approval_logs?.map((approval, index) => (
                        <div className="relative w-1/2" key={approval.app_id}>
                            {proposal.approval_logs &&
                                proposal.approval_logs?.length - 1 !==
                                    index && (
                                    <div className="absolute -right-5 z-20 translate-y-10/12">
                                        <img
                                            src="/approval-arrow.svg"
                                            alt="Approval Arrow"
                                        />
                                    </div>
                                )}

                            <CustomCard className="space-y-4 px-5 py-[15px]">
                                <div className="space-y-4">
                                    <button
                                        type="button"
                                        className="w-full"
                                        onClick={() => {
                                            if (user_role === 'approver') {
                                                onClickStatus(approval.status);
                                            }
                                        }}
                                    >
                                        <CustomTag
                                            classNames={`px-2 ${getTagColor(
                                                approval.status,
                                            )}`}
                                        >
                                            <p className="text-[10px] font-semibold">
                                                {approval.status}
                                            </p>
                                        </CustomTag>
                                    </button>
                                    <p className="text-[10px]">
                                        {formatApprovalDate(
                                            approval.created_at,
                                        )}
                                    </p>
                                </div>
                            </CustomCard>
                        </div>
                    ))}
                </div>

                {proposal.latest_status === 'Menunggu Persetujuan' && (
                    <div className="space-y-3">
                        <Link
                            href={`/proposal-submission/${proposal.app_id}/edit`}
                            prefetch="click"
                        >
                            <CustomButton
                                text="Edit Usulan"
                                type="button"
                                variant={'primary_ui'}
                                className="border border-blue-lite bg-blue-pale font-semibold text-blue-ui hover:bg-blue-pale"
                            />
                        </Link>
                    </div>
                )}

                <div className="space-y-3">
                    <p className="font-quicksand font-bold">Mitra</p>
                    <CustomCard className="space-y-4">
                        <div className="space-y-2">
                            <p className="text-sm text-soft-gray">Nama Mitra</p>
                            <p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
                                {proposal.partners?.[0].partner_name}
                            </p>
                        </div>
                        <div className="flex flex-col gap-4">
                            {proposal.partners?.map((pic) => (
                                <div key={pic.app_id} className="space-y-6">
                                    <div className="grid grid-cols-2">
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Jenis Mitra
                                            </p>
                                            <p className="text-sm font-medium">
                                                {pic.partner_type}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Email
                                            </p>
                                            <p className="w-32 truncate text-sm font-medium">
                                                {pic.email}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2">
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Mitra PIC
                                            </p>
                                            <p className="text-sm font-medium">
                                                {pic.name}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Jabatan
                                            </p>
                                            <p className="w-44 truncate text-sm font-medium">
                                                {pic.occupation}
                                            </p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm text-soft-gray">
                                            Kontak PIC
                                        </p>
                                        <p className="w-44 truncate text-sm font-medium">
                                            {pic.phone_number}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CustomCard>
                </div>

                <div className="space-y-3">
                    <p className="font-quicksand font-bold">
                        Rencana Pelaksanaan
                    </p>

                    <CustomCard className="space-y-4">
                        <div className="space-y-2">
                            <p className="text-sm text-soft-gray">
                                Nilai Kerja Sama
                            </p>
                            <p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
                                {formatCurrency(
                                    proposal.cooperation_value as number,
                                )}
                            </p>
                        </div>
                        <div className="grid grid-cols-2">
                            <div>
                                <p className="text-sm text-soft-gray">
                                    Jenis Pendanaan
                                </p>
                                <p className="w-44 truncate text-sm font-medium">
                                    {proposal.funding_type}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-soft-gray">
                                    Periode
                                </p>
                                <p className="w-44 truncate text-sm font-medium">
                                    {`${proposal.cooperation_period_in_numeric} ${proposal.cooperation_period_in_text}`}
                                </p>
                            </div>
                        </div>
                        <CustomFilePreview>
                            <div>
                                <p className="text-sm text-soft-gray">
                                    Dokumen Pengajuan Kerja Sama
                                </p>
                                <p className="text-meteorite">
                                    {proposal.documents?.name}
                                </p>
                            </div>
                        </CustomFilePreview>

                        {proposal.draft_contract !== null && (
                            <CustomFilePreview>
                                <div className="flex flex-wrap justify-between gap-3">
                                    <div>
                                        <p className="text-sm text-soft-gray">
                                            Draft Kontrak
                                        </p>
                                        <p className="text-meteorite">
                                            {proposal.draft_contract?.name}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-soft-gray">
                                            Jenis Kontrak
                                        </p>
                                        <p className="w-44 truncate text-sm font-medium">
                                            {proposal.contract_type}
                                        </p>
                                    </div>
                                </div>
                            </CustomFilePreview>
                        )}

                        {proposal.attachment?.map((attachment: string) => {
                            return (
                                <CustomFilePreview key={attachment}>
                                    <div>
                                        <p className="text-sm text-soft-gray">
                                            Lampiran
                                        </p>
                                        <p className="text-meteorite">
                                            {/* {attachment.name} */}
                                        </p>
                                    </div>
                                </CustomFilePreview>
                            );
                        })}
                    </CustomCard>
                </div>

                {/* ============================= APPROVAL DIALOG ============================= */}
                <Dialog
                    open={openConfirmation}
                    onOpenChange={setOpenConfirmation}
                >
                    <DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
                        <DialogHeader hidden>
                            <DialogTitle hidden />
                            <DialogDescription hidden />
                        </DialogHeader>
                        <form onSubmit={submit}>
                            <div className="space-y-8">
                                {/* <div className="flex flex-col items-center justify-center">
                                    <img
                                        src="/warning-dialog.svg"
                                        alt="Warning Confirmation Icon"
                                    />
                                    <p className="text-center font-medium text-meteorite">
                                        Batalkan Pengajuan Proposal Kerja Sama
                                        ini?
                                    </p>
                                </div> */}
                                <CustomTextarea
                                    labelID="notes"
                                    labelName="Catatan"
                                    inputID="notes"
                                    onChangeInput={(e) =>
                                        setData('notes', e.target.value)
                                    }
                                />
                                <div className="flex w-full gap-2">
                                    <CustomButton
                                        text="Ya, Batalkan"
                                        variant="primary_ui"
                                        type="button"
                                        className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
                                        onClick={() =>
                                            setOpenConfirmation(false)
                                        }
                                    />
                                    <CustomButton
                                        text="Setujui"
                                        variant="primary_ui"
                                        type="submit"
                                        onClick={() =>
                                            setData('status', 'Disetujui')
                                        }
                                        className="bg-yellow-golden text-white-mist hover:bg-yellow-golden"
                                    />
                                </div>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>

                {children}
            </div>
        </div>
    );
}
