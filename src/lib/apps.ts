import ComingSoon from "@/components/apps/ComingSoon";
import Doodleboard from "@/components/apps/Doodleboard";
import Home from "@/components/apps/Home";
import Paint from "@/components/apps/Paint";
import Projects from "@/components/apps/Projects";

export const APPS = {
	home: {
		name: "Home",
		icon: "/icons/racket-chan.webp",
		component: Home,
		initialPosition: { x: 350, y: 50 },
		initialSize: { w: 960, h: 540 },
		singleton: true,
	},
	projects: {
		name: "Projects",
		icon: "/icons/github.webp",
		component: Projects,
		initialPosition: { x: 100, y: 100 },
		initialSize: { w: 960, h: 540 },
		singleton: true,
	},
	videos: {
		name: "Videos",
		icon: "/icons/youtube.webp",
		component: ComingSoon,
		initialPosition: { x: 200, y: 200 },
		initialSize: { w: 960, h: 540 },
		singleton: true,
	},
	art: {
		name: "Art",
		icon: "/icons/instagram.webp",
		component: ComingSoon,
		initialPosition: { x: 500, y: 150 },
		initialSize: { w: 960, h: 540 },
		singleton: true,
	},
	doodleboard: {
		name: "Doodleboard",
		icon: "/icons/notepad.webp",
		component: Doodleboard,
		initialPosition: { x: 300, y: 100 },
		initialSize: { w: 960, h: 540 },
		singleton: true,
	},
	paint: {
		name: "Paint",
		icon: "/icons/paint.webp",
		component: Paint,
		initialPosition: { x: 500, y: 0 },
		initialSize: { w: 600, h: 650 },
		singleton: true,
	},
} as const satisfies Record<AppId, AppMeta>;

export const APP_LIST = Object.entries(APPS) as [AppId, AppMeta][];
