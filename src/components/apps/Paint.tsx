"use client";

import { Download, Eraser, PaintBucket, Pen, Redo, Trash2, Undo } from "lucide-react";
import FloodFill from "q-floodfill";
import { useEffect, useRef, useState } from "react";
import useCanvasKeyPress from "@/components/doodleboard/canvas-key-press";
import { useCanvasHistory } from "@/components/doodleboard/history";
import Button from "@/components/ui/Button";

export default function Paint() {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);
	const [tool, setTool] = useState<CanvasTool>("pen");
	const [color, setColor] = useState("#000000");
	const [brushSize, setBrushSize] = useState(10);
	const [isDrawing, setIsDrawing] = useState(false);
	const [username, setUsername] = useState("");

	const { save, undo, redo, canUndo, canRedo } = useCanvasHistory(
		canvasRef,
		50,
	);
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
		const scaleX = e.currentTarget.width / rect.width;
		const scaleY = e.currentTarget.height / rect.height;
		return {
			x: Math.floor((e.clientX - rect.left) * scaleX),
			y: Math.floor((e.clientY - rect.top) * scaleY),
		};
	};

	const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;

		save();
		const { x, y } = getPos(e);

		if (tool === "fill") {
			const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
			const floodFill = new FloodFill(imgData);
			floodFill.fill(color, x, y, 0);
			ctx.putImageData(floodFill.imageData, 0, 0);
			return;
		}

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
		ctx.lineJoin = "round";
		ctx.lineWidth = brushSize;
		ctx.strokeStyle = tool === "eraser" ? "#ffffff" : color;
		ctx.lineTo(x, y);
		ctx.stroke();
	};

	const handleClearCanvas = () => {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;

		save();
		ctx.fillStyle = "#ffffff";
		ctx.fillRect(0, 0, canvas.width, canvas.height);
	};

	const downloadCanvas = () => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const link = document.createElement("a");
		link.download = "doodle.png";
		link.href = canvas.toDataURL("image/png");
		link.click();
	};

	async function submitCanvas() {
		const canvas = canvasRef.current;
		if (!canvas) return;

		if (!username.trim()) {
			alert("Please enter a username before submitting.");
			return;
		}

		canvas.toBlob(
			async (blob) => {
				if (!blob) return;

				const formData = new FormData();
				formData.append("image_data", blob);
				formData.append("username", username);

				try {
					const response = await fetch("/api/doodleboard", {
						method: "POST",
						body: formData,
					});
					if (!response.ok) {
						const body = await response.text();
						throw new Error(`HTTP ${response.status}: ${body}`);
					}
				} catch (error) {
					console.error("Error submitting canvas: ", error);
					alert("There was an error submitting your doodle. Please try again.");
				} finally {
					alert("Your doodle has been submitted for review! Check back later to see if it has been approved.");
				}
			},
			"image/webp",
			0.8,
		);
	}

	return (
		<div className="flex items-center justify-center w-full h-full text-outline">
			<div className="flex flex-col gap-2 m-2 items-center">
				<ToolButton
					currentTool={tool}
					buttonTool="pen"
					onClick={() => setTool("pen")}
					ariaLabel="Select pen tool"
				>
					<Pen size={16} className="w-4 h-4" />
				</ToolButton>
				<ToolButton
					currentTool={tool}
					buttonTool="eraser"
					onClick={() => setTool("eraser")}
					ariaLabel="Select eraser tool"
				>
					<Eraser size={16} className="w-4 h-4" />
				</ToolButton>
				<ToolButton
					currentTool={tool}
					buttonTool="fill"
					onClick={() => setTool("fill")}
					ariaLabel="Select fill tool"
				>
					<PaintBucket size={16} className="w-4 h-4" />
				</ToolButton>
				<ToolButton onClick={() => undo()} ariaLabel="Undo" disabled={!canUndo}>
					<Undo size={16} className="w-4 h-4" />
				</ToolButton>
				<ToolButton onClick={() => redo()} ariaLabel="Redo" disabled={!canRedo}>
					<Redo size={16} className="w-4 h-4" />
				</ToolButton>
				<ToolButton onClick={downloadCanvas} ariaLabel="Download">
					<Download size={16} className="w-4 h-4" />
				</ToolButton>
				<input
					type="color"
					value={color}
					onChange={(e) => setColor(e.target.value)}
					className="w-8 h-8 p-0 border-outline border rounded-full cursor-pointer [&::-webkit-color-swatch]:border-none [&::-moz-color-swatch]:border-none"
					style={{ backgroundColor: color }}
				/>
			</div>
			<div className="flex flex-col">
				<div className="flex justify-between items-center gap-2">
					<div className="w-64">
						<label
							htmlFor="brush-size"
							className="flex justify-between text-sm"
						>
							Size <span>{brushSize}px</span>
						</label>
						<input
							id="brush-size"
							type="range"
							min={1}
							max={50}
							step={1}
							value={brushSize}
							onChange={(e) => setBrushSize(Number(e.target.value))}
							aria-label="Brush size"
							className="w-full"
						/>
					</div>
					<ToolButton onClick={handleClearCanvas} ariaLabel="Clear canvas">
						<Trash2 size={16} className="w-4 h-4" />
					</ToolButton>
				</div>
				<canvas
					ref={canvasRef}
					width={1000}
					height={1000}
					className="w-125 h-125 border-2 border-outline touch-none"
					onPointerDown={handlePointerDown}
					onPointerMove={handlePointerMove}
					onPointerUp={() => setIsDrawing(false)}
					onPointerLeave={() => setIsDrawing(false)}
				/>
				<div className="flex gap-2 mt-2">
					<input
						type="text"
						placeholder="Enter your username"
						className="border-2 border-outline rounded-md px-2 w-full bg-light-blue"
						value={username}
						onChange={(e) => setUsername(e.target.value)}
					/>
					<Button onClick={submitCanvas}>Submit</Button>
				</div>
			</div>
		</div>
	);
}

function ToolButton({
	currentTool,
	buttonTool,
	onClick,
	children,
	ariaLabel,
	disabled,
}: {
	currentTool?: CanvasTool;
	buttonTool?: CanvasTool;
	onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
	children: React.ReactNode;
	ariaLabel?: string;
	disabled?: boolean;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			aria-label={ariaLabel}
			disabled={disabled}
			className={`p-2 border border-outline ${disabled ? "cursor-not-allowed opacity-50" : "hover:selected"} ${currentTool && buttonTool && currentTool === buttonTool ? "selected" : "deselected"}`}
		>
			{children}
		</button>
	);
}
