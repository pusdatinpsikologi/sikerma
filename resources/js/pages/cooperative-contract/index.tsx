import CustomButton from '@/components/custom-button';
import CustomCard from '@/components/custom-card';
import CustomFilter from '@/components/custom-filter';
import CustomTab from '@/components/custom-tab';
import CustomTabGroup from '@/components/custom-tab-group';
import CustomTag from '@/components/custom-tag';
import Search from '@/components/search';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useDebounce } from '@/hooks/use-debounce';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import { formatDate } from '@/lib/utils';
import type { CooperativeContractList, SharedInterface } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';

export default function CooperativeContract() {
    const { proposal_submissions, cooperative_contracts, auth, contractTab } =
        usePage<SharedInterface>().props;
    const user_role = auth.user.roles[0].name;
    console.log('proposal', proposal_submissions);
    console.log('contract', cooperative_contracts);

    const debounceSeach = useDebounce((query: string) => {
        router.get(
            `/cooperative-contract?tab=${contractTab}`,
            { search: query || undefined },
            { preserveState: true, preserveScroll: true },
        );
    }, 300);

    const createProposal = () => {
        router.visit('/proposal-submission/add');
    };

    const getTagColorForProposal = (status: string) => {
        if (status === 'Disetujui') {
            return 'bg-lime-green';
        }
        if (status === 'Menunggu Persetujuan' || status === 'Revisi') {
            return 'bg-tight-blue';
        }
        if (status === 'Ditolak') {
            return 'bg-warm-red';
        }
        return 'bg-smoke-gray';
    };

    const getTagColorForContract = (status: string) => {
        if (status === 'Review' || status === 'Final') {
            return 'bg-tight-blue';
        }
        if (status === 'Aktif') {
            return 'bg-lime-green';
        }
        return 'bg-smoke-gray';
    };

    const getLatesStatusContract = (contract: CooperativeContractList) => {
        if (contract.latest_status === 'Review') {
            return `/cooperative-contract/${contract.app_id}/in-review`;
        }
        if (contract.latest_status === 'Final') {
            return `/cooperative-contract/${contract.app_id}/in-finalize`;
        }
        return '/cooperative-contract?tab=kontrak';
    };

    return (
        <div>
            <MobileLayout>
                <div className="relative z-20 flex items-center justify-center lg:hidden">
                    <div className="absolute inset-x-0 top-16 gap-4 space-y-10">
                        <div className="flex flex-col items-center justify-center space-y-4">
                            <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                                Kerja Sama
                            </p>

                            <Search placeholder="Cari Kerja Sama" />
                        </div>

                        {proposal_submissions?.length === 0 &&
                            contractTab === 'proposal' && (
                                <div className="flex flex-col items-center justify-center gap-6 px-8 font-inter">
                                    <div>
                                        <img
                                            src="/empty-proposal.svg"
                                            alt="Empty Proposal"
                                            className="w-[243px]"
                                        />
                                        <p className="text-center text-soft-gray">
                                            Belum ada pengajuan <br /> Kerja
                                            Sama
                                        </p>
                                    </div>
                                    {user_role !== 'supervisor' && (
                                        <CustomButton
                                            text="Buat Pengajuan Baru"
                                            variant={'primary_ui'}
                                            type="button"
                                            onClick={createProposal}
                                            className="w-[80%] bg-yellow-ui px-10 py-5 font-semibold text-meteorite hover:bg-yellow-ui"
                                        />
                                    )}
                                </div>
                            )}

                        {proposal_submissions.length > 0 &&
                            contractTab === 'proposal' && (
                                <div className="flex flex-col items-start gap-4 px-5">
                                    <div className="flex w-full flex-wrap justify-between">
                                        <div className="my-auto">
                                            <p className="text-left font-quicksand font-bold">
                                                Pengajuan
                                            </p>
                                        </div>
                                        <CustomFilter
                                            placeholder="Semua Status"
                                            items={[
                                                {
                                                    id: 'menunggu',
                                                    value: 'menunggu',
                                                    name: 'Menunggu',
                                                },
                                                {
                                                    id: 'revisi',
                                                    value: 'revisi',
                                                    name: 'Revisi',
                                                },
                                                {
                                                    id: 'Disetujui',
                                                    value: 'Disetujui',
                                                    name: 'Disetujui',
                                                },
                                            ]}
                                        />
                                    </div>
                                    {proposal_submissions.map((proposal) => (
                                        <Link
                                            href={`/proposal-submission/${proposal.app_id}`}
                                            key={proposal.app_id}
                                            className="w-full"
                                        >
                                            <CustomCard className="flex w-full flex-col gap-2.5 font-inter">
                                                <div className="flex justify-between">
                                                    <p className="text-[11px] opacity-50">
                                                        Submit:
                                                        {formatDate(
                                                            proposal.created_at,
                                                            {
                                                                dateStyle:
                                                                    'medium',
                                                            },
                                                        )}
                                                    </p>
                                                    <p className="text-[11px] opacity-50">
                                                        Tenggat:
                                                        {formatDate(
                                                            proposal.submission_response_deadline,
                                                            {
                                                                dateStyle:
                                                                    'medium',
                                                            },
                                                        )}
                                                    </p>
                                                </div>
                                                <p className="text-lg font-medium">
                                                    {proposal.cooperation_name}
                                                </p>

                                                <div className="flex flex-wrap gap-2">
                                                    {/* Status: Menunggu Persetujuan */}
                                                    <CustomTag
                                                        classNames={`pr-8 uppercase ${getTagColorForProposal(
                                                            'Menunggu Persetujuan',
                                                        )}`}
                                                    >
                                                        <div className="py-1">
                                                            <p className="text-xs font-bold uppercase">
                                                                menunggu
                                                            </p>
                                                        </div>
                                                    </CustomTag>
                                                    {/* Status: Revisi */}
                                                    <CustomTag
                                                        classNames={`pr-3 ${getTagColorForProposal(
                                                            'Revisi',
                                                        )} ${proposal.latest_status === 'Revisi' ? 'block' : 'hidden'} `}
                                                    >
                                                        <div className="flex justify-between gap-4">
                                                            <div className="my-auto">
                                                                <p className="text-xs font-bold uppercase">
                                                                    revisi
                                                                </p>
                                                            </div>
                                                            <p className="rounded-[30px] bg-white px-[7px] py-1 text-xs font-semibold text-tight-blue">
                                                                Ke-
                                                                {
                                                                    proposal.approval_revision_count
                                                                }
                                                            </p>
                                                        </div>
                                                    </CustomTag>
                                                    {/* Status: Disetujui or Ditolak */}
                                                    <CustomTag
                                                        classNames={`pr-8 uppercase ${getTagColorForProposal(
                                                            proposal.latest_status,
                                                        )} ${proposal.latest_status === 'Disetujui' || proposal.latest_status === 'Ditolak' ? 'block' : 'hidden'}`}
                                                    >
                                                        <div className="py-1">
                                                            <p className="text-xs font-bold uppercase">
                                                                {
                                                                    proposal.latest_status
                                                                }
                                                            </p>
                                                        </div>
                                                    </CustomTag>
                                                </div>
                                            </CustomCard>
                                        </Link>
                                    ))}

                                    <div className="flex w-full items-center justify-center">
                                        <Link href="/proposal-submission/add">
                                            {user_role !== 'supervisor' && (
                                                <CustomButton
                                                    text="Buat Pengajuan Baru"
                                                    variant={'primary_ui'}
                                                    type="button"
                                                    onClick={createProposal}
                                                    className="bg-yellow-ui px-10 py-5 font-semibold text-meteorite hover:bg-yellow-ui"
                                                />
                                            )}
                                        </Link>
                                    </div>
                                </div>
                            )}

                        {contractTab === 'kontrak' &&
                            cooperative_contracts?.length === 0 && (
                                <div className="flex flex-col items-center justify-center gap-6 font-inter">
                                    <div>
                                        <img
                                            src="/empty-contract.svg"
                                            alt="Empty Contract"
                                            className="w-[220px]"
                                        />
                                        <p className="text-center text-soft-gray">
                                            Belum ada kontrak <br /> Kerja Sama
                                        </p>
                                    </div>
                                </div>
                            )}

                        {contractTab === 'kontrak' &&
                            cooperative_contracts?.length > 0 && (
                                <div className="flex flex-col items-start gap-4 px-5">
                                    <div className="flex w-full flex-wrap justify-between">
                                        <div className="my-auto">
                                            <p className="text-left font-quicksand font-bold">
                                                Kontrak
                                            </p>
                                        </div>
                                        <Select>
                                            <SelectTrigger
                                                className="w-[140px] border-0 bg-transparent shadow-none outline-0 focus:ring-0"
                                                about="use-default-icon"
                                            >
                                                <SelectValue
                                                    placeholder="Semua Status"
                                                    className="text-black data-[placeholder]:font-inter data-[placeholder]:text-slate-divide-900"
                                                />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    <SelectItem value="Review">
                                                        Review
                                                    </SelectItem>
                                                    <SelectItem value="Proses Finalisasi">
                                                        Proses Finalisasi
                                                    </SelectItem>
                                                    <SelectItem value="Aktif">
                                                        Aktif
                                                    </SelectItem>
                                                    <SelectItem value="Dibatalkan">
                                                        Dibatalkan
                                                    </SelectItem>
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    {cooperative_contracts.map((contract) => (
                                        <Link
                                            href={getLatesStatusContract(
                                                contract,
                                            )}
                                            key={contract.app_id}
                                            className="w-full"
                                            prefetch="click"
                                        >
                                            <CustomCard className="flex w-full flex-col gap-2.5 font-inter">
                                                <div className="flex gap-10">
                                                    <div>
                                                        <p className="text-[11px] opacity-50">
                                                            ID Pengajuan:
                                                        </p>
                                                        <p className="text-xs font-semibold">
                                                            {contract.code}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-[11px] opacity-50">
                                                            No Kontrak:
                                                        </p>
                                                        <p className="text-xs font-semibold">
                                                            {contract.reference_number ??
                                                                '-'}
                                                        </p>
                                                    </div>
                                                </div>
                                                <p className="text-lg font-medium">
                                                    s{contract.cooperation_name}
                                                </p>

                                                <div className="flex flex-wrap gap-2">
                                                    <CustomTag
                                                        classNames={`pr-8 w-[116px] ${getTagColorForContract(
                                                            contract.latest_status,
                                                        )}`}
                                                    >
                                                        <p className="text-[13px] font-bold text-white uppercase">
                                                            {
                                                                contract.latest_status
                                                            }
                                                        </p>
                                                    </CustomTag>
                                                </div>

                                                <div className="flex justify-between border-t border-t-gray-smooth pt-2">
                                                    <p className="text-[11px] opacity-50">
                                                        Tenggat:
                                                        {formatDate(
                                                            contract.finalization_deadline,
                                                            {
                                                                dateStyle:
                                                                    'medium',
                                                            },
                                                        )}
                                                    </p>
                                                    <p className="text-[11px] opacity-50">
                                                        Diperbaharui:
                                                        {formatDate(
                                                            contract.updated_at,
                                                            {
                                                                dateStyle:
                                                                    'medium',
                                                            },
                                                        )}
                                                    </p>
                                                </div>
                                            </CustomCard>
                                        </Link>
                                    ))}
                                </div>
                            )}

                        <CustomTabGroup
                            tabs={[
                                {
                                    id: 'proposal',
                                    value: 'proposal',
                                    name: 'Pengajuan',
                                },
                                {
                                    id: 'kontrak',
                                    value: 'kontrak',
                                    name: 'Kontrak',
                                },
                            ]}
                            defaultValue={contractTab}
                            onValueChange={(e) => {
                                router.get(
                                    '/cooperative-contract',
                                    { tab: e },
                                    {
                                        preserveScroll: true,
                                        preserveState: true,
                                    },
                                );
                            }}
                        />
                    </div>
                </div>
            </MobileLayout>
            <DesktopLayout>
                <div className="space-y-10 overflow-auto px-[190px] pt-10 pb-56">
                    <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                        Pengguna
                    </p>
                    <div className="flex justify-between">
                        <div className="flex w-full gap-16">
                            <Search
                                placeholder="Cari Kerja Sama"
                                className="my-auto w-[280px]"
                                onChange={(e) => debounceSeach(e.target.value)}
                            />
                            <CustomTab
                                tabs={[
                                    {
                                        id: 'pengajuan',
                                        value: 'pengajuan',
                                        name: 'Pengajuan',
                                    },
                                    {
                                        id: 'kontrak',
                                        value: 'kontrak',
                                        name: 'Kontrak',
                                    },
                                ]}
                                defaultValue="pengajuan"
                                onValueChange={(e) => {
                                    router.get(
                                        '/cooperative-contract',
                                        { tab: e },
                                        {
                                            preserveScroll: true,
                                            preserveState: true,
                                        },
                                    );
                                }}
                                className="w-full"
                                classNameTrigger="cursor-pointer"
                            />
                            <CustomFilter
                                placeholder="Semua Status"
                                items={[
                                    {
                                        id: 'inisiator_eksekutor',
                                        value: 'inisiator_eksekutor',
                                        name: 'Inisiator',
                                    },
                                    {
                                        id: 'eksekutor',
                                        value: 'eksekutor',
                                        name: 'Eksekutor',
                                    },
                                    {
                                        id: 'approver',
                                        value: 'approver',
                                        name: 'Approver',
                                    },
                                    {
                                        id: 'supervisor',
                                        value: 'supervisor',
                                        name: 'Supervisor',
                                    },
                                    {
                                        id: 'admin',
                                        value: 'admin',
                                        name: 'Admin',
                                    },
                                ]}
                                className="my-auto w-1/3"
                                onValueChange={(e) =>
                                    router.get(
                                        '/user',
                                        { filter: e },
                                        {
                                            preserveScroll: true,
                                            preserveState: true,
                                        },
                                    )
                                }
                            />
                        </div>
                    </div>

                    {/* ======================================= PROPOSAL CARD ======================================= */}
                    <div
                        className={`${contractTab === 'pengajuan' ? 'block space-y-4' : 'hidden'}`}
                    >
                        <div className="grid grid-cols-2 gap-10">
                            {proposal_submissions?.map((proposal) => (
                                <Link
                                    href={`/proposal-submission/${proposal.app_id}`}
                                    key={proposal.app_id}
                                    className="w-full"
                                    prefetch="click"
                                >
                                    <CustomCard className="flex w-full flex-col gap-2.5 bg-transparent font-inter">
                                        <div className="flex justify-between">
                                            <p className="text-[11px] opacity-50">
                                                Submit:
                                                {formatDate(
                                                    proposal.created_at,
                                                    {
                                                        dateStyle: 'medium',
                                                    },
                                                )}
                                            </p>
                                            <p className="text-[11px] opacity-50">
                                                Tenggat:
                                                {formatDate(
                                                    proposal.submission_response_deadline,
                                                    {
                                                        dateStyle: 'medium',
                                                    },
                                                )}
                                            </p>
                                        </div>
                                        <p className="text-lg font-medium">
                                            {proposal.cooperation_name}
                                        </p>

                                        <div className="grid grid-cols-3 gap-2">
                                            {/* Status: Menunggu Persetujuan */}
                                            <CustomTag
                                                classNames={`pr-8  ${getTagColorForProposal(
                                                    'Menunggu Persetujuan',
                                                )}`}
                                            >
                                                <div className="py-1">
                                                    <p className="text-xs font-bold uppercase">
                                                        menunggu
                                                    </p>
                                                </div>
                                            </CustomTag>

                                            {/* Status: Revisi */}
                                            <CustomTag
                                                classNames={`pr-3 ${getTagColorForProposal(
                                                    'Revisi',
                                                )} ${proposal.latest_status === 'Revisi' ? 'block' : 'hidden'} `}
                                            >
                                                <div className="flex justify-between">
                                                    <div className="my-auto">
                                                        <p className="text-xs font-bold uppercase">
                                                            revisi
                                                        </p>
                                                    </div>
                                                    <p className="rounded-[30px] bg-white px-[7px] py-1 text-xs font-semibold text-tight-blue">
                                                        Ke-
                                                        {
                                                            proposal.approval_revision_count
                                                        }
                                                    </p>
                                                </div>
                                            </CustomTag>

                                            {/* Status: Disetujui or Ditolak */}
                                            <CustomTag
                                                classNames={`pr-8  ${getTagColorForProposal(
                                                    proposal.latest_status,
                                                )} ${proposal.latest_status === 'Disetujui' || proposal.latest_status === 'Ditolak' ? 'block' : 'hidden'}`}
                                            >
                                                <div className="py-1">
                                                    <p className="text-xs font-bold uppercase">
                                                        {proposal.latest_status}
                                                    </p>
                                                </div>
                                            </CustomTag>
                                        </div>
                                    </CustomCard>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </DesktopLayout>
        </div>
    );
}
