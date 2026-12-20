type ButtonSize = "sm" | "md" | "lg";

const sizeClasses: Record<ButtonSize, string> = {
	sm: "justify-center p-1 text-sm leading-none rounded-md",
	md: "w-fit h-fit px-4 py-1 rounded-md",
	lg: "w-fit h-fit px-6 py-2 rounded-md",
};

export default function Button({
	children,
	className,
	onClick,
	size = "md",
	"aria-expanded": ariaExpanded,
	"aria-controls": ariaControls,
}: {
	children: React.ReactNode;
	className?: string;
	onClick?: () => void;
	size?: ButtonSize;
	"aria-expanded"?: boolean;
	"aria-controls"?: string;
}) {
	return (
		<button
			type="button"
			className={`flex items-center gap-2 bg-light-blue border-2 border-outline text-outline ${sizeClasses[size]} ${className || ""}`}
			onClick={onClick}
			aria-expanded={ariaExpanded}
			aria-controls={ariaControls}
		>
			{children}
		</button>
	);
}
