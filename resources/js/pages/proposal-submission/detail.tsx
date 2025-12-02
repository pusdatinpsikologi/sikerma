import CustomBreadcrumbDesktop from '@/components/custom-breadcrumb-desktop';
import CustomButton from '@/components/custom-button';
import CustomCard from '@/components/custom-card';
import CustomFilePreview from '@/components/custom-file-preview';
import CustomTag from '@/components/custom-tag';
import CustomTextarea from '@/components/custom-textarea';
import FormSection from '@/components/form-section';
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
import {
    formatCurrency,
    formatDate,
    formatDateWithTimezone,
} from '@/lib/utils';
import type { ProposalReview, SharedInterface } from '@/types';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function ProposalSubmissionDetail() {
    const { proposal_submission, auth } = usePage<SharedInterface>().props;
    const [openConfirmation, setOpenConfirmation] = useState(false);
    const [openApprovalDialog, setOpenApprovalDialog] = useState(false);
    const user_role = auth.user.roles[0].name as string;
    console.log(proposal_submission);

    const { setData, errors, post } = useForm<ProposalReview>({
        proposal_submission_id: proposal_submission.app_id,
        status: '',
        notes: '',
    });

    const cancelProposal = () => {
        router.post('/proposal-submission/{id}/cancel', {
            app_id: proposal_submission.app_id,
        });
    };

    const getBackgroundColorCard = () => {
        if (proposal_submission.latest_status === 'Disetujui') {
            return 'bg-green-pale shadow-green-card';
        }
        if (
            proposal_submission.latest_status === 'Menunggu Persetujuan' ||
            proposal_submission.latest_status === 'Revisi'
        ) {
            return 'bg-blue-pale shadow-blue-card';
        }
        if (proposal_submission.latest_status === 'Ditolak') {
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
            return 'bg-warm-red-hover';
        }
    };

    const getLabelStatusColor = (status: string) => {
        if (status === 'Disetujui') {
            return 'text-dallas-green';
        }
        if (status === 'Ditolak') {
            return 'text-warm-red';
        }
    };

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post('/proposal-submission/{id}/review', {
            preserveScroll: true,
            onSuccess: () => {
                setOpenApprovalDialog(false);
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
                        path="/cooperative-contract?tab=proposal"
                        user_role={user_role}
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

                        {proposal_submission.latest_status === 'Disetujui' &&
                            !proposal_submission.is_have_contract && (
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
                <div className="flex flex-col gap-8 px-[180px] py-10">
                    <div>
                        <CustomBreadcrumbDesktop
                            text="Kerja Sama"
                            className="text-blue-process"
                            href="/cooperative-contract"
                        />
                        <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                            {proposal_submission.cooperation_name}
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex gap-20">
                            <div>
                                <p className="text-sm text-soft-gray">
                                    Submit:
                                </p>
                                <p className="text-sm font-semibold">
                                    {formatDate(
                                        proposal_submission.created_at,
                                        { dateStyle: 'medium' },
                                    )}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-soft-gray">
                                    Tenggat:
                                </p>
                                <p className="text-sm font-semibold">
                                    {formatDate(
                                        proposal_submission.submission_response_deadline,
                                        { dateStyle: 'medium' },
                                    )}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-soft-gray">
                                    ID Pengajuan:
                                </p>
                                <p className="text-sm font-semibold">
                                    {proposal_submission.code}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <CustomCard
                                className={`h-[350px] max-h-[350px] w-full space-y-5 font-inter ${getBackgroundColorCard()}`}
                            >
                                <CustomTag
                                    classNames={`uppercase ${getTagColor(proposal_submission.latest_status)}`}
                                >
                                    <p className="text-[13px] font-bold">
                                        {proposal_submission.latest_status}
                                    </p>
                                </CustomTag>
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm text-soft-gray">
                                            Kerja Sama
                                        </p>
                                        <p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
                                            {
                                                proposal_submission.cooperation_name
                                            }
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap gap-10">
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Area Kerja Sama
                                            </p>
                                            <p className="text-sm font-medium text-meteorite">
                                                {
                                                    proposal_submission.cooperation_area
                                                }
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Aktifitas
                                            </p>
                                            <p className="text-sm font-medium text-meteorite">
                                                {
                                                    proposal_submission.cooperation_activity
                                                }
                                            </p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm text-soft-gray">
                                            Ruang Lingkup
                                        </p>
                                        <p className="text-sm text-meteorite">
                                            {
                                                proposal_submission.cooperation_scope
                                            }
                                        </p>
                                    </div>
                                </div>
                            </CustomCard>
                            <CustomCard className="h-[350px] max-h-[350px] w-full space-y-5 font-inter">
                                <FormSection name="Status" className="px-0" />

                                <div
                                    className={`space-y-4 ${proposal_submission.approval_logs.length > 4 && 'max-h-[250px] overflow-auto'}`}
                                >
                                    {proposal_submission?.approval_logs?.map(
                                        (log, index: number) => {
                                            return (
                                                <div
                                                    key={log.app_id}
                                                    className="flex gap-6"
                                                >
                                                    <div className="relative">
                                                        <div className="absolute top-2 left-1 h-2 w-2 rounded-full bg-dot" />
                                                        <div
                                                            className={`absolute top-5 left-[7px] border-l-1 border-divider ${index === proposal_submission?.approval_logs?.length - 1 ? 'h-0' : 'h-28'}`}
                                                        />
                                                    </div>
                                                    <div className="space-y-4">
                                                        <div className="space-y-4">
                                                            <div>
                                                                <p
                                                                    className={`font-semibold ${getLabelStatusColor(log.status)}`}
                                                                >
                                                                    {log.status}
                                                                </p>
                                                                <p className="text-sm font-medium text-grey-secondary">
                                                                    Tgl:{' '}
                                                                    {formatDateWithTimezone(
                                                                        log.created_at,
                                                                    )}
                                                                </p>
                                                                {log.status ===
                                                                    'Revisi' ||
                                                                    (log.status ===
                                                                        'Ditolak' && (
                                                                        <p className="text-sm font-medium text-grey-secondary">
                                                                            Catatan:{' '}
                                                                            {
                                                                                log.notes
                                                                            }
                                                                        </p>
                                                                    ))}
                                                            </div>
                                                            {((auth.user
                                                                .roles[0]
                                                                .name ===
                                                                'approver' &&
                                                                index ===
                                                                    proposal_submission
                                                                        ?.approval_logs
                                                                        ?.length -
                                                                        1 &&
                                                                proposal_submission.latest_status ===
                                                                    'Menunggu Persetujuan') ||
                                                                proposal_submission.latest_status ===
                                                                    'Revisi') && (
                                                                <CustomButton
                                                                    text="Ubah Status"
                                                                    variant={
                                                                        'primary_ui'
                                                                    }
                                                                    onClick={() =>
                                                                        setOpenApprovalDialog(
                                                                            true,
                                                                        )
                                                                    }
                                                                    className="w-fit cursor-pointer bg-dallas-green-hover text-white hover:bg-dallas-green-hover"
                                                                />
                                                            )}

                                                            {/* ============================= APPROVAL DIALOG ============================= */}
                                                            <Dialog
                                                                open={
                                                                    openApprovalDialog
                                                                }
                                                                onOpenChange={
                                                                    setOpenApprovalDialog
                                                                }
                                                            >
                                                                <DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
                                                                    <DialogHeader
                                                                        hidden
                                                                    >
                                                                        <DialogTitle
                                                                            hidden
                                                                        />
                                                                        <DialogDescription
                                                                            hidden
                                                                        />
                                                                    </DialogHeader>
                                                                    <form
                                                                        onSubmit={
                                                                            submit
                                                                        }
                                                                    >
                                                                        <div className="space-y-8">
                                                                            <CustomTextarea
                                                                                labelID="notes"
                                                                                labelName="Komentar"
                                                                                inputID="notes"
                                                                                onChangeInput={(
                                                                                    e,
                                                                                ) =>
                                                                                    setData(
                                                                                        'notes',
                                                                                        e
                                                                                            .target
                                                                                            .value,
                                                                                    )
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
                                                                                            setData(
                                                                                                'status',
                                                                                                'Revisi',
                                                                                            )
                                                                                        }
                                                                                    />
                                                                                    <CustomButton
                                                                                        text="Setujui"
                                                                                        variant="primary_ui"
                                                                                        type="submit"
                                                                                        onClick={() =>
                                                                                            setData(
                                                                                                'status',
                                                                                                'Disetujui',
                                                                                            )
                                                                                        }
                                                                                        className="cursor-pointer bg-blue-ui text-white-mist hover:bg-blue-ui"
                                                                                    />
                                                                                </div>
                                                                                <CustomButton
                                                                                    text="Tolak Pengajuan"
                                                                                    variant="ghost"
                                                                                    type="submit"
                                                                                    onClick={() =>
                                                                                        setData(
                                                                                            'status',
                                                                                            'Ditolak',
                                                                                        )
                                                                                    }
                                                                                    className="cursor-pointer text-warm-red-hover hover:text-warm-red-hover"
                                                                                />
                                                                            </div>
                                                                        </div>
                                                                    </form>
                                                                </DialogContent>
                                                            </Dialog>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        },
                                    )}
                                </div>
                            </CustomCard>
                        </div>
                        <div className="flex gap-4">
                            <CustomCard className="h-[350px] max-h-[350px] w-full space-y-5 font-inter">
                                <FormSection name="Mitra" className="px-0" />

                                <div className="space-y-1">
                                    <p className="text-sm text-soft-gray">
                                        Nama Mitra
                                    </p>
                                    <p className="text-lg font-medium text-blue-process">
                                        {
                                            proposal_submission.partners?.[0]
                                                .partner_name
                                        }
                                    </p>
                                </div>
                                <div className="flex flex-col gap-4">
                                    {proposal_submission.partners?.map(
                                        (pic) => (
                                            <div
                                                key={pic.pic_id}
                                                className="space-y-6"
                                            >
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
                                                        <p className="w-56 truncate text-sm font-medium">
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
                                        ),
                                    )}
                                </div>
                            </CustomCard>
                            <CustomCard className="h-[350px] max-h-[350px] w-full space-y-5 font-inter">
                                <FormSection
                                    name="Inisiator"
                                    className="px-0"
                                />

                                <div className="space-y-1">
                                    <p className="text-sm text-soft-gray">
                                        Nama Mitra
                                    </p>
                                    <p className="text-lg font-medium text-blue-process">
                                        {
                                            proposal_submission.partners?.[0]
                                                .partner_name
                                        }
                                    </p>
                                </div>
                                <div className="flex flex-col gap-4">
                                    <div
                                        key={
                                            proposal_submission.initiator.app_id
                                        }
                                        className="space-y-6"
                                    >
                                        <div className="grid grid-cols-2">
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Jabatan
                                                </p>
                                                <p className="text-sm font-medium">
                                                    {
                                                        proposal_submission
                                                            .initiator
                                                            .occupation
                                                    }
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Tipe
                                                </p>
                                                <p className="w-56 truncate text-sm font-medium">
                                                    {
                                                        proposal_submission
                                                            .initiator.type
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2">
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    No Ponsel
                                                </p>
                                                <p className="text-sm font-medium">
                                                    {
                                                        proposal_submission
                                                            .initiator
                                                            .phone_number
                                                    }
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Email
                                                </p>
                                                <p className="w-56 truncate text-sm font-medium">
                                                    {
                                                        proposal_submission
                                                            .initiator.email
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CustomCard>
                        </div>
                        <CustomCard className="h-[350px] max-h-[350px] w-full space-y-5 font-inter">
                            <FormSection
                                name="Rencana Pelaksanaan"
                                className="px-0"
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-8">
                                    <div className="space-y-1">
                                        <p className="text-sm text-soft-gray">
                                            Nilai Kerja Sama
                                        </p>
                                        <p className="text-lg font-medium text-blue-process">
                                            {formatCurrency(
                                                proposal_submission.cooperation_value as number,
                                            )}
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-2">
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Jenis Pendanaan
                                            </p>
                                            <p className="w-44 truncate text-sm font-medium">
                                                {
                                                    proposal_submission.funding_type
                                                }
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Periode
                                            </p>
                                            <p className="w-44 truncate text-sm font-medium">
                                                {`${proposal_submission.cooperation_period_in_numeric} ${proposal_submission.cooperation_period_in_text}`}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2.5">
                                    <CustomFilePreview>
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Dokumen Pengajuan Kerja Sama
                                            </p>
                                            <p className="text-meteorite">
                                                {
                                                    proposal_submission
                                                        .documents?.name
                                                }
                                            </p>
                                        </div>
                                    </CustomFilePreview>

                                    {proposal_submission.draft_contract !==
                                        null && (
                                        <CustomFilePreview>
                                            <div className="flex flex-wrap justify-between gap-3">
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Draft Kontrak
                                                    </p>
                                                    <p className="text-meteorite">
                                                        {
                                                            proposal_submission
                                                                .draft_contract
                                                                ?.name
                                                        }
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Jenis Kontrak
                                                    </p>
                                                    <p className="w-44 truncate text-sm font-medium">
                                                        {
                                                            proposal_submission.contract_type
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                        </CustomFilePreview>
                                    )}

                                    {proposal_submission.attachment?.map(
                                        (attachment: string) => {
                                            return (
                                                <CustomFilePreview
                                                    key={attachment}
                                                >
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
                                        },
                                    )}
                                </div>
                            </div>
                        </CustomCard>
                    </div>
                </div>
            </DesktopLayout>
        </div>
    );
}
