declare module "*.mdx" {
	export const metadata: {
		title: string;
		description: string;
		tags: string[];
		github?: string;
		link?: string;
		image?: string;
		featured?: boolean;
	};
}
