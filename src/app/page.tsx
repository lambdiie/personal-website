import AppContainer from "@/components/desktop/AppContainer";
import WindowContainer from "@/components/desktop/WindowContainer";
import Taskbar from "@/components/taskbar/Taskbar";

export default function Desktop() {
	return (
		<div className="font-pixel flex flex-col w-full h-dvh overflow-hidden">
			<main className="bg-light-blue grow min-h-0 w-full relative">
				<WindowContainer />
				<AppContainer />
			</main>
			<footer className="bg-blue shrink-0 border-t-2 border-t-outline w-full z-50">
				<Taskbar />
			</footer>
		</div>
	);
}
