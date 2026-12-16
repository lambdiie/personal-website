import Image from "next/image";
import RunningAppContainer from "@/components/taskbar/RunningAppContainer";
import Button from "@/components/ui/Button";

export default function Taskbar() {
	return (
		<div className="flex justify-between gap-2 items-center overflow-hidden py-2 px-4">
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
			<RunningAppContainer />
			<div className="flex shrink-0 gap-2">
				<Button>
					<p>Date</p>
				</Button>
				<Button>
					<p>Time</p>
				</Button>
			</div>
		</div>
	);
}
