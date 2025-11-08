import HeaderDesktop from '@/components/header-desktop';

export default function DesktopLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="hidden lg:block">
            <HeaderDesktop isAuthenticated={true} />

            <div className="relative">
                <div className="absolute w-full">
                    <img
                        src="/sikerma-bg-desktop.png"
                        alt="Sikerma Background Desktop"
                        className="h-auto w-full"
                    />
                </div>
            </div>
            <div className="min-h-screen">
                {children}

                <div className="fixed bottom-10 z-20 w-full">
                    <div className="flex w-full items-center justify-center gap-6 px-[220px]">
                        <div className="space-y-1 rounded-[60px] bg-[#1982D221] px-7 py-5">
                            <div>
                                <img
                                    src="/dashboard-blue.svg"
                                    alt="Dashboard Blue Icon"
                                    className="m-auto w-6"
                                />
                            </div>
                            <span className="font-semibold text-blue-ui">
                                Dashboard
                            </span>
                        </div>
                        <div className="flex w-[60%] justify-evenly rounded-[70px] bg-blue-ui p-[19px] font-be-vietnam-pro text-white">
                            <div className="space-y-1">
                                <div>
                                    <img
                                        src="/baggage.svg"
                                        alt="Baggage Icon"
                                        className="m-auto w-6"
                                    />
                                </div>
                                <span className="font-semibold">Project</span>
                            </div>
                            <div className="space-y-1">
                                <div>
                                    <img
                                        src="/quill.svg"
                                        alt="Quill Editor Icon"
                                        className="m-auto w-6"
                                    />
                                </div>
                                <span className="font-semibold">Kerjasama</span>
                            </div>
                            <div className="space-y-1">
                                <div>
                                    <img
                                        src="/evaluation.svg"
                                        alt="Evaluation Icon"
                                        className="m-auto w-6"
                                    />
                                </div>
                                <span className="font-semibold">Evaluasi</span>
                            </div>
                            <div className="space-y-1">
                                <div>
                                    <img
                                        src="/users.svg"
                                        alt="Users Icon"
                                        className="m-auto w-6"
                                    />
                                </div>
                                <span className="font-semibold">Pengguna</span>
                            </div>
                            <div className="space-y-1">
                                <div>
                                    <img
                                        src="/help.svg"
                                        alt="Users Icon"
                                        className="m-auto w-6"
                                    />
                                </div>
                                <span className="font-semibold">Bantuan</span>
                            </div>
                        </div>
                        <div className="space-y-1 rounded-[60px] bg-[#1982D221] px-10 py-5">
                            <div>
                                <img
                                    src="/profile-blue.svg"
                                    alt="Profile Blue Icon"
                                    className="m-auto w-6"
                                />
                            </div>
                            <span className="font-semibold text-blue-ui">
                                Profile
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
