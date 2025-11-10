import Search from '@/components/search';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import type { SharedInterface } from '@/types';
import { router, usePage } from '@inertiajs/react';

export default function CooperativeContract() {
    const { cooperative_contracts } = usePage<SharedInterface>().props;
    console.log('hehe', cooperative_contracts);

    const createProposal = () => {
        router.visit('/proposal-submission/add');
    };

    return (
        <div>
            <MobileLayout>
                <div className="absolute inset-x-0 top-20 z-20 flex items-center justify-center lg:hidden">
                    <div className="flex flex-col items-center justify-center gap-10">
                        <div className="flex flex-col items-center justify-center gap-4">
                            <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                                Kerja Sama
                            </p>

                            <Search placeholder="Cari Kerja Sama" />
                        </div>

                        {cooperative_contracts?.length === 0 && (
                            <div className="flex flex-col items-center justify-center gap-4 font-inter">
                                <img
                                    src="/empty-proposal.svg"
                                    alt="Empty Proposal"
                                    className="w-[243px]"
                                />
                                <p className="text-center text-soft-gray">
                                    Belum ada pengajuan <br /> kerja sama
                                </p>
                                <Button
                                    className="bg-yellow-ui px-10 py-5 font-semibold text-meteorite hover:bg-yellow-ui"
                                    onClick={createProposal}
                                >
                                    Buat Pengajuan Baru
                                </Button>
                            </div>
                        )}
                        <div className="fixed bottom-[100px] w-[80%]">
                            <Tabs
                                defaultValue="proposal"
                                className="w-full"
                                onValueChange={(e) => console.log(e)}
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
