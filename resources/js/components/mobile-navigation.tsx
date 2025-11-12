import { Link, usePage } from '@inertiajs/react';

export default function MobileNavigation() {
    const { url } = usePage();
    console.log(url.includes('/cooperative-contract'));
    return (
        <div className="fixed bottom-0 z-20 w-full lg:hidden">
            <div className="flex justify-between">
                <img
                    src="/left-subtract.svg"
                    alt="Left Subtract"
                    className="w-[37px]"
                />
                <img
                    src="/right-subtract.svg"
                    alt="Left Subtract"
                    className="w-[37px]"
                />
            </div>
            <div className="m-auto flex w-full justify-around gap-4 bg-blue-ui px-2 py-3 font-be-vietnam-pro text-white">
                <Link
                    href="/"
                    prefetch="click"
                    className={`flex-1 space-y-1 rounded-[18px] px-3 py-2 ${url === '/' && 'bg-white-hover'}`}
                >
                    <div>
                        <img
                            src="/dashboard.svg"
                            alt="Dashboard Icon"
                            className="m-auto w-5"
                        />
                    </div>
                    <p className="text-center text-xs font-semibold">
                        Dashboard
                    </p>
                </Link>
                <Link
                    href="/activity"
                    prefetch="click"
                    className={`flex-1 space-y-1 rounded-[18px] px-3 py-2 ${url === '/activity' && 'bg-white-hover'}`}
                >
                    <div>
                        <img
                            src="/baggage.svg"
                            alt="Baggage Icon"
                            className="m-auto w-5"
                        />
                    </div>
                    <p className="text-center text-xs font-semibold">
                        Kegiatan
                    </p>
                </Link>
                <Link
                    href="/cooperative-contract"
                    prefetch="click"
                    className={`flex-1 space-y-1 rounded-[18px] px-3 py-2 ${(url.includes('cooperative-contract') || url.includes('/proposal-submission')) && 'bg-white-hover'}`}
                >
                    <div>
                        <img
                            src="/quill.svg"
                            alt="Quill Editor Icon"
                            className="m-auto w-5"
                        />
                    </div>
                    <p className="text-center text-xs font-semibold">
                        Kerjasama
                    </p>
                </Link>
                <Link
                    href="/user/detail"
                    prefetch="click"
                    className={`flex-1 space-y-1 rounded-[18px] px-3 py-2 ${url === '/user/detail' && 'bg-white-hover'}`}
                >
                    <div>
                        <img
                            src="/profile.svg"
                            alt="Profile Icon"
                            className="m-auto w-5"
                        />
                    </div>
                    <p className="text-center text-xs font-semibold">Profile</p>
                </Link>
            </div>
        </div>
    );
}
