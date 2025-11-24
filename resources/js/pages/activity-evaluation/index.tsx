import CustomButton from '@/components/custom-button';
import CustomCard from '@/components/custom-card';
import CustomFilter from '@/components/custom-filter';
import CustomTab from '@/components/custom-tab';
import CustomTag from '@/components/custom-tag';
import Search from '@/components/search';
import { useDebounce } from '@/hooks/use-debounce';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import { formatDate } from '@/lib/utils';
import type { SharedInterface } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';

export default function ActivityEvaluation() {
    const { activity_evaluations, activityTab } =
        usePage<SharedInterface>().props;
    const debounceSeach = useDebounce((query: string) => {
        router.get(
            `/activity-evaluation?tab=${activityTab}`,
            { search: query || undefined },
            { preserveState: true, preserveScroll: true },
        );
    }, 300);

    console.log(activity_evaluations);

    const getRatingText = (rating: number) => {
        if (rating >= 1.0 && rating <= 1.59) {
            return 'Sangat Kurang';
        }
        if (rating >= 1.6 && rating <= 2.59) {
            return 'Kurang Baik';
        }
        if (rating >= 2.6 && rating <= 3.59) {
            return 'Cukup';
        }
        if (rating >= 3.6 && rating <= 4.59) {
            return 'Baik';
        }
        if (rating >= 4.6 && rating <= 5.0) {
            return 'Sangat Baik';
        }
        return 'Belum Dinilai';
    };

    const getTagColorByRating = (rating: number) => {
        if (rating >= 1.0 && rating <= 1.59) {
            return 'bg-warm-red-hover text-white';
        }
        if (rating >= 1.6 && rating <= 2.59) {
            return 'bg-golden-yellow text-white';
        }
        if (rating >= 2.6 && rating <= 3.59) {
            return 'bg-golden-yellow text-white';
        }
        if (rating >= 3.6 && rating <= 4.59) {
            return 'bg-blue-ui text-white';
        }
        if (rating >= 4.6 && rating <= 5.0) {
            return 'bg-lime-green text-white';
        }
    };

    return (
        <div>
            <MobileLayout>
                <div className="absolute inset-x-0 top-20 z-20 flex items-center justify-center lg:hidden">
                    <div className="flex flex-col gap-10">
                        <div>
                            <img
                                src="/sikerma-logo-colorful.svg"
                                alt="Sikerma Logo"
                                className="w-32"
                            />
                        </div>
                        <div>yohohohohoh</div>
                    </div>
                </div>
            </MobileLayout>
            <DesktopLayout>
                <div className="space-y-10 overflow-auto px-[190px] pt-10 pb-56">
                    <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                        Evaluasi
                    </p>
                    <div className="flex justify-between">
                        <div className="flex w-full gap-16">
                            <Search
                                placeholder="Cari Kegiatan"
                                className="my-auto w-[280px]"
                                onChange={(e) => debounceSeach(e.target.value)}
                            />
                            <CustomTab
                                tabs={[
                                    {
                                        id: 'evaluasi',
                                        value: 'evaluasi',
                                        name: 'Evaluasi',
                                    },
                                    {
                                        id: 'hasil',
                                        value: 'hasil',
                                        name: 'Hasil',
                                    },
                                ]}
                                defaultValue="evaluasi"
                                onValueChange={(e) => {
                                    router.get(
                                        '/activity-evaluation',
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
                            {activityTab !== 'mitra' && (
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
                            )}
                        </div>
                    </div>

                    {/* ======================================= EVALUATION CARD ======================================= */}
                    {activityTab === 'evaluasi' && (
                        <div className="grid grid-cols-3 gap-[15px]">
                            {activity_evaluations.length > 0 &&
                                activity_evaluations.map((activity) => (
                                    <CustomCard
                                        key={activity.app_id}
                                        className="space-y-5 font-inter"
                                    >
                                        <p className="text-lg font-medium text-meteorite capitalize">
                                            {activity.name}
                                        </p>

                                        <CustomCard className="space-y-3 rounded-[15px] bg-blue-light px-[15px] py-2.5 shadow-none">
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    ID Kegiatan:
                                                </p>
                                                <p className="text-sm font-semibold">
                                                    {activity.code}
                                                </p>
                                            </div>
                                            <div className="grid grid-cols-2">
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Mitra:
                                                    </p>
                                                    <p className="text-sm font-semibold">
                                                        {activity.partner_name}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Pelaksana:
                                                    </p>
                                                    <p className="text-sm font-semibold">
                                                        {activity.pic_name}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2">
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Mulai:
                                                    </p>
                                                    <p className="text-sm font-semibold">
                                                        {formatDate(
                                                            activity.start_date,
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
                                                            activity.end_date,
                                                            {
                                                                dateStyle:
                                                                    'medium',
                                                            },
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                        </CustomCard>
                                        <Link
                                            href={`/activity-evaluation/${activity.app_id}`}
                                            prefetch="click"
                                        >
                                            <CustomButton
                                                className="float-right w-fit"
                                                text="Evaluasi"
                                                variant={'outline_ui'}
                                            />
                                        </Link>
                                    </CustomCard>
                                ))}
                        </div>
                    )}

                    {activityTab === 'hasil' && (
                        <div className="grid grid-cols-3 gap-[15px]">
                            {activity_evaluations.length > 0 &&
                                activity_evaluations.map((activity) => (
                                    <CustomCard
                                        key={activity.app_id}
                                        className="space-y-5 font-inter"
                                    >
                                        <p className="text-lg font-medium text-meteorite capitalize">
                                            {activity.name}
                                        </p>

                                        <div className="space-y-3">
                                            <div>
                                                <Link
                                                    href={`/activity-evaluation/${activity.app_id}/eval`}
                                                >
                                                    <CustomTag
                                                        classNames={`uppercase flex justify-between pr-[15px] ${getTagColorByRating(
                                                            activity.result,
                                                        )}`}
                                                    >
                                                        <div>
                                                            <p className="text-xs font-semibold">
                                                                {getRatingText(
                                                                    activity.result,
                                                                )}
                                                            </p>
                                                        </div>
                                                        <div className="flex gap-2">
                                                            <img
                                                                src="/white-star.svg"
                                                                alt="White Star Icon"
                                                                className="h-4 w-4"
                                                            />
                                                            <p className="text-xs font-semibold">
                                                                {
                                                                    activity.result
                                                                }
                                                            </p>
                                                            <div className="my-auto">
                                                                <img
                                                                    src="/chevron-right-white.svg"
                                                                    alt="Chevron Right White Icon"
                                                                    className="h-3 w-3"
                                                                />
                                                            </div>
                                                        </div>
                                                    </CustomTag>
                                                </Link>
                                            </div>
                                            <CustomCard className="space-y-3 rounded-[15px] bg-blue-light px-[15px] py-2.5 shadow-none">
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        ID Kegiatan:
                                                    </p>
                                                    <p className="text-sm font-semibold">
                                                        {activity.code}
                                                    </p>
                                                </div>
                                                <div className="grid grid-cols-2">
                                                    <div>
                                                        <p className="text-sm text-soft-gray">
                                                            Mitra:
                                                        </p>
                                                        <p className="text-sm font-semibold">
                                                            {
                                                                activity.partner_name
                                                            }
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-soft-gray">
                                                            Pelaksana:
                                                        </p>
                                                        <p className="text-sm font-semibold">
                                                            {activity.pic_name}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-2">
                                                    <div>
                                                        <p className="text-sm text-soft-gray">
                                                            Mulai:
                                                        </p>
                                                        <p className="text-sm font-semibold">
                                                            {formatDate(
                                                                activity.start_date,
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
                                                                activity.end_date,
                                                                {
                                                                    dateStyle:
                                                                        'medium',
                                                                },
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                            </CustomCard>
                                        </div>
                                    </CustomCard>
                                ))}
                        </div>
                    )}

                    {/* ======================================= EVALUATION RESULT CARD ======================================= */}
                </div>
            </DesktopLayout>
        </div>
    );
}
