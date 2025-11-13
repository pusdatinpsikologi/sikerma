import { cn } from '@/lib/utils';
import { Button } from './ui/button';

export default function CustomButton({
    text,
    onClick,
    variant,
    type = 'button',
    disabled = false,
    className,
    useRightIcon = false,
    form,
}: {
    text: string;
    onClick?: () => void;
    variant:
        | 'link'
        | 'default'
        | 'destructive'
        | 'outline'
        | 'secondary'
        | 'ghost'
        | 'outline_ui'
        | 'primary_ui'
        | 'secondary_ui'
        | null
        | undefined;
    type?: 'button' | 'submit' | 'reset' | undefined;
    disabled?: boolean;
    className?: string;
    useRightIcon?: boolean;
    form?: string | undefined;
}) {
    return (
        <Button
            type={type}
            onClick={onClick}
            variant={variant}
            disabled={disabled}
            form={form}
            className={cn('w-full rounded-[8px] px-4 py-3.5', className)}
        >
            <p className="flex gap-2 font-inter text-[13px] font-semibold">
                {text}
                {useRightIcon && (
                    <img
                        src="/chevron-right-green.svg"
                        alt="Chevron Right"
                        className="my-auto h-2 w-2"
                    />
                )}
            </p>
        </Button>
    );
}
