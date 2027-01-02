"use client";

import { LoaderCircle } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import CenteredComponent from "@/components/ui/CenteredComponent";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { useWindowStore } from "@/store/window-store";

type Response = {
	success: boolean;
	results: Doodle[];
};

type Doodle = {
	id: number;
	username: string;
	image_data: Blob;
};

export default function Doodleboard() {
	const [doodles, setDoodles] = useState<Doodle[] | null>(null);
	const [isLoading, setIsLoading] = useState<boolean>(true);
	const [isError, setIsError] = useState<boolean>(false);

	const open = useWindowStore((state) => state.open);

	useEffect(() => {
		const fetchDoodles = async () => {
			try {
				const res = await fetch("/api/doodleboard");
				if (!res.ok) {
					throw new Error(`HTTP error! Status: ${res.status}`);
				}

				const doodles: Response = await res.json();
				if (!doodles.success) {
					throw new Error(`HTTP error! Status: ${res.status}`);
				}

				setDoodles(doodles.results);
			} catch {
				setIsError(true);
			} finally {
				setIsLoading(false);
			}
		};

		fetchDoodles();
	}, []);

	if (isLoading) {
		return (
			<CenteredComponent>
				<LoaderCircle className="animate-spin" size={48} aria-label="Loading" />
			</CenteredComponent>
		);
	}

	if (isError) {
		return (
			<CenteredComponent>
				<p>An error occurred while fetching the doodleboard data :(</p>
			</CenteredComponent>
		);
	}

	if (!doodles || doodles.length === 0) {
		return (
			<CenteredComponent>
				<p>No doodles yet :(</p>
			</CenteredComponent>
		);
	}

	return (
		<div className="font-pixel bg-white w-full p-8 min-h-full flex flex-col items-center gap-8">
			<Button
				onClick={() => {
					open("paint");
				}}
			>
				Create Doodle
			</Button>
			<FadeIn>
				{doodles.map((doodle) => {
					return (
						<div key={doodle.id} className="flex flex-col items-center">
							<Image
								src={`/api/doodleboard/${doodle.id}`}
								alt={doodle.username}
								width={200}
								height={200}
								loading="lazy"
								className="border border-outline"
							/>
							<p>By: {doodle.username}</p>
						</div>
					);
				})}
			</FadeIn>
		</div>
	);
}
