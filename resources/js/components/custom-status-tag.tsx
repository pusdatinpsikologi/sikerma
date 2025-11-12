import { cn } from '@/lib/utils';

export default function CustomStatusTag({
    status,
    classNames,
}: {
    status: string;
    classNames?: string;
}) {
    return (
        <div
            className={cn(
                'rounded-[40px] py-1.5 pr-10 pl-[15px] font-inter text-white',
                classNames,
            )}
        >
            <p className="text-xs font-semibold">{status}</p>
        </div>
    );
}
