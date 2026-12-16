"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";

function formatTime() {
	return new Date().toLocaleTimeString([], {
		hour: "numeric",
		minute: "2-digit",
	});
}

export default function Time() {
	const [time, setTime] = useState(formatTime);

	useEffect(() => {
		let timeout: ReturnType<typeof setTimeout>;

		const update = () => setTime(formatTime());

		const scheduleNextMinute = () => {
			const now = new Date();
			const msUntilNextMinute =
				60_000 - (now.getSeconds() * 1000 + now.getMilliseconds());

			timeout = setTimeout(() => {
				update();
				scheduleNextMinute();
			}, msUntilNextMinute);
		};

		update();
		scheduleNextMinute();

		return () => clearTimeout(timeout);
	}, []);

	return (
		<Button>
			<p suppressHydrationWarning>{time}</p>
		</Button>
	);
}
