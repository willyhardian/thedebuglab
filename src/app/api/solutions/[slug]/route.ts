import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import client from "@/lib/mongodb";

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const db = client.db("debuglab");

    const { slug } = params;

    // Find the challenge by slug
    const challenge = await db.collection("challenges").findOne({ slug });

    if (!challenge) {
      return NextResponse.json(
        { error: "Challenge not found" },
        { status: 404 }
      );
    }

    // Return only the solution-related fields
    const { expertSolution, bugExplanation, debuggingProcess } = challenge;

    return NextResponse.json({
      expertSolution,
      bugExplanation,
      debuggingProcess,
    });
  } catch (error) {
    console.error("Error fetching solution:", error);
    return NextResponse.json(
      { error: "Failed to fetch solution" },
      { status: 500 }
    );
  }
}
