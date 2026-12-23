
import { NextRequest, NextResponse } from "next/server";

import { ConnectionTODB } from "@/config/Db";
import { getCurrentUser } from "@/lib/get-current-user";
import RoutineModel from "@/models/routine.models";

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

    const showRoutine = await RoutineModel.findOne({
      userId: user._id,
    }).lean();

    if (!showRoutine) {
      return NextResponse.json(
        {
          success: false,
          message: "Routine not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Routine fetched successfully!",
        routine: showRoutine,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Fetch routine error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch the routine.",
      },
      { status: 500 }
    );
  }
}
