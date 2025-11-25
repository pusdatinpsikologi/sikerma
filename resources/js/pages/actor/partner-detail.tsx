import CustomBreadcrumbDesktop from '@/components/custom-breadcrumb-desktop';
import CustomButton from '@/components/custom-button';
import CustomCard from '@/components/custom-card';
import CustomTag from '@/components/custom-tag';
import FormSection from '@/components/form-section';
import { Progress } from '@/components/ui/progress';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import { formatDate, getRatingText, getTagColorByRating } from '@/lib/utils';
import type { SharedInterface } from '@/types';
import { usePage } from '@inertiajs/react';

export default function ActorPartnerDetail() {
    const { partner } = usePage<SharedInterface>().props;
    console.log(partner);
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
                        <div>Dashboard</div>
                    </div>
                </div>
            </MobileLayout>
            <DesktopLayout>
                <div className="flex flex-col gap-10 overflow-auto px-[180px] pb-44">
                    <div className="w-fit">
                        <CustomBreadcrumbDesktop
                            text="Daftar Mitra"
                            className="text-blue-process"
                            href="/user"
                        />
                        <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                            {partner.name}
                        </p>
                    </div>

                    <div className="space-y-8">
                        <div className="flex gap-20">
                            <div className="my-auto text-sm">
                                <p className="text-soft-gray">ID Mitra:</p>
                                <p className="font-semibold">{partner.code}</p>
                            </div>
                            <div className="my-auto text-sm">
                                <p className="text-soft-gray">Jenis:</p>
                                <p className="font-semibold">
                                    {partner.category}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <CustomCard className="w-[20%]">
                                <div className="flex items-center justify-center">
                                    <img
                                        src="/sikerma-head-logo.svg"
                                        alt="Sikerma Head Logo"
                                        className="h-[70px] w-[70px]"
                                    />
                                </div>
                            </CustomCard>
                            <CustomCard className="w-[80%]">
                                <div className="rounded-[15px] bg-blue-light px-[15px] py-2.5">
                                    <p className="text-sm text-soft-gray">
                                        Alamat:
                                    </p>
                                    <p>{partner.address}</p>
                                </div>
                            </CustomCard>
                            <CustomCard className="w-full">
                                <div className="rounded-[15px] bg-blue-light px-[15px] py-2.5">
                                    <div className="flex justify-between">
                                        <div className="flex gap-6">
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Kegiatan
                                                </p>
                                                <p>{partner.total_activity}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Berlangsung
                                                </p>
                                                <p>
                                                    {partner.ongoing_activity}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Selesai
                                                </p>
                                                <p>
                                                    {partner.completed_activity}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="my-auto">
                                            <CustomTag classNames="bg-lime-green w-full py-2 px-[15px]">
                                                <p className="text-xs font-semibold text-white">
                                                    Belum Ada Nilai
                                                </p>
                                            </CustomTag>
                                        </div>
                                    </div>
                                </div>
                            </CustomCard>
                        </div>
                        <CustomCard className="space-y-10">
                            <FormSection
                                name="PIC Mitra"
                                useAnotherElement
                                className="px-0"
                            >
                                <div>
                                    <CustomButton
                                        text="Tambah PIC"
                                        variant={'outline_ui'}
                                        className="border border-blue-ui bg-blue-light"
                                    />
                                </div>
                            </FormSection>
                            <div className="grid grid-cols-2 gap-2.5">
                                {partner.pic?.map((pic) => (
                                    <CustomCard
                                        className="w-full"
                                        key={pic.app_id}
                                    >
                                        <div className="space-y-4">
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
                                                    Email
                                                </p>
                                                <p className="text-sm font-medium">
                                                    {pic.email}
                                                </p>
                                            </div>
                                            <div className="grid grid-cols-2">
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Kontak PIC
                                                    </p>
                                                    <p className="text-sm font-medium">
                                                        {pic.phone_number}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Jabatan
                                                    </p>
                                                    <p className="text-sm font-medium">
                                                        {pic.occupation}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </CustomCard>
                                ))}
                            </div>
                        </CustomCard>

                        <CustomCard className="space-y-10">
                            <FormSection name="Kegiatan" className="px-0" />

                            <div className="grid grid-cols-3 gap-2">
                                {partner.activity?.map((activity) => (
                                    <CustomCard
                                        key={activity.app_id}
                                        className="space-y-5 font-inter"
                                    >
                                        <p className="text-lg font-medium text-meteorite capitalize">
                                            {activity.cooperation_name}
                                        </p>

                                        {activity.final_result === 0 && (
                                            <div className="relative w-full">
                                                <Progress
                                                    value={
                                                        (activity.work_list_done /
                                                            activity.work_list_total) *
                                                        100
                                                    }
                                                    className="h-[23px] bg-progress-bar [&>div]:bg-blue-process"
                                                />

                                                <span
                                                    className={`absolute inset-1 flex items-end justify-end pr-2 text-xs font-medium ${activity.work_list_pending === 0 ? 'text-white' : 'text-meteorite'}`}
                                                >
                                                    {(
                                                        (activity.work_list_done /
                                                            activity.work_list_total) *
                                                        100
                                                    ).toFixed(0)}
                                                    %
                                                </span>
                                            </div>
                                        )}

                                        <div
                                            className={`${activity.final_result > 0 ? 'block' : 'hidden'}`}
                                        >
                                            <CustomTag
                                                classNames={`uppercase flex justify-between pr-[15px] ${getTagColorByRating(
                                                    activity.final_result,
                                                )} `}
                                            >
                                                <div>
                                                    <p className="text-xs font-semibold">
                                                        {getRatingText(
                                                            activity.final_result,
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
                                                        {activity.final_result}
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
                                        </div>

                                        <CustomCard className="space-y-3 rounded-[15px] bg-blue-light px-[15px] py-2.5 shadow-none">
                                            <div className="grid grid-cols-2">
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        ID kegiatan:
                                                    </p>
                                                    <p className="text-sm font-semibold">
                                                        {activity.code}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Jenis:
                                                    </p>
                                                    <p className="text-sm font-semibold">
                                                        {activity.contract_type}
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
                                    </CustomCard>
                                ))}
                            </div>
                        </CustomCard>
                    </div>
                </div>
            </DesktopLayout>
        </div>
    );
}
