import { cn } from '@/lib/utils';
import type { CustomSelectboxInterface, PartnerList } from '@/types';
import { v4 as uuidv4 } from 'uuid';
import { Label } from './ui/label';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from './ui/select';

export default function CustomSelectbox({
    labelID,
    labelName,
    selectID,
    onValueChange,
    defaultValue,
    items,
    disabled = false,
    name,
    hidden = false,
    className,
    children,
}: {
    labelID: string;
    labelName: string;
    selectID: string;
    onValueChange?: (e: string) => void;
    defaultValue?: string;
    items: CustomSelectboxInterface[] | PartnerList[];
    disabled?: boolean;
    name?: string;
    hidden?: boolean;
    className?: string;
    children?: React.ReactNode;
}) {
    return (
        <div className="flex w-full flex-col gap-2">
            <Label
                htmlFor={labelID}
                className={`text-xs text-soft-gray ${hidden && 'hidden'}`}
            >
                {labelName}
            </Label>
            <Select
                onValueChange={onValueChange}
                defaultValue={defaultValue}
                disabled={disabled}
                name={name}
            >
                <SelectTrigger
                    className={cn(
                        'rounded-none border-t-0 border-r-0 border-b-2 border-l-0 shadow-none outline-0 focus:border-blue-sky focus:ring-0 data-[placeholder]:text-muted-foreground',
                        className,
                    )}
                >
                    <SelectValue placeholder="Pilih" />
                </SelectTrigger>
                <SelectContent id={selectID}>
                    <SelectGroup>
                        {items.length > 0 ? (
                            items.map((item) => (
                                <SelectItem
                                    value={item.name as string}
                                    key={uuidv4()}
                                >
                                    {item.name}
                                </SelectItem>
                            ))
                        ) : (
                            <SelectLabel className="text-gray-400">
                                Belum ada data.
                            </SelectLabel>
                        )}
                    </SelectGroup>
                </SelectContent>
            </Select>
            {children}
        </div>
    );
}
