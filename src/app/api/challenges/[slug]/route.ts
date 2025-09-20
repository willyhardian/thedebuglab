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

    // Return the challenge data without the expert solution
    // We don't want to expose the solution in the challenge page
    const {
      expertSolution,
      bugExplanation,
      debuggingProcess,
      ...challengeData
    } = challenge;

    return NextResponse.json(challengeData);
  } catch (error) {
    console.error("Error fetching challenge:", error);
    return NextResponse.json(
      { error: "Failed to fetch challenge" },
      { status: 500 }
    );
  }
}
