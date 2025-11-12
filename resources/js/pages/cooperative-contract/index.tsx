import CustomButton from '@/components/custom-button';
import CustomStatusTag from '@/components/custom-status-tag';
import Search from '@/components/search';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import type { SharedInterface } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function CooperativeContract() {
    const { cooperative_contracts } = usePage<SharedInterface>().props;
    const [tab, setTab] = useState('proposal');
    console.log(cooperative_contracts);

    const createProposal = () => {
        router.visit('/proposal-submission/add');
    };

    const formatDate = (date: Date | undefined) => {
        return new Date(date ?? new Date()).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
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

                        {cooperative_contracts?.length === 0 && (
                            <div>
                                {tab === 'proposal' && (
                                    <div className="flex flex-col items-center justify-center gap-6 font-inter">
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
                                        <Button
                                            className="bg-yellow-ui px-10 py-5 font-semibold text-meteorite hover:bg-yellow-ui"
                                            onClick={createProposal}
                                        >
                                            Buat Pengajuan Baru
                                        </Button>
                                    </div>
                                )}
                                {tab === 'contract' && (
                                    <div className="flex flex-col items-center justify-center gap-6 font-inter">
                                        <div>
                                            <img
                                                src="/empty-contract.svg"
                                                alt="Empty Contract"
                                                className="w-[220px]"
                                            />
                                            <p className="text-center text-soft-gray">
                                                Belum ada kontrak <br /> Kerja
                                                Sama
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {cooperative_contracts.length > 0 &&
                            tab === 'proposal' && (
                                <div className="flex flex-col items-start gap-4 px-5">
                                    <div className="flex w-full flex-wrap justify-between">
                                        <div className="my-auto">
                                            <p className="text-left font-quicksand font-bold">
                                                Pengajuan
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
                                                    <SelectItem value="Menunggu">
                                                        Menunggu
                                                    </SelectItem>
                                                    <SelectItem value="Revisi">
                                                        Revisi
                                                    </SelectItem>
                                                    <SelectItem value="Disetujui">
                                                        Disetujui
                                                    </SelectItem>
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    {cooperative_contracts.map((proposal) => (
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
                                                            proposal.finalization_deadline,
                                                        )}
                                                    </p>
                                                </div>
                                                <p className="text-lg font-medium">
                                                    {proposal.cooperation_name}
                                                </p>

                                                <div className="flex flex-wrap gap-2">
                                                    <CustomStatusTag
                                                        status="MENUNGGU"
                                                        classNames={`pr-8 ${
                                                            proposal.latest_status.includes(
                                                                'Menunggu',
                                                            )
                                                                ? 'bg-tight-blue'
                                                                : 'bg-smoke-gray'
                                                        }`}
                                                    />
                                                    <CustomStatusTag
                                                        status="REVISI"
                                                        classNames={`pr-8 ${
                                                            proposal.latest_status.includes(
                                                                'Revisi',
                                                            )
                                                                ? 'bg-tight-blue'
                                                                : 'bg-smoke-gray text-black opacity-50'
                                                        }`}
                                                    />
                                                    <CustomStatusTag
                                                        status="DISETUJUI"
                                                        classNames={`pr-8 ${
                                                            proposal.latest_status.includes(
                                                                'Revisi',
                                                            )
                                                                ? 'bg-tight-blue'
                                                                : 'bg-smoke-gray text-black opacity-50'
                                                        }`}
                                                    />
                                                </div>
                                            </div>
                                        </Link>
                                    ))}

                                    <div className="flex w-full items-center justify-center">
                                        <Link href="/proposal-submission/add">
                                            <CustomButton
                                                text="Buat Pengajuan Baru"
                                                variant={'primary_ui'}
                                                type="button"
                                                className="w-fit bg-yellow-ui font-inter text-[15px] font-semibold text-meteorite hover:bg-yellow-ui"
                                            />
                                        </Link>
                                    </div>
                                </div>
                            )}

                        <div className="flex items-center justify-center">
                            <div className="fixed bottom-[100px] w-[80%]">
                                <Tabs
                                    defaultValue="proposal"
                                    className="w-full"
                                    onValueChange={(e) => setTab(e)}
                                >
                                    <TabsList className="h-[42px] w-full rounded-[136px] bg-blue-ui-lite">
                                        <TabsTrigger
                                            value="proposal"
                                            className="rounded-[123px] dark:text-slate-divide-700 dark:data-[state=active]:bg-blue-ui dark:data-[state=active]:text-white"
                                        >
                                            Pengajuan
                                        </TabsTrigger>
                                        <TabsTrigger
                                            value="contract"
                                            className="rounded-[123px] dark:text-slate-divide-700 dark:data-[state=active]:bg-blue-ui dark:data-[state=active]:text-white"
                                        >
                                            Kontrak
                                        </TabsTrigger>
                                    </TabsList>
                                </Tabs>
                            </div>
                        </div>
                    </div>
                </div>
            </MobileLayout>
            <DesktopLayout>
                <div className="flex flex-col gap-6 px-[217px] py-10">
                    <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                        Cooperative Contract
                    </p>
                </div>
            </DesktopLayout>
        </div>
    );
}
