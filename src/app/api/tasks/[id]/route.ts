import TaskModel from "@/models/task.models";
import { ConnectionTODB } from "@/config/Db";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

interface RouteContext {
  params: Promise<{ id: string }>;
}

async function authenticateUser() {
  const token = (await cookies()).get("token")?.value;

  if (!token) {
    return {
      error: NextResponse.json(
        { success: false, message: "Unauthorized. Please log in." },
        { status: 401 }
      ),
    };
  }

  const secret = process.env.JWT_SECRET;

  if (!secret) {
    console.error("JWT_SECRET is missing");

    return {
      error: NextResponse.json(
        { success: false, message: "Server configuration error." },
        { status: 500 }
      ),
    };
  }

  try {
    const verified = jwt.verify(token, secret);

    if (
      typeof verified === "string" ||
      typeof verified.userId !== "string"
    ) {
      throw new Error("Invalid token payload");
    }

    return { userId: verified.userId };
  } catch {
    return {
      error: NextResponse.json(
        { success: false, message: "Invalid or expired session." },
        { status: 401 }
      ),
    };
  }
}

// PATCH: UPDATE TASK TITLE OR STATUS
export async function PATCH(
  request: Request,
  { params }: RouteContext
) {
  try {
    const auth = await authenticateUser();

    if ("error" in auth) return auth.error;

    const { userId } = auth;
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid task ID." },
        { status: 400 }
      );
    }

    await ConnectionTODB();

    const body: unknown = await request.json();

    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid request body." },
        { status: 400 }
      );
    }

    const updates: {
      title?: string;
      status?: "pending" | "completed";
    } = {};

    if ("title" in body) {
      if (
        typeof body.title !== "string" ||
        !body.title.trim()
      ) {
        return NextResponse.json(
          { success: false, message: "A valid task title is required." },
          { status: 400 }
        );
      }

      updates.title = body.title.trim();
    }

    if ("status" in body) {
      if (
        body.status !== "pending" &&
        body.status !== "completed"
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid task status." },
          { status: 400 }
        );
      }

      updates.status = body.status;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, message: "No valid updates provided." },
        { status: 400 }
      );
    }

    const updatedTask = await TaskModel.findOneAndUpdate(
      { _id: id, userId },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return NextResponse.json(
        { success: false, message: "Task not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Task updated successfully!",
        task: updatedTask,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Update task error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update task." },
      { status: 500 }
    );
  }
}

// DELETE TASK
export async function DELETE(
  request: Request,
  { params }: RouteContext
) {
  try {
    const auth = await authenticateUser();

    if ("error" in auth) return auth.error;

    const { userId } = auth;
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid task ID." },
        { status: 400 }
      );
    }

    await ConnectionTODB();

    const deletedTask = await TaskModel.findOneAndDelete({
      _id: id,
      userId,
    });

    if (!deletedTask) {
      return NextResponse.json(
        { success: false, message: "Task not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Task deleted successfully!",
        task: deletedTask,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete task error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete task." },
      { status: 500 }
    );
  }
}
