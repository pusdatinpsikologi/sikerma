import { ChevronDownIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { Label } from './ui/label';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

export default function CustomDatepicker({
    labelID,
    labelName,
    open,
    setOpen,
    dateID,
    dateName,
    selected,
    onSelect,
    month,
    children,
    useDefaultIcon = true,
    disabledPopover = false,
    disabled,
}: {
    labelID: string;
    labelName: string;
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    dateID: string;
    dateName: string;
    selected: Date | undefined;
    onSelect: (date: Date | undefined) => void;
    month?: Date | undefined;
    children?: React.ReactNode;
    useDefaultIcon?: boolean;
    disabledPopover?: boolean;
    disabled?: (date: Date) => boolean;
}) {
    return (
        <div className="flex w-full flex-col gap-2">
            <Label htmlFor={labelID} className="text-xs text-soft-gray">
                {labelName}
            </Label>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger
                    asChild
                    disabled={disabledPopover}
                    className="rounded-none border-t-0 border-r-0 border-b-2 border-l-0 bg-transparent shadow-none outline-0 hover:bg-transparent focus:border-blue-sky focus:ring-0"
                >
                    <Button
                        variant="outline"
                        id={dateID}
                        className="justify-between font-normal"
                    >
                        {dateName}

                        {!useDefaultIcon ? (
                            <img
                                src="/calendar.svg"
                                alt="Calendar Icon"
                                className="h-3.5 w-3.5"
                            />
                        ) : (
                            <ChevronDownIcon />
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent
                    className="w-auto overflow-hidden p-0"
                    align="start"
                >
                    <Calendar
                        mode="single"
                        selected={selected}
                        onSelect={onSelect}
                        captionLayout="dropdown"
                        month={month}
                        disabled={disabled}
                    />
                </PopoverContent>
            </Popover>
            {children}
        </div>
    );
}
