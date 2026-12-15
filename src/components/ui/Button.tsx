type ButtonSize = "sm" | "md" | "lg";

const sizeClasses: Record<ButtonSize, string> = {
	sm: "justify-center p-1 text-sm leading-none rounded-md shadow-[0_2px_0]",
	md: "w-fit h-fit px-4 py-1 rounded-xl shadow-[0_4px_0] ",
	lg: "w-fit h-fit px-6 py-2 rounded-xl shadow-[0_4px_0] ",
};

export default function Button({
	children,
	className,
	onClick,
	size = "md",
}: {
	children: React.ReactNode;
	className?: string;
	onClick?: () => void;
	size?: ButtonSize;
}) {
	return (
		<button
			type="button"
			className={`flex items-center gap-2 bg-light-blue border-2 border-outline shadow-outline ${sizeClasses[size]} ${className || ""}`}
			onClick={onClick}
		>
			{children}
		</button>
	);
}
