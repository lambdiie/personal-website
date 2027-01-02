type AppId = "home" | "projects" | "videos" | "art" | "doodleboard" | "paint";

interface AppMeta {
	name: string;
	icon: string;
	component: React.ComponentType;
	initialPosition: { x: number; y: number };
	initialSize: { w: number; h: number };
	singleton?: boolean; // reuse existing window instead of opening another
}

type CanvasTool = "pen" | "eraser" | "fill";
