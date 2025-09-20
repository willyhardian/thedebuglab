import { ObjectId } from 'mongodb';

// Define the Challenge model interface
export interface Challenge {
  _id?: ObjectId;
  slug: string;
  title: string;
  description: string;
  apiInteraction: string;
  buggyCode: string;
  expertSolution: string;
  bugExplanation: string;
  debuggingProcess: string[];
}

// Define the StudentSolution model interface
export interface StudentSolution {
  _id?: ObjectId;
  challengeId: ObjectId | string;
  solution: string;
  submittedAt: Date;
}