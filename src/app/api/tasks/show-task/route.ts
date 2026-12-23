
import { NextRequest, NextResponse } from "next/server";

import TaskModel from "@/models/task.models";
import { ConnectionTODB } from "@/config/Db";
import { getCurrentUser } from "@/lib/get-current-user";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("token")?.value;
    const user = await getCurrentUser(token);

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized. Please log in.",
        },
        { status: 401 }
      );
    }

    await ConnectionTODB();

    const showTask = await TaskModel.find({
      userId: user._id,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Show Task successfully!",
        task: showTask,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Fetch task error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch tasks.",
      },
      { status: 500 }
    );
  }
}
