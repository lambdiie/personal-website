import { useCallback, useRef, useState } from "react";

export function useCanvasHistory(
	canvasRef: React.RefObject<HTMLCanvasElement | null>,
	maxHistory = 50,
) {
	const history = useRef<{ past: ImageData[]; future: ImageData[] }>({
		past: [],
		future: [],
	});
	const limit = Math.max(1, Math.floor(maxHistory));

	const save = useCallback(() => {
		const canvas = canvasRef.current;
		const context = canvas?.getContext("2d");
		if (!canvas || !context) return;

		const past = history.current.past;
		past.push(context.getImageData(0, 0, canvas.width, canvas.height));
		if (past.length > limit) past.shift();

		history.current.future = [];
	}, [canvasRef, limit]);

	const undo = useCallback(() => {
		const canvas = canvasRef.current;
		const context = canvas?.getContext("2d");
		const previous = history.current.past.pop();
		if (!canvas || !context || !previous) return;

		history.current.future.push(
			context.getImageData(0, 0, canvas.width, canvas.height),
		);
		context.putImageData(previous, 0, 0);
	}, [canvasRef]);

	const redo = useCallback(() => {
		const canvas = canvasRef.current;
		const context = canvas?.getContext("2d");
		const next = history.current.future.pop();
		if (!canvas || !context || !next) return;

		history.current.past.push(
			context.getImageData(0, 0, canvas.width, canvas.height),
		);
		context.putImageData(next, 0, 0);
	}, [canvasRef]);

	return { save, undo, redo };
}
