export const APPS = {
	home: {
		name: "Home",
		icon: "/icons/racket-chan.webp",
		route: "/home",
		initialPosition: { x: 350, y: 50 },
		initialSize: { w: 960, h: 540 },
		type: "iframe",
	},
	projects: {
		name: "Projects",
		icon: "/icons/github.webp",
		route: "/projects",
		initialPosition: { x: 100, y: 100 },
		initialSize: { w: 960, h: 540 },
		type: "iframe",
	},
	videos: {
		name: "Videos",
		icon: "/icons/youtube.webp",
		route: "https://www.youtube.com/embed/dQw4w9WgXcQ",
		initialPosition: { x: 100, y: 100 },
		initialSize: { w: 560, h: 420 },
		type: "iframe",
	},
	art: {
		name: "Art",
		icon: "/icons/instagram.webp",
		route: "https://www.youtube.com/embed/dQw4w9WgXcQ",
		initialPosition: { x: 100, y: 100 },
		initialSize: { w: 560, h: 420 },
		type: "iframe",
	},
} as const satisfies Record<AppId, AppMeta>;

export const APP_LIST = Object.entries(APPS) as [AppId, AppMeta][];
