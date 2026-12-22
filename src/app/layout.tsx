import type { Metadata } from "next";
import { Fredoka, Mochiy_Pop_One, VT323 } from "next/font/google";
import "./globals.css";

const vt323 = VT323({
	weight: "400",
	variable: "--font-vt323",
	subsets: ["latin"],
});

const mochiyPopOne = Mochiy_Pop_One({
	weight: "400",
	variable: "--font-mochiy-pop-one",
	subsets: ["latin"],
});

const fredoka = Fredoka({
	weight: "400",
	variable: "--font-fredoka",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "lambdiieOS",
	description: "lambdiie's personal website",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<head>
				<link rel="icon" type="image/x-icon" href="/favicon.ico" />
			</head>
			<body
				className={`${vt323.variable} ${mochiyPopOne.variable} ${fredoka.variable} antialiased`}
			>
				{children}
			</body>
		</html>
	);
}
