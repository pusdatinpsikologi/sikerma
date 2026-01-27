import type { PieChartData } from "@/types";
import { useState, useEffect } from "react";

const SIZE = 200;
const STROKE_WIDTH = 30;
const DURATION = 800;

export default function PieChart({
	totalData,
	data,
	isAnimationActive = true,
}: { totalData: number; data: PieChartData[]; isAnimationActive?: boolean }) {
	const setFillByCategory = (category: string) => {
		if (category === "Akademik" || category === "Individu") return "#007DC3";
		if (category === "Non Akademik" || category === "PT (Perseroan Terbatas)")
			return "#FFD503";
		if (category === "Universitas/Perguruan Tinggi") return "#CC4746";
		if (category === "Kementerian/Lembaga Pemerintah") return "#00BAA0";
		if (category === "Yayasan") return "#a7c3e0";
		return "#0ea2cf";
	};

	data = data.map((item) => ({
		...item,
		fill: setFillByCategory(item.name),
	}));

	const [progress, setProgress] = useState(isAnimationActive ? 0 : 1);
	const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
	const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

	const radius = (SIZE - STROKE_WIDTH) / 2;
	const circumference = 2 * Math.PI * radius;
	const total = data.reduce((sum, item) => sum + item.value, 0);

	useEffect(() => {
		if (!isAnimationActive) return;

		let start: number | null = null;
		const animate = (timestamp: number) => {
			if (!start) start = timestamp;
			const newProgress = Math.min((timestamp - start) / DURATION, 1);
			setProgress(newProgress);
			if (newProgress < 1) requestAnimationFrame(animate);
		};
		requestAnimationFrame(animate);
	}, [isAnimationActive]);

	const handleMouseMove = (e: React.MouseEvent, index: number) => {
		setHoveredIndex(index);
		setMousePos({ x: e.clientX, y: e.clientY });
	};

	let currentAngle = -90;

	return (
		<div className="flex gap-10">
			<div style={{ position: "relative", width: SIZE, height: SIZE }}>
				<svg width={SIZE} height={SIZE}>
					<title>doughnut chart</title>
					{data.map((item, index) => {
						if (item.value === 0) return null;
						const percentage = item.value / total;
						const strokeDasharray = `${circumference * percentage * progress} ${circumference}`;
						const rotation = currentAngle;
						currentAngle += percentage * 360;

						return (
							<g key={item.name}>
								<circle
									cx={SIZE / 2}
									cy={SIZE / 2}
									r={radius}
									fill="none"
									stroke={item.fill}
									strokeWidth={STROKE_WIDTH}
									strokeDasharray={strokeDasharray}
									strokeLinecap="round"
									opacity={
										hoveredIndex === null || hoveredIndex === index ? 1 : 0.4
									}
									style={{
										transform: `rotate(${rotation}deg)`,
										transformOrigin: "center",
										cursor: "pointer",
										transition: "opacity 0.2s",
									}}
									onMouseMove={(e) => handleMouseMove(e, index)}
									onMouseLeave={() => setHoveredIndex(null)}
								/>
							</g>
						);
					})}
				</svg>

				<div
					style={{
						position: "absolute",
						top: "50%",
						left: "50%",
						transform: "translate(-50%, -50%)",
						fontSize: "48px",
						fontWeight: "bold",
						color: "#007DC3",
						opacity: progress,
					}}
				>
					{totalData}
				</div>
			</div>

			{/* Legend */}
			<div className="flex flex-col gap-5 my-auto">
				{data.map((item, index) => (
					<div
						key={item.name}
						style={{
							display: "flex",
							alignItems: "center",
							gap: "8px",
							cursor: "pointer",
							opacity:
								hoveredIndex === null || hoveredIndex === index ? 1 : 0.5,
							transition: "opacity 0.2s",
						}}
						onMouseEnter={() => setHoveredIndex(index)}
						onMouseLeave={() => setHoveredIndex(null)}
					>
						<div
							style={{
								backgroundColor: item.fill,
							}}
							className="w-4 h-4 rounded-[2px]"
						/>
						<span style={{ fontSize: "14px", color: "#333" }}>
							{item.name}: {item.value}
						</span>
					</div>
				))}
			</div>

			{/* Tooltip */}
			{hoveredIndex !== null && (
				<div
					style={{
						position: "fixed",
						left: mousePos.x + 10,
						top: mousePos.y + 10,
						backgroundColor: "white",
						color: "#333",
						padding: "8px 12px",
						borderRadius: "4px",
						fontSize: "14px",
						pointerEvents: "none",
						zIndex: 1000,
						boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
					}}
				>
					<strong>{data[hoveredIndex].name}</strong>
					<div>{data[hoveredIndex].value}</div>
				</div>
			)}
		</div>
	);
}
