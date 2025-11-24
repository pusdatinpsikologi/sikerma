import { cn } from '@/lib/utils';

export default function HeaderDesktop({
    isAuthenticated,
    classNames,
}: {
    isAuthenticated: boolean;
    classNames?: string;
}) {
    return (
        <div className="relative">
            <div className="absolute top-0 z-20 hidden lg:left-5 lg:block">
                <img
                    src="/fpsi-logo.svg"
                    alt="Fpsi Logo"
                    className="w-20 lg:w-28"
                />
            </div>

            {!isAuthenticated ? (
                <div className="absolute top-10 right-16 z-20 hidden lg:block">
                    <img
                        src="/sikerma-logo.svg"
                        alt="Sikerma Logo Before Login"
                        className="w-28"
                    />
                </div>
            ) : (
                <div
                    className={cn(
                        'absolute top-12 right-64 z-20 hidden lg:block',
                        classNames,
                    )}
                >
                    <img
                        src="/sikerma-logo-desktop.svg"
                        alt="Sikerma Logo After Login"
                        className="w-36"
                    />
                </div>
            )}
        </div>
    );
}
