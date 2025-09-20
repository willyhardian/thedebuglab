import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import client from "@/lib/mongodb";

export async function POST(request: Request) {
  try {
    const db = client.db("debuglab");

    const { challengeSlug, solution } = await request.json();

    if (!challengeSlug || !solution) {
      return NextResponse.json(
        { error: "Challenge slug and solution are required" },
        { status: 400 }
      );
    }

    // Find the challenge by slug
    const challenge = await db
      .collection("challenges")
      .findOne({ slug: challengeSlug });

    if (!challenge) {
      return NextResponse.json(
        { error: "Challenge not found" },
        { status: 404 }
      );
    }

    // Store the student solution
    const studentSolution = {
      challengeId: challenge._id,
      solution,
      submittedAt: new Date(),
    };

    const result = await db
      .collection("studentSolutions")
      .insertOne(studentSolution);

    return NextResponse.json(
      {
        message: "Solution submitted successfully",
        solutionId: result.insertedId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error submitting solution:", error);
    return NextResponse.json(
      { error: "Failed to submit solution" },
      { status: 500 }
    );
  }
}
