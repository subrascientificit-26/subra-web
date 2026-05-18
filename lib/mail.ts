import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// VERIFY EMAIL
export async function sendVerificationEmail(
  email: string,
  token: string
) {

  const verificationLink =
`${process.env.NEXT_PUBLIC_APP_URL}/api/auth/verify-email?token=${token}`;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,

    to: email,

    subject: "Verify Your Email",

    html: `
      <h2>Email Verification</h2>

      <p>Click below link:</p>

      <a href="${verificationLink}">
        Verify Email
      </a>
    `,
  });
}

// RESET PASSWORD EMAIL
export async function sendResetPasswordEmail(
  email: string,
  token: string
) {

  const resetLink =
`${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${token}`;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,

    to: email,

    subject: "Reset Password",

    html: `
      <h2>Reset Password</h2>

      <p>Click below link:</p>

      <a href="${resetLink}">
        Reset Password
      </a>
    `,
  });
}