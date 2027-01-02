export default function CenteredComponent({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="font-pixel bg-white w-full min-h-full flex items-center justify-center text-2xl">
			{children}
		</div>
	);
}
