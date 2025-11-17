import CustomButton from '@/components/custom-button';
import CustomCard from '@/components/custom-card';
import CustomFilter from '@/components/custom-filter';
import CustomTab from '@/components/custom-tab';
import CustomTag from '@/components/custom-tag';
import Search from '@/components/search';
import { useDebounce } from '@/hooks/use-debounce';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import type { SharedInterface } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Actor() {
    const { users } = usePage<SharedInterface>().props;
    const [tab, setTab] = useState('staff');
    const debounceSeach = useDebounce((query: string) => {
        router.get(
            `/user?tab=${tab}`,
            { search: query || undefined },
            { preserveState: true, preserveScroll: true },
        );
    }, 300);

    const getPlaceholder = (tab: string) => {
        switch (tab) {
            case 'staff':
                return 'Cari Staff';
            case 'mitra':
                return 'Cari Mitra';
            case 'civitas':
                return 'Cari Civitas';
            default:
                return 'Cari Staff';
        }
    };

    console.log(users);
    return (
        <div>
            <MobileLayout>
                <div className="absolute inset-x-0 top-20 flex items-center justify-center lg:hidden">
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
                    <div className="space-y-10">
                        <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                            Pengguna
                        </p>
                        <div className="flex justify-between">
                            <div className="flex w-full gap-16">
                                <Search
                                    placeholder={getPlaceholder(tab)}
                                    className="my-auto w-[280px]"
                                    onChange={(e) =>
                                        debounceSeach(e.target.value)
                                    }
                                />
                                <CustomTab
                                    tabs={[
                                        {
                                            id: 'staff',
                                            value: 'staff',
                                            name: 'Staff',
                                        },
                                        {
                                            id: 'mitra',
                                            value: 'mitra',
                                            name: 'Mitra',
                                        },
                                        {
                                            id: 'civitas',
                                            value: 'civitas',
                                            name: 'Civitas',
                                        },
                                    ]}
                                    defaultValue="staff"
                                    onValueChange={(e) => {
                                        setTab(e);
                                        router.get(
                                            '/user',
                                            { tab: e },
                                            {
                                                preserveScroll: true,
                                                preserveState: true,
                                            },
                                        );
                                    }}
                                    className="w-[40%]"
                                    classNameTrigger="cursor-pointer"
                                />
                            </div>
                            {tab !== 'mitra' && (
                                <CustomFilter
                                    placeholder="Semua Peran"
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
                                    className="my-auto"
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

                    {/* ======================================= STAFF TABLE ======================================= */}
                    <div
                        className={`${tab === 'staff' ? 'block space-y-4' : 'hidden'}`}
                    >
                        <div className="w-full overflow-x-auto">
                            <table className="w-full table-fixed border-separate border-spacing-1 border-0 border-gray-400">
                                <thead className="text-left">
                                    <tr>
                                        <th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1 text-left">
                                            ID User
                                        </th>
                                        <th className="w-[25%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
                                            Nama Staff
                                        </th>
                                        <th className="w-[26%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
                                            Email
                                        </th>
                                        <th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
                                            No HP
                                        </th>
                                        <th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
                                            Jabatan
                                        </th>
                                        <th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
                                            Peran
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user.app_id}>
                                            <td className="w-[10%] border border-x-0 border-t-0 border-grey-bone p-4">
                                                {user.code}
                                            </td>
                                            <td className="w-[25%] border border-x-0 border-t-0 border-grey-bone p-4">
                                                {user.name}
                                            </td>
                                            <td className="w-[26%] border border-x-0 border-t-0 border-grey-bone p-4">
                                                {user.email}
                                            </td>
                                            <td className="w-[15%] border border-x-0 border-t-0 border-grey-bone p-4">
                                                {user.phone_number}
                                            </td>
                                            <td className="w-[15%] border border-x-0 border-t-0 border-grey-bone p-4">
                                                {user.occupation}
                                            </td>
                                            <td className="w-[15%] border border-x-0 border-t-0 border-grey-bone p-4">
                                                <Link
                                                    href={`/user/${user.app_id}`}
                                                    prefetch="click"
                                                >
                                                    <div className="flex justify-between">
                                                        {user.role}
                                                        <img
                                                            src="/edit-icon.svg"
                                                            alt="Edit Icon"
                                                            className="my-auto h-3.5 w-3.5"
                                                        />
                                                    </div>
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <CustomButton
                            type="button"
                            variant={'outline_ui'}
                            text="Tambah Staff"
                            className="w-fit border-blue-ui bg-blue-light text-blue-process"
                        />
                    </div>

                    {/* ======================================= PARTNER CARD ======================================= */}
                    <div
                        className={`${tab === 'mitra' ? 'block space-y-4' : 'hidden'}`}
                    >
                        <div className="grid grid-cols-4 gap-10">
                            {users.map((partner) => (
                                <Link
                                    href={`/user/partner/${partner.app_id}`}
                                    key={partner.app_id}
                                    prefetch="click"
                                >
                                    <CustomCard className="w-[259px] space-y-5 font-inter">
                                        <div className="float-right">
                                            <CustomTag classNames="bg-gray-dark w-fit py-[4px] px-[10px]">
                                                <p className="text-center text-xs font-semibold text-black">
                                                    {partner.code}
                                                </p>
                                            </CustomTag>
                                        </div>
                                        <div>
                                            <img
                                                src="/sikerma-head-logo.svg"
                                                alt="Sikerma Head Logo"
                                                className="h-[70px] w-[70px]"
                                            />
                                        </div>
                                        <div>
                                            <p className="font-medium">
                                                {partner.name}
                                            </p>
                                        </div>

                                        <div className="space-y-2.5 rounded-[15px] bg-blue-light px-[15px] py-2.5">
                                            <CustomTag classNames="bg-lime-green w-full py-2 px-[15px]">
                                                <p className="text-xs font-semibold text-white">
                                                    BELUM ADA PENILAIAN
                                                </p>
                                            </CustomTag>
                                            <div className="grid grid-cols-2 space-y-2">
                                                <div className="flex flex-col">
                                                    <p className="text-sm text-soft-gray">
                                                        Jenis:
                                                    </p>
                                                    <p className="text-sm font-semibold">
                                                        {partner.category}
                                                    </p>
                                                </div>
                                                <div className="flex flex-col">
                                                    <p className="text-sm text-soft-gray">
                                                        Kegiatan:
                                                    </p>
                                                    <p className="text-sm font-semibold">
                                                        {
                                                            partner.activity_amount
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex flex-col">
                                                <p className="text-sm text-soft-gray">
                                                    Alamat:
                                                </p>
                                                <p className="text-sm text-black">
                                                    {partner.address}
                                                </p>
                                            </div>
                                        </div>
                                    </CustomCard>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* ======================================= CIVITAS TABLE ======================================= */}
                    <div
                        className={`${tab === 'civitas' ? 'block space-y-4' : 'hidden'}`}
                    >
                        <div className="w-full overflow-x-auto">
                            <table className="w-full table-fixed border-separate border-spacing-1 border-0 border-gray-400">
                                <thead className="text-left">
                                    <tr>
                                        <th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1 text-left">
                                            ID User
                                        </th>
                                        <th className="w-[25%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
                                            Nama Staff
                                        </th>
                                        <th className="w-[26%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
                                            Email
                                        </th>
                                        <th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
                                            No HP
                                        </th>
                                        <th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
                                            Jabatan
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user.app_id}>
                                            <td className="w-[10%] border border-x-0 border-t-0 border-grey-bone p-4">
                                                {user.code}
                                            </td>
                                            <td className="w-[25%] border border-x-0 border-t-0 border-grey-bone p-4">
                                                {user.name}
                                            </td>
                                            <td className="w-[26%] border border-x-0 border-t-0 border-grey-bone p-4">
                                                {user.email}
                                            </td>
                                            <td className="w-[15%] border border-x-0 border-t-0 border-grey-bone p-4">
                                                {user.phone_number}
                                            </td>
                                            <td className="w-[15%] border border-x-0 border-t-0 border-grey-bone p-4">
                                                {user.occupation}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <CustomButton
                            type="button"
                            variant={'outline_ui'}
                            text="Tambah Staff"
                            className="w-fit border-blue-ui bg-blue-light text-blue-process"
                        />
                    </div>
                </div>
            </DesktopLayout>
        </div>
    );
}
