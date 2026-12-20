import RunningAppContainer from "@/components/taskbar/RunningAppContainer";
import StartMenu from "@/components/taskbar/StartMenu";
import Time from "@/components/taskbar/Time";

export default function Taskbar() {
	return (
		<div className="flex justify-between gap-2 items-center py-2 px-4">
			{/* Start Button */}
			<StartMenu />

			{/* Running Apps */}
			<RunningAppContainer />

			{/* Right Side Tools */}
			<div className="flex shrink-0 gap-2border-l-outline">
				<Time />
			</div>
		</div>
	);
}
