
import { NextResponse, NextRequest } from "next/server";
import mongoose from "mongoose";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import HabitModel from "@/models/habit.models";
import { ConnectionTODB } from "@/config/Db";

interface RouteContext {
  params: Promise<{ id: string }>;
}

interface JwtPayload {
  userId: string;
}

export async function PATCH(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const token = (await cookies()).get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const JWT_SECRET = process.env.JWT_SECRET;

    if (!JWT_SECRET) {
      return NextResponse.json(
        { success: false, message: "JWT secret is missing" },
        { status: 500 }
      );
    }

    const verified = jwt.verify(token, JWT_SECRET) as JwtPayload;

    if (!verified.userId || typeof verified.userId !== "string") {
      return NextResponse.json(
        { success: false, message: "Invalid token" },
        { status: 401 }
      );
    }

    const { id } = await context.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid habit ID" },
        { status: 400 }
      );
    }

    await ConnectionTODB();

    const body: unknown = await request.json();

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Invalid request body" },
        { status: 400 }
      );
    }

    const updates: {
      title?: string;
      status?: "pending" | "completed";
    } = {};

    if ("title" in body) {
      const title = (body as { title?: unknown }).title;

      if (typeof title !== "string" || !title.trim()) {
        return NextResponse.json(
          { success: false, message: "Habit title is required" },
          { status: 400 }
        );
      }

      updates.title = title.trim();
    }

    if ("status" in body) {
      const status = (body as { status?: unknown }).status;

      if (status !== "pending" && status !== "completed") {
        return NextResponse.json(
          { success: false, message: "Invalid habit status" },
          { status: 400 }
        );
      }

      updates.status = status;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, message: "No valid updates provided" },
        { status: 400 }
      );
    }

    const updatedHabit = await HabitModel.findOneAndUpdate(
      {
        _id: id,
        userId: verified.userId,
      },
      {
        $set: updates,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedHabit) {
      return NextResponse.json(
        { success: false, message: "Habit not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Habit updated successfully!",
      task: updatedHabit,
    });
  } catch (error) {
    console.error("Update habit error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update habit" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const token = (await cookies()).get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const JWT_SECRET = process.env.JWT_SECRET;

    if (!JWT_SECRET) {
      return NextResponse.json(
        { success: false, message: "JWT secret is missing" },
        { status: 500 }
      );
    }

    const verified = jwt.verify(token, JWT_SECRET) as JwtPayload;

    if (!verified.userId || typeof verified.userId !== "string") {
      return NextResponse.json(
        { success: false, message: "Invalid token" },
        { status: 401 }
      );
    }

    const { id } = await context.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid habit ID" },
        { status: 400 }
      );
    }

    await ConnectionTODB();

    const deletedHabit = await HabitModel.findOneAndDelete({
      _id: id,
      userId: verified.userId,
    });

    if (!deletedHabit) {
      return NextResponse.json(
        { success: false, message: "Habit not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Habit deleted successfully!",
      task: deletedHabit,
    });
  } catch (error) {
    console.error("Delete habit error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete habit" },
      { status: 500 }
    );
  }
}
