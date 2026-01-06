import { Link } from "@inertiajs/react";

export default function CustomHeader({
	name,
	href,
}: {
	name: string;
	href: string;
}) {
	return (
		<div className="flex flex-col items-center justify-center gap-4">
			<Link href={href} className="absolute left-2" prefetch="click">
				<img
					src="/chevron-left.svg"
					alt="Chevron Left"
					className="h-3.5 w-3.5"
				/>
			</Link>
			<p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
				{name}
			</p>
		</div>
	);
}
