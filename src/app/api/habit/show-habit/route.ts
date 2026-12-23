
import { NextRequest, NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/get-current-user";
import { ConnectionTODB } from "@/config/Db";
import HabitModel from "@/models/habit.models";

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

    const showHabit = await HabitModel.find({
      userId: user._id,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Show habit successfully!",
        task: showHabit,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Fetch habit error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch habits.",
      },
      { status: 500 }
    );
  }
}
