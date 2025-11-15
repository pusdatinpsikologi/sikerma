import { cn } from '@/lib/utils';
import type { ChangeEventHandler } from 'react';
import { Input } from './ui/input';

export default function Search({
    placeholder,
    className,
    onChange,
}: {
    placeholder: string;
    className?: string;
    onChange?: ChangeEventHandler<HTMLInputElement> | undefined;
}) {
    return (
        <div className="flex gap-4">
            <div className={cn('relative w-[350px] max-w-[350px]', className)}>
                <img
                    src="/search.svg"
                    alt="Search Icon"
                    className="absolute top-3 left-4 w-4"
                />
                <Input
                    id="search-input"
                    className="w-full rounded-[30px] border-none bg-white py-[13px] pl-10 shadow-search-input placeholder:text-sm placeholder:text-slight-slate placeholder:opacity-50 focus-visible:ring-blue-ui"
                    placeholder={placeholder}
                    onChange={onChange}
                />
            </div>
        </div>
    );
}
