import { formatCurrency } from "@/lib/utils";
import type { MonthData, TooltipProps } from "@/types";
import { BarChart, Bar, XAxis, Cell, Tooltip } from "recharts";

const getBarColor = (value: number): string => {
	if (value > 0 && value <= 500000) return "#ffd503";
	if (value > 500000) return "#00baa0";
	return "#e9edf7";
};

const CustomTooltip: React.FC<TooltipProps> = ({ active, payload }) => {
	if (active && payload && payload.length) {
		const value = payload[0].value;
		return (
			<div className="bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200">
				<p className="font-semibold text-gray-800">{payload[0].payload.name}</p>
				<p className="text-sm text-gray-600">Jumlah: {formatCurrency(value)}</p>
			</div>
		);
	}
	return null;
};

const BarChartComponent = ({ data }: { data: MonthData[] }) => {
	return (
		<BarChart
			width={600}
			height={250}
			data={data}
			margin={{ top: 20, right: 30, left: 30, bottom: 5 }}
			barGap={45}
		>
			<XAxis
				dataKey="name"
				axisLine={false}
				tickLine={false}
				tick={{ fill: "#A3AED0", fontSize: 12 }}
			/>
			<Tooltip content={<CustomTooltip />} cursor={false} />
			<Bar dataKey="value" radius={[8, 8, 8, 8]} maxBarSize={32}>
				{data.map((entry) => (
					<Cell key={`cell-${entry.name}`} fill={getBarColor(entry.value)} />
				))}
			</Bar>
		</BarChart>
	);
};

export default BarChartComponent;
