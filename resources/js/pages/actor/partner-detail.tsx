import CustomBreadcrumbDesktop from '@/components/custom-breadcrumb-desktop';
import CustomButton from '@/components/custom-button';
import CustomTag from '@/components/custom-tag';
import FormSection from '@/components/form-section';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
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
                <div className="flex flex-col gap-10 overflow-auto px-[180px] py-10">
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
                            <div className="w-[20%] rounded-[15px] bg-white px-[23px] py-[17px] shadow-card">
                                <div className="flex items-center justify-center">
                                    <img
                                        src="/sikerma-head-logo.svg"
                                        alt="Sikerma Head Logo"
                                        className="h-[70px] w-[70px]"
                                    />
                                </div>
                            </div>
                            <div className="w-[80%] rounded-[15px] bg-white px-[23px] py-[17px] shadow-card">
                                <div className="rounded-[15px] bg-blue-light px-[15px] py-2.5">
                                    <p className="text-sm text-soft-gray">
                                        Alamat:
                                    </p>
                                    <p>{partner.address}</p>
                                </div>
                            </div>
                            <div className="w-full rounded-[15px] bg-white px-[23px] py-[17px] shadow-card">
                                <div className="rounded-[15px] bg-blue-light px-[15px] py-2.5">
                                    <div className="flex justify-between">
                                        <div className="flex gap-6">
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Kegiatan
                                                </p>
                                                <p>0</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Berlangsung
                                                </p>
                                                <p>0</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Selesai
                                                </p>
                                                <p>0</p>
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
                            </div>
                        </div>

                        <div className="space-y-10 rounded-[15px] bg-white px-[23px] py-[17px] shadow-card">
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
                                    <div
                                        className="w-full rounded-[15px] bg-white px-[23px] py-[17px] shadow-card"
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
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </DesktopLayout>
        </div>
    );
}
