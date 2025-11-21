import { NextResponse } from "next/server";
import { LogoutResponse } from "@/models/Session/types";

export async function POST() {
  try {
    const response: LogoutResponse = {
      message: "Вы вышли!",
    };
    return NextResponse.json(response);
    
  } catch (error) {
    return NextResponse.json({ error: "Ошибка!" }, { status: 400 });
  }
}
