import { cn } from '@/lib/utils';

export default function CustomFilePreview({
    children,
    classNames,
}: {
    children: React.ReactNode;
    classNames?: string;
}) {
    return (
        <div
            className={cn(
                'flex gap-3 rounded-xl bg-blue-light p-2.5 font-inter',
                classNames,
            )}
        >
            <img
                src="/doc.svg"
                alt="Doc Icon"
                className="my-auto h-[19px] w-[19px]"
            />
            {children}
        </div>
    );
}
