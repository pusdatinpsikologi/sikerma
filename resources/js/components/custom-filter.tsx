import { cn } from '@/lib/utils';
import type { FilterInterface } from '@/types';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from './ui/select';

export default function CustomFilter({
    items,
    placeholder,
    className,
    onValueChange,
}: {
    items: FilterInterface[];
    placeholder: string;
    className?: string;
    onValueChange?: (e: string) => void;
}) {
    return (
        <Select onValueChange={onValueChange}>
            <SelectTrigger
                className={cn(
                    'w-[140px] border-0 bg-transparent shadow-none outline-0 focus:ring-0',
                    className,
                )}
                about="use-default-icon"
            >
                <SelectValue
                    placeholder={placeholder}
                    className="text-black data-[placeholder]:font-inter data-[placeholder]:text-slate-divide-900"
                />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {items.map((item) => (
                        <SelectItem value={item.value} key={item.id}>
                            {item.name}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    );
}
