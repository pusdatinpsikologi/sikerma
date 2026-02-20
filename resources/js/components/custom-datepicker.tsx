import { ChevronDownIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Label } from "./ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { MessageCircleQuestion } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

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
	onMonthChange,
	startMonth,
	endMonth,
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
	onMonthChange?: (date: Date) => void;
	startMonth?: Date;
	endMonth?: Date;
}) {
	return (
		<div className="flex w-full flex-col gap-2">
			<div className="flex gap-2">
				<Label htmlFor={labelID} className="text-xs text-soft-gray">
					{labelName}
				</Label>

				{labelName.toLowerCase() === "tenggat usulan" && (
					<Tooltip>
						<TooltipTrigger>
							{/* biome-ignore lint/a11y/noSvgWithoutTitle: <explanation> */}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								className="lucide lucide-circle-question-mark-icon lucide-circle-question-mark"
							>
								<circle cx="12" cy="12" r="10" />
								<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
								<path d="M12 17h.01" />
							</svg>
						</TooltipTrigger>
						<TooltipContent>
							{labelName.toLowerCase() === "tenggat usulan" && (
								<p>
									batas waktu hingga usulan ditindaklanjuti. batal otomatis jika
									lewat batas waktu
								</p>
							)}
						</TooltipContent>
					</Tooltip>
				)}
			</div>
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
				<PopoverContent className="w-auto overflow-hidden p-0" align="start">
					<Calendar
						mode="single"
						selected={selected}
						onSelect={onSelect}
						captionLayout="dropdown"
						month={month}
						disabled={disabled}
						onMonthChange={onMonthChange}
						startMonth={startMonth}
						endMonth={endMonth}
					/>
				</PopoverContent>
			</Popover>
			{children}
		</div>
	);
}
