import { cn } from '@/lib/utils';

export default function CustomTag({
    classNames,
    children,
}: {
    classNames?: string;
    children: React.ReactNode;
}) {
    return (
        <div
            className={cn(
                'rounded-[40px] py-1.5 pl-[15px] font-inter text-white',
                classNames,
            )}
        >
            {children}
        </div>
    );
}
