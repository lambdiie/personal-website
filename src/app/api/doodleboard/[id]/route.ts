import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";

export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { env } = getCloudflareContext();
		const db = env.DB;

		const { id } = await params;
		const row = await db
			.prepare(
				"SELECT image_data FROM Doodleboard WHERE id = ? AND status = 'approved'",
			)
			.bind(id)
			.first<{ image_data: ArrayBuffer }>();

		if (!row?.image_data)
			return NextResponse.json({ error: "Image not found" }, { status: 404 });

		const bytes = new Uint8Array(row.image_data);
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
