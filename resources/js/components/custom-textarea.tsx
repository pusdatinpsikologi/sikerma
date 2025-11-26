import { cn } from '@/lib/utils';

export default function CustomTextarea({
    labelID,
    labelName,
    inputID,
    onChangeInput,
    defaultValue,
    children,
    className,
}: {
    labelID: string;
    labelName: string;
    inputID: string;
    onChangeInput: React.ChangeEventHandler<HTMLTextAreaElement> | undefined;
    defaultValue?: string;
    children?: React.ReactNode;
    className?: string;
}) {
    return (
        <div className="flex w-full flex-col gap-2">
            <label htmlFor={labelID} className="text-xs text-soft-gray">
                {labelName}
            </label>
            <textarea
                id={inputID}
                className={cn(
                    'border-t-0 border-r-0 border-b-2 border-l-0 p-0 shadow-none outline-0 focus:border-blue-sky focus:ring-0',
                    className,
                )}
                onChange={onChangeInput}
                defaultValue={defaultValue}
            />
            {children}
        </div>
    );
}
