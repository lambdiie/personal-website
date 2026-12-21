type AppType = "inline" | "iframe";

type AppId = "home" | "projects" | "videos" | "art";

interface AppMeta {
	name: string;
	icon: string;
	route: string;
	initialPosition: { x: number; y: number };
	initialSize: { w: number; h: number };
	type: AppType; // inline/iframe
	singleton?: boolean; // reuse existing window instead of opening another
}
