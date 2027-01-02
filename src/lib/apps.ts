import ComingSoon from "@/components/apps/ComingSoon";
import Doodleboard from "@/components/apps/Doodleboard";
import Home from "@/components/apps/Home";
import Projects from "@/components/apps/Projects";
import CanvasDraw from "@/components/doodleboard/CanvasDraw";

export const APPS = {
	home: {
		name: "Home",
		icon: "/icons/racket-chan.webp",
		component: Home,
		initialPosition: { x: 350, y: 50 },
		initialSize: { w: 960, h: 540 },
	},
	projects: {
		name: "Projects",
		icon: "/icons/github.webp",
		component: Projects,
		initialPosition: { x: 100, y: 100 },
		initialSize: { w: 960, h: 540 },
	},
	videos: {
		name: "Videos",
		icon: "/icons/youtube.webp",
		component: ComingSoon,
		initialPosition: { x: 200, y: 200 },
		initialSize: { w: 960, h: 540 },
	},
	art: {
		name: "Art",
		icon: "/icons/instagram.webp",
		component: ComingSoon,
		initialPosition: { x: 500, y: 150 },
		initialSize: { w: 960, h: 540 },
	},
	doodleboard: {
		name: "Doodleboard",
		icon: "/icons/notepad.webp",
		component: Doodleboard,
		initialPosition: { x: 300, y: 100 },
		initialSize: { w: 960, h: 540 },
	},
	paint: {
		name: "Paint",
		icon: "/icons/links.webp",
		component: CanvasDraw,
		initialPosition: { x: 500, y: 0 },
		initialSize: { w: 600, h: 650 },
	},
} as const satisfies Record<AppId, AppMeta>;

export const APP_LIST = Object.entries(APPS) as [AppId, AppMeta][];
