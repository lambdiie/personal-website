"use client";

import { Eraser, PaintBucket, Pen, Redo, Undo } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import useCanvasKeyPress from "@/components/doodleboard/canvas-key-press";
import { useCanvasHistory } from "@/components/doodleboard/history";

export default function CanvasDraw() {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);
	const [tool, setTool] = useState<Tool>("pen");
	const [color, setColor] = useState("#000000");
	const [isDrawing, setIsDrawing] = useState(false);

	const { save, undo, redo } = useCanvasHistory(canvasRef, 50);
	useCanvasKeyPress({ undo, redo, setTool });

	useEffect(() => {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d", { willReadFrequently: true }); // History and fill have many getImageData operations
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

		save();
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
			<div className="flex flex-col gap-2 m-2 items-center">
				<ToolButton
					currentTool={tool}
					buttonTool="pen"
					onClick={() => setTool("pen")}
				>
					<Pen size={16} className="w-4 h-4" />
				</ToolButton>
				<ToolButton
					currentTool={tool}
					buttonTool="eraser"
					onClick={() => setTool("eraser")}
				>
					<Eraser size={16} className="w-4 h-4" />
				</ToolButton>
				<ToolButton
					currentTool={tool}
					buttonTool="fill"
					onClick={() => setTool("fill")}
				>
					<PaintBucket size={16} className="w-4 h-4" />
				</ToolButton>
				<ToolButton onClick={() => undo()}>
					<Undo size={16} className="w-4 h-4" />
				</ToolButton>
				<ToolButton onClick={() => redo()}>
					<Redo size={16} className="w-4 h-4" />
				</ToolButton>
				<input
					type="color"
					value={color}
					onChange={(e) => setColor(e.target.value)}
					className="w-8 h-8 p-0 border-outline border rounded-full cursor-pointer [&::-webkit-color-swatch]:border-none [&::-moz-color-swatch]:border-none"
					style={{ backgroundColor: color }}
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
	onClick,
	children,
}: {
	currentTool?: Tool;
	buttonTool?: Tool;
	onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
	children: React.ReactNode;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={`p-2 border border-outline cursor-pointer ${currentTool && buttonTool && currentTool === buttonTool ? "selected" : "deselected"}`}
		>
			{children}
		</button>
	);
}
