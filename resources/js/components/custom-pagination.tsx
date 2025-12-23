import { ArrowLeft, ArrowRight } from "lucide-react";

export default function CustomPagination({
	totalItems,
	pageSize = 20,
	currentPage,
	onPageChange,
}: {
	totalItems: number;
	pageSize?: number;
	currentPage: number;
	onPageChange: (page: number) => void;
}) {
	const totalPages = Math.ceil(totalItems / pageSize);

	if (totalPages < 1) return null;

	const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

	return (
		<div className="flex items-center gap-2 text-[#0A0A0A] text-sm">
			{/* Page numbers */}
			<div className="flex border rounded-lg overflow-hidden border-gray-dark">
				{pages.map((page) => (
					<button
						type="button"
						key={page}
						onClick={() => onPageChange(page)}
						className={`px-4 py-2  last:border-r-0 border-r cursor-pointer ${
							page === currentPage
								? "bg-[#F2FAFF] font-semibold"
								: "hover:bg-gray-50"
						}`}
					>
						{page}
					</button>
				))}
			</div>
			<button
				type="button"
				onClick={() => onPageChange(currentPage - 1)}
				disabled={currentPage === 1}
				className="px-3 py-2 border rounded-lg disabled:opacity-40 cursor-pointer"
			>
				<ArrowLeft className="h-4 w-4" />
			</button>
			<button
				type="button"
				onClick={() => onPageChange(currentPage + 1)}
				disabled={currentPage === totalPages}
				className="px-3 py-2 border rounded-lg disabled:opacity-40 cursor-pointer"
			>
				<ArrowRight className="h-4 w-4" />
			</button>
		</div>
	);
}
