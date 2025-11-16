import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';

export default function CustomBreadcrumbDesktop({
    text,
    href,
    className,
}: {
    text: string;
    href: string;
    className?: string;
}) {
    return (
        <Link href={href}>
            <div className="flex gap-4">
                <img
                    src="/chevron-left-blue.svg"
                    alt="Chevron left blue"
                    className="my-auto"
                />
                <p className={cn('font-inter', className)}>{text}</p>
            </div>
        </Link>
    );
}
