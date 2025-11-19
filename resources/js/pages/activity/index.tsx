import CustomCard from '@/components/custom-card';
import CustomFilter from '@/components/custom-filter';
import CustomTabGroup from '@/components/custom-tab-group';
import CustomTag from '@/components/custom-tag';
import Search from '@/components/search';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import { formatDate } from '@/lib/utils';
import type { Activity, SharedInterface } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Activities() {
    const { activities, auth } = usePage<SharedInterface>().props;
    const page = usePage();
    const params = new URLSearchParams(page.url.split('?')[1]);
    const [tab, setTab] = useState(params.get('tab') ?? 'kegiatan');
    const user_role = auth.user.roles[0].name;

    const getTagColor = (status: string) => {
        if (status === 'Belum Dimulai') {
            return 'bg-smoke-gray text-soft-gray';
        }
    };

    const getLatesStatusContract = (activity: Activity) => {
        if (activity.status === 'Belum Dimulai') {
            return `/activity/${activity.app_id}`;
        }
        return '/activity?tab=kegiatan';
    };

    return (
        <div>
            <MobileLayout>
                <div className="relative z-20 flex items-center justify-center lg:hidden">
                    <div className="absolute inset-x-0 top-16 gap-4 space-y-10">
                        <div className="flex flex-col items-center justify-center space-y-4">
                            <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                                Kegiatan
                            </p>

                            <Search placeholder="Cari Kegiatan" />
                        </div>

                        {activities?.length === 0 && tab === 'kegiatan' && (
                            <div className="flex flex-col items-center justify-center gap-6 px-8 font-inter">
                                <div>
                                    <img
                                        src="/empty-proposal.svg"
                                        alt="Empty Proposal"
                                        className="w-[243px]"
                                    />
                                    <p className="text-center text-soft-gray">
                                        Belum ada pengajuan <br /> Kerja Sama
                                    </p>
                                </div>
                            </div>
                        )}

                        {activities.length > 0 && tab === 'kegiatan' && (
                            <div className="flex flex-col items-start gap-4 px-5">
                                <div className="flex w-full flex-wrap justify-between">
                                    <div className="my-auto">
                                        <p className="text-left font-quicksand font-bold">
                                            Kegiatan
                                        </p>
                                    </div>
                                    <CustomFilter
                                        placeholder="Semua Status"
                                        items={[
                                            {
                                                id: 'Belum Dimulai',
                                                value: 'Belum Dimulai',
                                                name: 'Belum Dimulai',
                                            },
                                            {
                                                id: 'Berlangsung',
                                                value: 'Berlangsung',
                                                name: 'Berlangsung',
                                            },
                                            {
                                                id: 'Terlambat',
                                                value: 'Terlambat',
                                                name: 'Terlambat',
                                            },
                                            {
                                                id: 'Selesai',
                                                value: 'Selesai',
                                                name: 'Selesai',
                                            },
                                        ]}
                                    />
                                </div>
                                {activities.map((item) => {
                                    return (
                                        <Link
                                            key={item.activities.app_id}
                                            href={getLatesStatusContract(
                                                item.activities,
                                            )}
                                            className="w-full"
                                            prefetch="click"
                                        >
                                            <CustomCard className="w-full space-y-4">
                                                <div className="flex justify-between">
                                                    <div>
                                                        <p className="text-sm text-soft-gray">
                                                            ID Kegiatan:
                                                        </p>
                                                        <p className="text-sm font-semibold">
                                                            {
                                                                item.activities
                                                                    .code
                                                            }
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-soft-gray">
                                                            Mulai:
                                                        </p>
                                                        <p className="text-sm font-semibold">
                                                            {formatDate(
                                                                item.activities
                                                                    .start_date,
                                                                {
                                                                    dateStyle:
                                                                        'medium',
                                                                },
                                                            )}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-soft-gray">
                                                            Selesai:
                                                        </p>
                                                        <p className="text-sm font-semibold">
                                                            {formatDate(
                                                                item.activities
                                                                    .end_date,
                                                                {
                                                                    dateStyle:
                                                                        'medium',
                                                                },
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                                <p className="text-lg font-medium text-meteorite">
                                                    {item.activities.name}
                                                </p>
                                                <CustomTag
                                                    classNames={`uppercase py-2 px-[15px] w-[130px] text-center ${getTagColor(item.activities.status)}`}
                                                >
                                                    <p className="text-xs font-semibold">
                                                        {item.activities.status}
                                                    </p>
                                                </CustomTag>
                                            </CustomCard>
                                        </Link>
                                    );
                                })}
                            </div>
                        )}

                        <CustomTabGroup
                            tabs={[
                                {
                                    id: 'kegiatan',
                                    value: 'kegiatan',
                                    name: 'Kegiatan',
                                },
                                {
                                    id: 'pembayaran',
                                    value: 'pembayaran',
                                    name: 'Pembayaran',
                                },
                            ]}
                            defaultValue={tab as string}
                            onValueChange={(e) => setTab(e)}
                        />
                    </div>
                </div>
            </MobileLayout>
            <DesktopLayout>
                <div className="flex flex-col gap-6 px-[217px] py-10">
                    <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                        Kegiatan
                    </p>
                </div>
            </DesktopLayout>
        </div>
    );
}
