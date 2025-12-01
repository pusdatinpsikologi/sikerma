import {
    formatCurrency,
    formatDate,
    formatDateWithTimezone,
} from '@/lib/utils';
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
    const [openRevisionApprovalDialog, setOpenRevisionApprovalDialog] =
        useState(false);
    const { data, setData, errors, post } = useForm<ProposalReview>({
        proposal_submission_id: proposal.app_id,
        status: '',
        notes: '',
    });

    console.log(proposal);

    const latest_pending_approval =
        proposal.pending_approvals?.length === 0
            ? proposal.approval_logs[0]
            : proposal.pending_approvals[0];
    const latest_revision_approval =
        proposal.revision_approvals?.length === 0
            ? proposal.approval_logs[0]
            : proposal.revision_approvals[0];
    const latest_approval =
        proposal.approval_logs[proposal.approval_logs.length - 1];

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
        if (proposal.latest_status === 'Ditolak') {
            return 'bg-red-pale shadow-red-card';
        }
    };

    const getTagColor = (status: string) => {
        if (status === 'Disetujui') {
            return 'bg-lime-green';
        }
        if (status === 'Menunggu Persetujuan' || status === 'Revisi') {
            return 'bg-tight-blue';
        }
        if (status === 'Ditolak') {
            return 'bg-warm-red';
        }
    };

    const onClickStatus = (status: string) => {
        if (status === 'Menunggu Persetujuan') {
            setOpenConfirmation(true);
        }
        if (status === 'Revisi') {
            setOpenRevisionApprovalDialog(true);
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

                <div className="overflow-auto px-2 py-1">
                    <div className="flex gap-2">
                        <div className="relative w-full">
                            {(proposal.latest_status === 'Revisi' ||
                                proposal.latest_status === 'Disetujui' ||
                                proposal.latest_status === 'Ditolak') && (
                                <div className="absolute -right-5 z-20 translate-y-12">
                                    <img
                                        src="/approval-arrow.svg"
                                        alt="Approval Arrow"
                                    />
                                </div>
                            )}

                            <CustomCard className="h-[120px] max-h-[120px] space-y-4 px-5 py-[15px]">
                                {/* Status: Menunggu Persetujuan */}
                                <div className="space-y-2">
                                    <button
                                        type="button"
                                        className="w-full"
                                        onClick={() => {
                                            if (user_role === 'approver') {
                                                onClickStatus(
                                                    latest_pending_approval.status,
                                                );
                                            }
                                        }}
                                    >
                                        <CustomTag
                                            classNames={`px-2 ${getTagColor(
                                                'Menunggu Persetujuan',
                                            )}`}
                                        >
                                            <p className="truncate text-[10px] font-semibold">
                                                <span className="uppercase">
                                                    menunggu
                                                </span>{' '}
                                                {proposal.pending_approvals
                                                    .length > 1 && (
                                                    <>
                                                        Ke-
                                                        {
                                                            proposal
                                                                .pending_approvals
                                                                ?.length
                                                        }
                                                    </>
                                                )}
                                            </p>
                                        </CustomTag>
                                    </button>
                                    <p className="text-[10px] font-semibold text-meteorite">
                                        {formatApprovalDate(
                                            latest_pending_approval?.created_at,
                                        )}
                                    </p>
                                </div>
                            </CustomCard>
                        </div>

                        <div
                            className={`relative w-full ${proposal.latest_status === 'Revisi' ? 'block' : 'hidden'}`}
                        >
                            {(proposal.latest_status === 'Disetujui' ||
                                proposal.latest_status === 'Ditolak') && (
                                <div className="absolute -right-5 z-20 translate-y-12">
                                    <img
                                        src="/approval-arrow.svg"
                                        alt="Approval Arrow"
                                    />
                                </div>
                            )}

                            <CustomCard className="h-[120px] max-h-[120px] space-y-4 px-5 py-[15px]">
                                {/* Status: Revisi */}
                                <div className="space-y-2">
                                    <button
                                        type="button"
                                        className="w-full"
                                        onClick={() => {
                                            onClickStatus(
                                                latest_revision_approval?.status,
                                            );
                                        }}
                                    >
                                        <CustomTag
                                            classNames={`px-2 ${getTagColor(
                                                'Revisi',
                                            )}`}
                                        >
                                            <p className="truncate text-[10px] font-semibold">
                                                <span className="uppercase">
                                                    revisi
                                                </span>{' '}
                                                Ke-
                                                {
                                                    proposal.revision_approvals
                                                        ?.length
                                                }
                                            </p>
                                        </CustomTag>
                                    </button>
                                    <p className="text-[10px] font-semibold text-meteorite">
                                        {formatApprovalDate(
                                            latest_revision_approval?.created_at,
                                        )}
                                    </p>
                                    <div>
                                        <p className="text-[10px] text-meteorite">
                                            Catatan:
                                        </p>
                                        <p className="text-[10px] text-meteorite">
                                            {latest_revision_approval?.notes}
                                        </p>
                                    </div>
                                </div>
                            </CustomCard>
                        </div>

                        <div
                            className={`w-full ${proposal.latest_status === 'Disetujui' || proposal.latest_status === 'Ditolak' ? 'block' : 'hidden'}`}
                        >
                            <CustomCard className="h-[120px] max-h-[120px] space-y-4 px-5 py-[15px]">
                                {/* Status: Disetujui or Ditolak */}
                                <div className="space-y-2">
                                    <CustomTag
                                        classNames={`px-2 ${getTagColor(
                                            proposal.latest_status,
                                        )}`}
                                    >
                                        <p className="text-center text-[10px] font-semibold uppercase">
                                            {proposal.latest_status}
                                        </p>
                                    </CustomTag>
                                    <p className="text-[10px] font-semibold text-meteorite">
                                        {formatApprovalDate(
                                            latest_approval.created_at,
                                        )}
                                    </p>
                                    <div>
                                        <p className="text-[10px] text-meteorite">
                                            Catatan:
                                        </p>
                                        <p className="text-[10px] text-meteorite">
                                            {latest_approval.notes}
                                        </p>
                                    </div>
                                </div>
                            </CustomCard>
                        </div>
                    </div>
                </div>

                {(user_role === 'approver' ||
                    proposal.latest_status === 'Menunggu Persetujuan' ||
                    proposal.latest_status === 'Revisi') && (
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
                                <div key={pic.pic_id} className="space-y-6">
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
                                            <p className="w-44 truncate text-sm font-medium">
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
                                                {pic.pic_name}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Jabatan
                                            </p>
                                            <p className="w-44 truncate text-sm font-medium">
                                                {pic.pic_occupation}
                                            </p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm text-soft-gray">
                                            Kontak PIC
                                        </p>
                                        <p className="w-44 truncate text-sm font-medium">
                                            {pic.pic_phone_number}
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
                                <CustomTextarea
                                    labelID="notes"
                                    labelName="Komentar"
                                    inputID="notes"
                                    onChangeInput={(e) =>
                                        setData('notes', e.target.value)
                                    }
                                    className="h-20"
                                />
                                <div className="space-y-4">
                                    <div className="flex w-full gap-2">
                                        <CustomButton
                                            text="Revisi"
                                            variant="primary_ui"
                                            type="submit"
                                            className="cursor-pointer bg-mist-grey text-soft-gray hover:bg-mist-grey"
                                            onClick={() =>
                                                setData('status', 'Revisi')
                                            }
                                        />
                                        <CustomButton
                                            text="Setujui"
                                            variant="primary_ui"
                                            type="submit"
                                            onClick={() =>
                                                setData('status', 'Disetujui')
                                            }
                                            className="cursor-pointer bg-blue-ui text-white-mist hover:bg-blue-ui"
                                        />
                                    </div>
                                    <CustomButton
                                        text="Tolak Pengajuan"
                                        variant="ghost"
                                        type="submit"
                                        onClick={() =>
                                            setData('status', 'Ditolak')
                                        }
                                        className="cursor-pointer text-warm-red-hover hover:text-warm-red-hover"
                                    />
                                </div>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* ============================= REVISION DIALOG ============================= */}
                <Dialog
                    open={openRevisionApprovalDialog}
                    onOpenChange={setOpenRevisionApprovalDialog}
                >
                    <DialogContent className="max-h-[550px] w-[400px] overflow-y-auto rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
                        <DialogHeader>
                            <DialogTitle
                                title="Revisi"
                                className="font-inter font-medium"
                            >
                                Revisi
                            </DialogTitle>
                            <DialogDescription hidden />
                        </DialogHeader>
                        {proposal.revision_approvals.map((approval, index) => {
                            const descIndex =
                                proposal.revision_approvals.length - 1 - index;
                            return (
                                <CustomCard
                                    key={approval.app_id}
                                    className="space-y-4"
                                >
                                    <CustomTag classNames="bg-tight-blue text-sm font-semibold w-[110px]">
                                        <span className="uppercase">
                                            Revisi
                                        </span>{' '}
                                        ke {descIndex + 1}
                                    </CustomTag>
                                    <div className="space-y-1">
                                        <p className="text-sm text-soft-gray">
                                            Tanggal:
                                        </p>
                                        <p className="text-sm font-medium text-meteorite">
                                            {formatDateWithTimezone(
                                                approval.created_at,
                                            )}
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm text-soft-gray">
                                            Catatan:
                                        </p>
                                        <p className="text-sm font-medium text-meteorite">
                                            {approval.notes}
                                        </p>
                                    </div>
                                </CustomCard>
                            );
                        })}
                    </DialogContent>
                </Dialog>

                {children}
            </div>
        </div>
    );
}
