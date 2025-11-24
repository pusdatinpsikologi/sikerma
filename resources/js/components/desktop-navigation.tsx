import { Link, router, usePage } from '@inertiajs/react';

export default function DesktopNavigation() {
    const { url } = usePage();
    return (
        <div className="fixed bottom-5 z-20 w-full bg-linear-[360deg,#ffffff_-8.18%,rgba(255,255,255,0.97482)_72.95%,rgba(255,255,255,0)_100%]">
            <div className="flex w-full items-center justify-center gap-6 px-[150px]">
                <Link
                    className="space-y-1 rounded-[60px] bg-[#1982D221] px-7 py-5"
                    href="/"
                    prefetch="click"
                >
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
                </Link>
                <div className="flex w-[60%] gap-[25px] rounded-[70px] bg-blue-ui px-10 py-2.5 font-be-vietnam-pro text-white">
                    <Link
                        className={`flex-1 space-y-1 rounded-[18px] px-3 py-2 hover:bg-white-hover ${url.includes('activity') && !url.includes('evaluation') && 'bg-white-hover'}`}
                        href="/activity"
                        prefetch="click"
                    >
                        <div>
                            <img
                                src="/baggage.svg"
                                alt="Baggage Icon"
                                className="m-auto w-6"
                            />
                        </div>
                        <p className="text-center font-semibold">Kegiatan</p>
                    </Link>
                    <Link
                        className={`flex-1 space-y-1 rounded-[18px] px-3 py-2 hover:bg-white-hover ${url.includes('cooperative-contract') && 'bg-white-hover'}`}
                        href="/cooperative-contract"
                        prefetch="click"
                    >
                        <div>
                            <img
                                src="/quill.svg"
                                alt="Quill Editor Icon"
                                className="m-auto w-6"
                            />
                        </div>
                        <p className="text-center font-semibold">Kerjasama</p>
                    </Link>
                    <Link
                        className={`flex-1 space-y-1 rounded-[18px] px-3 py-2 hover:bg-white-hover ${url.includes('evaluation') && 'bg-white-hover'}`}
                        href="/activity-evaluation"
                        prefetch="click"
                    >
                        <div>
                            <img
                                src="/evaluation.svg"
                                alt="Evaluation Icon"
                                className="m-auto w-6"
                            />
                        </div>
                        <p className="text-center font-semibold">Evaluasi</p>
                    </Link>
                    <Link
                        className={`flex-1 space-y-1 rounded-[18px] px-3 py-2 hover:bg-white-hover ${url.includes('user') && 'bg-white-hover'}`}
                        href="/user"
                        prefetch="click"
                    >
                        <div>
                            <img
                                src="/users.svg"
                                alt="Users Icon"
                                className="m-auto w-6"
                            />
                        </div>
                        <p className="text-center font-semibold">Pengguna</p>
                    </Link>
                    <Link
                        className={`flex-1 space-y-1 rounded-[18px] px-3 py-2 hover:bg-white-hover ${url === '/help' && 'bg-white-hover'}`}
                    >
                        <div>
                            <img
                                src="/help.svg"
                                alt="Users Icon"
                                className="m-auto w-6"
                            />
                        </div>
                        <p className="text-center font-semibold">Bantuan</p>
                    </Link>
                </div>
                <div className="space-y-1 rounded-[60px] bg-[#1982D221] px-10 py-5">
                    <div>
                        <img
                            src="/profile-blue.svg"
                            alt="Profile Blue Icon"
                            className="m-auto w-6"
                        />
                    </div>
                    <button
                        type="button"
                        className="font-semibold text-blue-ui"
                        onClick={() => router.post('/logout')}
                    >
                        Profile
                    </button>
                </div>
            </div>
        </div>
    );
}
