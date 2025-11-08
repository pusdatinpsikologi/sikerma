export default function MobileNavigation() {
    return (
        <div className="fixed bottom-0 z-20 w-full lg:hidden">
            <div className="flex justify-between">
                <img
                    src="/left-subtract.png"
                    alt="Left Subtract"
                    className="w-[37px]"
                />
                <img
                    src="/right-subtract.png"
                    alt="Left Subtract"
                    className="w-[37px]"
                />
            </div>
            <div className="m-auto flex w-full justify-around gap-[25px] bg-blue-ui p-[19px] font-be-vietnam-pro text-white">
                <div>
                    <img
                        src="/dashboard.svg"
                        alt="Dashboard Icon"
                        className="m-auto w-5"
                    />
                    <span className="text-xs">Dashboard</span>
                </div>
                <div>
                    <img
                        src="/baggage.svg"
                        alt="Baggage Icon"
                        className="m-auto w-5"
                    />
                    <span className="text-xs">Project</span>
                </div>
                <div>
                    <img
                        src="/quill.svg"
                        alt="Quill Editor Icon"
                        className="m-auto w-5"
                    />
                    <span className="text-xs">Kerjasama</span>
                </div>
                <div>
                    <img
                        src="/profile.svg"
                        alt="Profile Icon"
                        className="m-auto w-5"
                    />
                    <span className="text-xs">Profile</span>
                </div>
            </div>
        </div>
    );
}
