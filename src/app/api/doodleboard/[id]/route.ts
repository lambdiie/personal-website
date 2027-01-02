import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";

export async function GET({ params }: { params: Promise<{ id: string }> }) {
	try {
		const { env } = getCloudflareContext();
		const db = env.DB;

    const { id } = await params;
		const row = await db
			.prepare("SELECT image_data FROM Doodleboard WHERE id = ? AND status = 'approved'")
			.bind(id)
			.first<{ image: ArrayBuffer }>();

		if (!row) return NextResponse.json({ error: "Not found" }, { status: 404 });

		const bytes = row.image;
    
		return new NextResponse(bytes, {
			headers: {
				"Content-Type": "image/webp",
				"Cache-Control": "public, max-age=31536000, immutable",
			},
		});
	} catch (error) {
		return NextResponse.json(
			{ error: `Failed to get doodle: ${error}` },
			{ status: 500 },
		);
	}
}
