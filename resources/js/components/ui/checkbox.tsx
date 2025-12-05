import type * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";

import { cn } from "@/lib/utils";

interface CheckboxProps
	extends React.ComponentProps<typeof CheckboxPrimitive.Root> {
	isUseSmallIcon?: boolean;
}

function Checkbox({
	className,
	isUseSmallIcon = false,
	...props
}: CheckboxProps) {
	return (
		<CheckboxPrimitive.Root
			data-slot="checkbox"
			className={cn(
				"peer border-input data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
				className,
			)}
			{...props}
		>
			<CheckboxPrimitive.Indicator
				data-slot="checkbox-indicator"
				className="flex items-center justify-center text-current transition-none"
			>
				{!isUseSmallIcon && (
					<img
						src="/check-white.svg"
						alt="Check White Icon"
						className="h-4 w-4"
					/>
				)}
				{isUseSmallIcon && (
					<img
						src="/checklist-small-white.svg"
						alt="Checklist Small White Icon"
						className="h-3 w-3"
					/>
				)}
			</CheckboxPrimitive.Indicator>
		</CheckboxPrimitive.Root>
	);
}

export { Checkbox };
