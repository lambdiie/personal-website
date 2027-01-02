import { getCloudflareContext } from "@opennextjs/cloudflare";
import { type NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
	try {
		const formData = await request.formData();
		const username = formData.get("username");
		const imageData = formData.get("image_data");

		if (typeof username !== "string" || !(imageData instanceof File)) {
			return NextResponse.json(
				{ error: "Username and image_data are required" },
				{ status: 400 },
			);
		}

		// Access Cloudflare D1 database binding
		const { env } = getCloudflareContext();
		const db = env.DB;
		const imageBuffer = await imageData.arrayBuffer();

		// Insert into D1
		const result = await db
			.prepare("INSERT INTO Doodleboard (username, image_data) VALUES (?, ?)")
			.bind(username, imageBuffer)
			.run();

		return NextResponse.json({
			success: true,
			result,
		});
	} catch (error) {
		return NextResponse.json(
			{ error: `Failed to insert into doodleboard: ${error}` },
			{ status: 500 },
		);
	}
}

export async function GET() {
	try {
		const { env } = getCloudflareContext();
		const db = env.DB;

		const result = await db
			.prepare(
				"SELECT id, username FROM Doodleboard WHERE status='approved' ORDER BY created_at DESC",
			)
			.all();

		return NextResponse.json(result);
	} catch (error) {
		return NextResponse.json(
			{ error: `Failed to get doodleboard results: ${error}` },
			{ status: 500 },
		);
	}
}
