export const APPS = {
	home: {
		name: "Home",
		icon: "/icons/racket.webp",
		route: "/home",
		initialPosition: { x: 50, y: 50 },
		initialSize: { w: 1200, h: 600 },
		type: "inline",
		singleton: true,
	},
	projects: {
		name: "Projects",
		icon: "/icons/github.webp",
		route: "https://www.youtube.com/embed/dQw4w9WgXcQ",
		initialPosition: { x: 100, y: 100 },
		initialSize: { w: 560, h: 420 },
		type: "iframe",
		singleton: true,
	},
	videos: {
		name: "Videos",
		icon: "/icons/youtube.webp",
		route: "https://www.youtube.com/embed/dQw4w9WgXcQ",
		initialPosition: { x: 100, y: 100 },
		initialSize: { w: 560, h: 420 },
		type: "iframe",
		singleton: true,
	},
	art: {
		name: "Art",
		icon: "/icons/instagram.webp",
		route: "https://www.youtube.com/embed/dQw4w9WgXcQ",
		initialPosition: { x: 100, y: 100 },
		initialSize: { w: 560, h: 420 },
		type: "iframe",
		singleton: true,
	},
} as const satisfies Record<AppId, AppMeta>;

export const APP_LIST = Object.entries(APPS) as [AppId, AppMeta][];
