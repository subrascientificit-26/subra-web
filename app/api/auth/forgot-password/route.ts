import { prisma } from "@/lib/prisma";
import { sendOTP } from "@/lib/mail";
import { validateEmail, generateOTP } from "@/lib/validators";
import { API_ERRORS, API_MESSAGES } from "@/lib/constants";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    // ========================
    // 1. VALIDATION
    // ========================
    if (!email) {
      return NextResponse.json(
        { error: API_ERRORS.EMAIL_REQUIRED },
        { status: 400 }
      );
    }

    if (!validateEmail(email)) {
      return NextResponse.json(
        { error: API_ERRORS.EMAIL_INVALID },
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
    // 3. GENERATE OTP
    // ========================
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

    // ========================
    // 4. STORE OTP IN DB
    // ========================
    await prisma.user.update({
      where: { email },
      data: {
        otp,
        otpExpiry,
      },
    });

    // ========================
    // 5. SEND OTP EMAIL
    // ========================
    try {
      await sendOTP(email, otp);
    } catch (emailError) {
      console.error("Email sending failed:", emailError);
      // Continue even if email fails
    }

    return NextResponse.json(
      { message: API_MESSAGES.OTP_SENT },
      { status: 200 }
    );
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json(
      { error: API_ERRORS.SERVER_ERROR },
      { status: 500 }
    );
  }
}