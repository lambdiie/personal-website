import Image from "next/image";
import RunningAppContainer from "@/components/taskbar/RunningAppContainer";
import Time from "@/components/taskbar/Time";
import Button from "@/components/ui/Button";

export default function Taskbar() {
	return (
		<div className="flex justify-between gap-2 items-center overflow-hidden py-2 px-4">
			{/* Start Button */}
			<Button className="shrink-0">
				<Image
					src={"/icons/racket.webp"}
					alt={""}
					width={24}
					height={24}
					draggable={false}
				/>
				<p>Start</p>
			</Button>

			{/* Running Apps */}
			<RunningAppContainer />

			{/* Right Side Tools */}
			<div className="flex shrink-0 gap-2border-l-outline">
				<Time />
			</div>
		</div>
	);
}
