"use client";

import { Eraser, PaintBucket, Pen } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Tool = "pen" | "eraser" | "fill";

export default function CanvasDraw() {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);
	const [tool, setTool] = useState<Tool>("pen");
	const [color, setColor] = useState("#000000");
	const [isDrawing, setIsDrawing] = useState(false);

	useEffect(() => {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		if (canvas && ctx) {
			ctx.fillStyle = "#ffffff";
			ctx.fillRect(0, 0, canvas.width, canvas.height);
		}
	}, []);

	const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
		const rect = e.currentTarget.getBoundingClientRect();
		return {
			x: Math.floor(e.clientX - rect.left),
			y: Math.floor(e.clientY - rect.top),
		};
	};

	const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;

		const { x, y } = getPos(e);

		// if (tool === 'fill') {
		//   const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
		//   const floodFill = new FloodFill(imgData);
		//   floodFill.fill(color, x, y, 25); // 25 = color tolerance for anti-aliased edges
		//   ctx.putImageData(floodFill.imageData, 0, 0);
		//   return;
		// }

		setIsDrawing(true);
		ctx.beginPath();
		ctx.moveTo(x, y);
	};

	const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
		if (!isDrawing || tool === "fill") return;
		const ctx = canvasRef.current?.getContext("2d");
		if (!ctx) return;

		const { x, y } = getPos(e);
		ctx.lineCap = "round";
		ctx.lineWidth = 4;
		ctx.strokeStyle = tool === "eraser" ? "#ffffff" : color;
		ctx.lineTo(x, y);
		ctx.stroke();
	};

	return (
		<div className="flex">
			<div className="flex flex-col gap-2 my-2 items-center">
				<ToolButton currentTool={tool} buttonTool="pen" setTool={setTool}>
					<Pen size={16} className="w-4 h-4" />
				</ToolButton>
				<ToolButton currentTool={tool} buttonTool="eraser" setTool={setTool}>
					<Eraser size={16} className="w-4 h-4" />
				</ToolButton>
				<ToolButton currentTool={tool} buttonTool="fill" setTool={setTool}>
					<PaintBucket size={16} className="w-4 h-4" />
				</ToolButton>
				<input
					type="color"
					value={color}
					onChange={(e) => setColor(e.target.value)}
				/>
			</div>
			<canvas
				ref={canvasRef}
				width={500}
				height={500}
				className="border border-gray-300 touch-none"
				onPointerDown={handlePointerDown}
				onPointerMove={handlePointerMove}
				onPointerUp={() => setIsDrawing(false)}
				onPointerLeave={() => setIsDrawing(false)}
			/>
		</div>
	);
}

function ToolButton({
	currentTool,
	buttonTool,
	setTool,
	children,
}: {
	currentTool: Tool;
	buttonTool: Tool;
	setTool: (tool: Tool) => void;
	children: React.ReactNode;
}) {
	return (
		<button
			type="button"
			onClick={() => setTool(buttonTool)}
			className={`p-2 border border-outline ${currentTool === buttonTool ? "selected" : "deselected"}`}
		>
			{children}
		</button>
	);
}
