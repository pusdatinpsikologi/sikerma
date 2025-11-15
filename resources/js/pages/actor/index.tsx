import CustomButton from '@/components/custom-button';
import CustomFilter from '@/components/custom-filter';
import CustomTab from '@/components/custom-tab';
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
            '/user',
            { search: query || undefined },
            { preserveState: true, preserveScroll: true },
        );
    }, 300);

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
                                    placeholder="Cari Pengguna"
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
                                />
                            </div>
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
                                                    className="pointer-events-auto my-auto"
                                                >
                                                    <div className="flex justify-between">
                                                        {user.role}
                                                        <img
                                                            src="/edit-icon.svg"
                                                            alt="Edit Icon"
                                                            className="h-3.5 w-3.5"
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
