import CustomButton from '@/components/custom-button';
import CustomFilePreview from '@/components/custom-file-preview';
import CustomHeader from '@/components/custom-header';
import CustomStatusTag from '@/components/custom-status-tag';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import type { ProposalReview, SharedInterface } from '@/types';
import { router, useForm, usePage } from '@inertiajs/react';

export default function ProposalSubmissionDetail() {
    const { proposal_submission, auth } = usePage<SharedInterface>().props;
    const { data, setData, errors, post } = useForm<ProposalReview>({
        proposal_submission_id: proposal_submission.app_id,
        status: 'Disetujui',
        notes: 'OK',
    });
    const user_role = auth.user.roles[0].name;

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post('/proposal-submission/{id}/review', {
            preserveScroll: true,
            onSuccess: () => {
                router.reload({ only: ['proposal_submission'] });
            },
        });
    }

    const formatDate = (date: Date | undefined) => {
        return new Date(`${date}Z`).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const formatApprovalDate = (date: Date) => {
        const dateObject = new Date(date);
        const pad = (n: number) => n.toString().padStart(2, '0');
        return `${pad(dateObject.getDate())}-${pad(dateObject.getMonth() + 1)}-${dateObject.getFullYear()} ${pad(dateObject.getHours())}:${pad(dateObject.getMinutes())}`;
    };

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0,
        }).format(value);
    };

    const getFileName = (path: string) => {
        return path?.substring(path?.lastIndexOf('/') + 1);
    };

    return (
        <div>
            <MobileLayout>
                <div className="relative z-20 flex items-center justify-center lg:hidden">
                    <div className="absolute inset-x-0 top-16 gap-4 space-y-10 overflow-auto pb-10 font-inter">
                        <CustomHeader
                            name="Detail Pengajuan"
                            path="/cooperative-contract"
                        />

                        <div className="space-y-[15px] px-8">
                            <div className="flex flex-wrap justify-between">
                                <div className="flex flex-col">
                                    <p className="text-sm text-soft-gray">
                                        Submit:
                                    </p>
                                    <p className="text-sm font-semibold">
                                        {formatDate(
                                            proposal_submission.created_at,
                                        )}
                                    </p>
                                </div>
                                <div className="flex flex-col">
                                    <p className="text-sm text-soft-gray">
                                        Tenggat:
                                    </p>
                                    <p className="text-sm font-semibold">
                                        {formatDate(
                                            proposal_submission.submission_response_deadline,
                                        )}
                                    </p>
                                </div>
                                <div className="flex flex-col">
                                    <p className="text-sm text-soft-gray">
                                        ID Pengajuan:
                                    </p>
                                    <p className="text-sm font-semibold">
                                        {proposal_submission.code}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <p className="font-quicksand font-bold">
                                    Perihal
                                </p>
                                <div className="space-y-5 rounded-[15px] bg-blue-pale px-[23px] py-[17px] font-inter shadow-blue-card">
                                    <CustomStatusTag
                                        status={
                                            proposal_submission.latest_status
                                        }
                                        classNames="bg-tight-blue uppercase"
                                        classNameText="text-[13px] font-bold"
                                    />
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
                                                <p className="font-medium text-meteorite">
                                                    {
                                                        proposal_submission.cooperation_area
                                                    }
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Aktifitas
                                                </p>
                                                <p className="font-medium text-meteorite">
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
                                            <p className="text-meteorite">
                                                {
                                                    proposal_submission.cooperation_scope
                                                }
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                {proposal_submission.approval_logs?.map(
                                    (approval) => (
                                        <div
                                            className="w-1/2 space-y-4 rounded-[15px] bg-white px-5 py-[15px] shadow-card"
                                            key={approval.app_id}
                                        >
                                            <div className="space-y-4">
                                                <CustomStatusTag
                                                    status={approval.status}
                                                    classNames="bg-tight-blue"
                                                    classNameText="text-[10px]"
                                                />
                                                <p className="text-[10px]">
                                                    {formatApprovalDate(
                                                        approval.created_at,
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    ),
                                )}
                            </div>

                            <CustomButton
                                text="Edit Usulan"
                                type="button"
                                variant={'primary_ui'}
                                className="border border-blue-lite bg-blue-pale font-semibold text-blue-ui hover:bg-blue-pale"
                            />

                            <div className="space-y-3">
                                <p className="font-quicksand font-bold">
                                    Mitra
                                </p>
                                <div className="space-y-4 bg-white px-[23px] py-[17px] shadow-card">
                                    <div className="space-y-2">
                                        <p className="text-sm text-soft-gray">
                                            Nama Mitra
                                        </p>
                                        <p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
                                            {
                                                proposal_submission
                                                    .partners?.[0].partner_name
                                            }
                                        </p>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        {proposal_submission.partners?.map(
                                            (pic) => (
                                                <div
                                                    key={pic.app_id}
                                                    className="space-y-2"
                                                >
                                                    <div className="grid grid-cols-2">
                                                        <div>
                                                            <p className="text-sm text-soft-gray">
                                                                Jenis Mitra
                                                            </p>
                                                            <p className="text-sm font-medium">
                                                                {
                                                                    pic.partner_type
                                                                }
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
                                            ),
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-4 bg-white px-[23px] py-[17px] shadow-card">
                                    <div className="space-y-2">
                                        <p className="text-sm text-soft-gray">
                                            Nilai Kerja Sama
                                        </p>
                                        <p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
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
                                    <CustomFilePreview>
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Dokumen Pengajuan Kerja Sama
                                            </p>
                                            <p className="text-meteorite">
                                                {getFileName(
                                                    proposal_submission.documents as string,
                                                )}
                                            </p>
                                        </div>
                                    </CustomFilePreview>

                                    {proposal_submission.draft_contract !==
                                        '' && (
                                        <CustomFilePreview>
                                            <div className="flex flex-wrap justify-between gap-3">
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Draft Kontrak
                                                    </p>
                                                    <p className="text-meteorite">
                                                        {getFileName(
                                                            proposal_submission.draft_contract as string,
                                                        )}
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
                                                            {getFileName(
                                                                attachment as string,
                                                            )}
                                                        </p>
                                                    </div>
                                                </CustomFilePreview>
                                            );
                                        },
                                    )}
                                </div>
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

                                {proposal_submission.latest_status ===
                                    'Disetujui' && (
                                    <div className="z-50 flex items-center justify-center">
                                        <CustomButton
                                            text="Proses Kontrak"
                                            variant="primary_ui"
                                            className="w-[230px] bg-dallas-green hover:bg-dallas-green"
                                            onClick={() =>
                                                router.visit(
                                                    `/cooperative-contract/${proposal_submission.app_id}/add`,
                                                )
                                            }
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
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
