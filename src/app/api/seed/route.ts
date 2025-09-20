import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { Challenge } from "@/lib/models";
import client from "@/lib/mongodb";

// This is a development-only route to seed the database with initial challenge data
export async function GET() {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { error: "This route is only available in development mode" },
      { status: 403 }
    );
  }

  try {
    const db = client.db("debuglab");

    // Check if challenges collection already has data
    const existingChallenges = await db
      .collection("challenges")
      .countDocuments();

    if (existingChallenges > 0) {
      return NextResponse.json(
        { message: "Database already seeded" },
        { status: 200 }
      );
    }

    // Sample challenge data
    const challengeData: Challenge = {
      slug: "backend-bug-1",
      title: "Express Route Handler Error",
      description:
        "The /api/products route returns a 500 error when it should return a list of products. Find the bug!",
      apiInteraction:
        "To test this locally: make a GET request to http://localhost:3000/api/products. Observe the 500 error in your console/Postman.",
      buggyCode: `const express = require('express');
const router = express.Router();

// Sample product data
const products = [
  { id: 1, name: 'Laptop', price: 999.99 },
  { id: 2, name: 'Smartphone', price: 699.99 },
  { id: 3, name: 'Headphones', price: 199.99 }
];

// GET /api/products - Get all products
router.get('/api/products', (req, res) => {
  // Simulate database query
  setTimeout(() => {
    // The bug is here - we're trying to send a response after the function has returned
    return;
    res.json(products);
  }, 100);
});

module.exports = router;`,
      expertSolution: `const express = require('express');
const router = express.Router();

// Sample product data
const products = [
  { id: 1, name: 'Laptop', price: 999.99 },
  { id: 2, name: 'Smartphone', price: 699.99 },
  { id: 3, name: 'Headphones', price: 199.99 }
];

// GET /api/products - Get all products
router.get('/api/products', (req, res) => {
  // Simulate database query
  setTimeout(() => {
    // Fixed: removed the premature return statement
    res.json(products);
  }, 100);
});

module.exports = router;`,
      bugExplanation:
        "The bug is a premature return statement before the response is sent. In the setTimeout callback, the function returns before res.json() is called, causing the response to never be sent.",
      debuggingProcess: [
        "Check server logs for any error messages",
        "Add console.log statements before and after the setTimeout to trace execution flow",
        "Inspect the route handler logic for any control flow issues",
        "Look for premature returns or unreachable code",
        "Test the fixed code by making a GET request to the endpoint",
      ],
    };

    // Insert the challenge data
    await db.collection("challenges").insertOne(challengeData);

    return NextResponse.json(
      { message: "Database seeded successfully" },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Error seeding database:", error);
    return NextResponse.json(
      { error: "Failed to seed database", errors: error },
      { status: 500 }
    );
  }
}
