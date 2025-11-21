import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LoginResponse } from "@/models/Session/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { login, password } = body;

    if(!login || !password || password !== '123456') {
      return NextResponse.json({ error: "Неверный логин или пароль!" }, { status: 401 });
    }

    const cleanLogin = login.replace(/[^a-zA-Z0-9]/g, '');

    // Захардкодили авторизацию
    const response: LoginResponse = {
      accessToken: 'JWT токен',
      user: {
        id: 1,
        login,
        name: `дед Мороз - ${cleanLogin}`,
        email: `ded-morozy-${cleanLogin}@newyear-2026.ru`,
      },
    };

    return NextResponse.json(response);
    
  } catch (error) {
    return NextResponse.json({ error: "Ошибка авторизации!" }, { status: 400 });
  }
}
