import { cn } from '@/lib/utils';
import { Button } from './ui/button';

export default function CustomButton({
    useIcon = false,
    text,
    onClick,
    variant,
    type = 'button',
    disabled = false,
    className,
}: {
    useIcon?: boolean;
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
}) {
    return (
        <Button
            type={type}
            onClick={onClick}
            variant={variant}
            disabled={disabled}
            className={cn('w-full rounded-[8px] px-4 py-3.5', className)}
        >
            <p className="text-[13px] font-semibold">{text}</p>
        </Button>
    );
}
