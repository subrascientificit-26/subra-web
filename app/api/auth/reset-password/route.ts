import { prisma } from "@/lib/prisma";
import { validatePassword, isOTPExpired } from "@/lib/validators";
import { API_ERRORS, API_MESSAGES } from "@/lib/constants";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, otp, password } = await req.json();

    // ========================
    // 1. VALIDATION
    // ========================
    if (!email || !otp || !password) {
      return NextResponse.json(
        { error: API_ERRORS.ALL_FIELDS_REQUIRED },
        { status: 400 }
      );
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      return NextResponse.json(
        { error: passwordValidation.error },
        { status: 400 }
      );
    }

    // ========================
    // 2. FIND USER
    // ========================
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        { error: API_ERRORS.USER_NOT_FOUND },
        { status: 404 }
      );
    }

    // ========================
    // 3. VALIDATE OTP
    // ========================
    if (user.otp !== otp || isOTPExpired(user.otpExpiry)) {
      return NextResponse.json(
        { error: API_ERRORS.OTP_INVALID },
        { status: 400 }
      );
    }

    // ========================
    // 4. HASH NEW PASSWORD
    // ========================
    const hashedPassword = await bcrypt.hash(password, 10);

    // ========================
    // 5. UPDATE PASSWORD
    // ========================
    await prisma.user.update({
      where: { email },
      data: {
        password: hashedPassword,
        otp: null,
        otpExpiry: null,
      },
    });

    return NextResponse.json(
      { message: API_MESSAGES.PASSWORD_RESET_SUCCESS },
      { status: 200 }
    );
  } catch (error) {
    console.error("Reset password error:", error);
    return NextResponse.json(
      { error: API_ERRORS.SERVER_ERROR },
      { status: 500 }
    );
  }
}