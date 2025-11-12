import { cn } from '@/lib/utils';

export default function CustomStatusTag({
    status,
    classNames,
    classNameText,
}: {
    status: string;
    classNames?: string;
    classNameText?: string;
}) {
    return (
        <div
            className={cn(
                'rounded-[40px] py-1.5 pl-[15px] font-inter text-white',
                classNames,
            )}
        >
            <p className={cn('text-xs font-semibold', classNameText)}>
                {status}
            </p>
        </div>
    );
}
