import CustomButton from '@/components/custom-button';
import CustomFilter from '@/components/custom-filter';
import CustomTab from '@/components/custom-tab';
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
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import type { SharedInterface } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function CooperativeContract() {
    const { proposal_submissions, cooperative_contracts, auth } =
        usePage<SharedInterface>().props;
    const [tab, setTab] = useState('proposal');
    const user_role = auth.user.roles[0].name;
    console.log(cooperative_contracts);

    const createProposal = () => {
        router.visit('/proposal-submission/add');
    };

    const formatDate = (date: Date | undefined) => {
        return new Date(`${date}Z`).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const getTagColor = (status: string) => {
        if (status === 'Review' || status === 'Proses Finalisasi') {
            return 'bg-tight-blue';
        }
        if (status === 'Aktif') {
            return 'bg-dallas-green';
        }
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
                            tab === 'proposal' && (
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
                            tab === 'proposal' && (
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
                                            <div className="flex w-full flex-col gap-2.5 rounded-[15px] bg-white px-[23px] py-[17px] font-inter shadow-card">
                                                <div className="flex justify-between">
                                                    <p className="text-[11px] opacity-50">
                                                        Submit:
                                                        {formatDate(
                                                            proposal.created_at,
                                                        )}
                                                    </p>
                                                    <p className="text-[11px] opacity-50">
                                                        Tenggat:
                                                        {formatDate(
                                                            proposal.submission_response_deadline,
                                                        )}
                                                    </p>
                                                </div>
                                                <p className="text-lg font-medium">
                                                    {proposal.cooperation_name}
                                                </p>

                                                <div className="flex flex-wrap gap-2">
                                                    <CustomTag
                                                        classNames={`pr-8 ${
                                                            proposal.latest_status.includes(
                                                                'Menunggu',
                                                            )
                                                                ? 'bg-tight-blue'
                                                                : proposal.latest_status.includes(
                                                                        'Disetujui',
                                                                    )
                                                                  ? 'bg-dallas-green'
                                                                  : 'bg-smoke-gray'
                                                        }`}
                                                    >
                                                        <p className="text-[13px] font-bold text-black">
                                                            {
                                                                proposal.latest_status
                                                            }
                                                        </p>
                                                    </CustomTag>
                                                </div>
                                            </div>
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

                        {tab === 'contract' &&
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

                        {tab === 'contract' &&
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
                                            href={`/cooperative-contract/${contract.app_id}`}
                                            key={contract.app_id}
                                            className="w-full"
                                        >
                                            <div className="flex w-full flex-col gap-2.5 rounded-[15px] bg-white px-[23px] py-[17px] font-inter shadow-card">
                                                <div className="flex gap-10">
                                                    <div>
                                                        <p className="text-[11px] opacity-50">
                                                            ID Pengajuan:
                                                        </p>
                                                        <p className="text-xs">
                                                            {contract.code}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-[11px] opacity-50">
                                                            No Kontrak:
                                                        </p>
                                                        <p>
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
                                                        classNames={`pr-8 ${getTagColor(
                                                            contract.latest_status,
                                                        )}`}
                                                    >
                                                        <p className="text-[13px] font-bold text-black">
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
                                                        )}
                                                    </p>
                                                    <p className="text-[11px] opacity-50">
                                                        Diperbaharui:
                                                        {formatDate(
                                                            contract.updated_at,
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}

                        <div className="flex items-center justify-center">
                            <div className="fixed bottom-[100px] w-[80%]">
                                <CustomTab
                                    tabs={[
                                        {
                                            id: 'proposal',
                                            value: 'proposal',
                                            name: 'Pengajuan',
                                        },
                                        {
                                            id: 'contract',
                                            value: 'contract',
                                            name: 'Kontrak',
                                        },
                                    ]}
                                    defaultValue="proposal"
                                    onValueChange={(e) => setTab(e)}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </MobileLayout>
            <DesktopLayout>
                <div className="flex flex-col gap-6 px-[217px] py-10">
                    <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                        Kerja Sama
                    </p>
                </div>
            </DesktopLayout>
        </div>
    );
}
