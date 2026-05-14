import { prisma } from "@/lib/prisma";
import { sendOTP } from "@/lib/mail";
import { validateEmail, validatePassword, generateOTP } from "@/lib/validators";
import { API_ERRORS, API_MESSAGES } from "@/lib/constants";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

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

    if (!password) {
      return NextResponse.json(
        { error: API_ERRORS.PASSWORD_REQUIRED },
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
    // 2. CHECK EXISTING USER
    // ========================
    const existing = await prisma.user.findUnique({
      where: { email },
    });

    if (existing) {
      return NextResponse.json(
        { error: API_ERRORS.EMAIL_EXISTS },
        { status: 400 }
      );
    }

    // ========================
    // 3. HASH PASSWORD
    // ========================
    const hashedPassword = await bcrypt.hash(password, 10);

    // ========================
    // 4. GENERATE OTP
    // ========================
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

    // ========================
    // 5. CREATE USER
    // ========================
    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        otp,
        otpExpiry,
        isVerified: false,
      },
    });

    // ========================
    // 6. SEND OTP EMAIL
    // ========================
    try {
      await sendOTP(email, otp);
    } catch (emailError) {
      console.error("Email sending failed:", emailError);
      // Don't fail the registration if email fails, but log it
      // In production, you might want to handle this differently
    }

    return NextResponse.json(
      { message: API_MESSAGES.REGISTRATION_SUCCESS },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: API_ERRORS.SERVER_ERROR },
      { status: 500 }
    );
  }
}