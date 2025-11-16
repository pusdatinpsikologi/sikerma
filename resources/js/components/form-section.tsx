import { cn } from '@/lib/utils';

export default function FormSection({
    name,
    useAnotherElement,
    children,
    className,
}: {
    name: string;
    useAnotherElement?: boolean;
    children?: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('w-full px-3', className)}>
            <div
                className={`rounded-[45px] bg-blue-pale px-5 py-2 font-inter text-[18px] font-medium shadow-section ${useAnotherElement && 'flex justify-between'}`}
            >
                <p className="my-auto">{name}</p>
                {useAnotherElement && children}
            </div>
        </div>
    );
}
