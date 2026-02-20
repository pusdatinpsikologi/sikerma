import { cn } from "@/lib/utils";
import { Label } from "./ui/label";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

export default function CustomLabelInput({
	labelID,
	labelName,
	inputID,
	onChangeInput,
	name,
	type = "text",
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
			<div className="flex gap-2">
				<Label
					htmlFor={labelID}
					className={`text-xs text-soft-gray ${hideLabel && "hidden"}`}
				>
					{labelName}
				</Label>
				{labelName.toLowerCase() === "periode" && (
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
							<p>Jangka waktu pelaksanaan/kontrak</p>
						</TooltipContent>
					</Tooltip>
				)}
			</div>
			<input
				type={type}
				autoComplete="off"
				id={inputID}
				className={cn(
					"border-t-0 border-r-0 border-b-2 border-l-0 p-0 shadow-none outline-0 focus:border-blue-sky focus:ring-0",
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
