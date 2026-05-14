// API response constants and types
export const API_ERRORS = {
  EMAIL_REQUIRED: "Email is required",
  PASSWORD_REQUIRED: "Password is required",
  EMAIL_INVALID: "Invalid email format",
  EMAIL_EXISTS: "User with this email already exists",
  USER_NOT_FOUND: "User not found",
  PASSWORD_INVALID: "Invalid password",
//   OTP_REQUIRED: "OTP is required",
//   OTP_INVALID: "Invalid or expired OTP",
  JWT_SECRET_MISSING: "JWT secret not configured",
  SERVER_ERROR: "Internal server error",
  ALL_FIELDS_REQUIRED: "All fields are required",
};

export const API_MESSAGES = {
  REGISTRATION_SUCCESS: "User registered successfully",
  LOGIN_SUCCESS: "Login successful",
//   OTP_SENT: "OTP sent to your email",
  PASSWORD_RESET_SUCCESS: "Password reset successful",
};
