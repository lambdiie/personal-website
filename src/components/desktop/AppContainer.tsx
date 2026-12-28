import { APP_LIST } from "@/lib/apps";
import AppIcon from "./AppIcon";

export default function AppContainer() {
	return (
		<div className="absolute inset-0 flex flex-col flex-wrap content-start overflow-y-auto p-4">
			{APP_LIST.map(([id, appMeta]) => (
				<AppIcon id={id} img={appMeta.icon} name={appMeta.name} key={id} />
			))}
		</div>
	);
}
