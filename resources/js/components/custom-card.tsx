import { cn } from '@/lib/utils';

export default function CustomCard({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'rounded-[15px] bg-white px-[23px] py-[17px] shadow-card',
                className,
            )}
        >
            {children}
        </div>
    );
}
