import { cn } from '@/lib/utils';
import { Label } from './ui/label';

export default function CustomLabelInput({
    labelID,
    labelName,
    inputID,
    onChangeInput,
    name,
    type = 'text',
    className,
    hideLabel = false,
    defaultValue,
    disabled,
    children,
}: {
    labelID: string;
    labelName: string;
    inputID: string;
    onChangeInput?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    name?: string;
    type?: string;
    className?: string;
    hideLabel?: boolean;
    defaultValue?: string | number | readonly string[] | undefined;
    disabled?: boolean;
    children?: React.ReactNode;
}) {
    return (
        <div className="flex w-full flex-col gap-2">
            <Label
                htmlFor={labelID}
                className={`text-xs text-soft-gray ${hideLabel && 'hidden'}`}
            >
                {labelName}
            </Label>
            <input
                type={type}
                autoComplete="off"
                id={inputID}
                className={cn(
                    'border-t-0 border-r-0 border-b-2 border-l-0 p-0 shadow-none outline-0 focus:border-blue-sky focus:ring-0',
                    className,
                )}
                onChange={onChangeInput}
                name={name}
                defaultValue={defaultValue}
                disabled={disabled}
            />
            {children}
        </div>
    );
}
