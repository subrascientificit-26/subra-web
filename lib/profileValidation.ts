import { validateEmail, validatePassword } from "@/lib/validators";

import { SETTING_KEYS } from "@/lib/settings";

export type FieldErrors = Record<string, string>;

const HEX_COLOR = /^#([0-9A-Fa-f]{6})$/;

export function validateProfileForm(data: {
  name: string;
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}): { valid: boolean; errors: FieldErrors } {
  const errors: FieldErrors = {};

  if (!data.name.trim()) {
    errors.name = "Name is required";
  }

  if (data.newPassword) {
    if (!data.currentPassword?.trim()) {
      errors.currentPassword = "Current password is required to set a new password";
    }

    const passwordCheck = validatePassword(data.newPassword);
    if (!passwordCheck.valid && passwordCheck.error) {
      errors.newPassword = passwordCheck.error;
    }

    if (data.newPassword !== data.confirmPassword) {
      errors.confirmPassword = "New password and confirm password do not match";
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validatePaymentSettings(
  settings: Record<string, string>
): { valid: boolean; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const enabled = settings[SETTING_KEYS.razorpayEnabled] === "true";

  if (enabled) {
    if (!settings[SETTING_KEYS.razorpayKeyId]?.trim()) {
      errors[SETTING_KEYS.razorpayKeyId] = "Razorpay Key ID is required when payments are enabled";
    }
    if (!settings[SETTING_KEYS.razorpayKeySecret]?.trim()) {
      errors[SETTING_KEYS.razorpayKeySecret] =
        "Razorpay Key Secret is required when payments are enabled";
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateGeneralSettings(
  settings: Record<string, string>
): { valid: boolean; errors: FieldErrors } {
  const errors: FieldErrors = {};

  if (!settings[SETTING_KEYS.siteName]?.trim()) {
    errors[SETTING_KEYS.siteName] = "Site name is required";
  }

  if (!settings[SETTING_KEYS.contactEmail]?.trim()) {
    errors[SETTING_KEYS.contactEmail] = "Contact email is required";
  } else if (!validateEmail(settings[SETTING_KEYS.contactEmail].trim())) {
    errors[SETTING_KEYS.contactEmail] = "Enter a valid contact email";
  }

  if (!settings[SETTING_KEYS.contactPhone]?.trim()) {
    errors[SETTING_KEYS.contactPhone] = "Contact phone is required";
  }

  if (!settings[SETTING_KEYS.companyAddress]?.trim()) {
    errors[SETTING_KEYS.companyAddress] = "Company address is required";
  }

  const themeMode = settings[SETTING_KEYS.themeMode];
  if (themeMode && themeMode !== "dark" && themeMode !== "light") {
    errors[SETTING_KEYS.themeMode] = "Theme must be dark or light";
  }

  for (const key of [SETTING_KEYS.themePrimaryColor, SETTING_KEYS.themeAccentColor] as const) {
    const value = settings[key]?.trim();
    if (value && !HEX_COLOR.test(value)) {
      errors[key] = "Enter a valid hex color like #0b5cff";
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateSmtpSettings(
  settings: Record<string, string>
): { valid: boolean; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const enabled = settings[SETTING_KEYS.smtpEnabled] === "true";

  if (enabled) {
    if (!settings[SETTING_KEYS.smtpHost]?.trim()) {
      errors[SETTING_KEYS.smtpHost] = "SMTP host is required when email is enabled";
    }
    if (!settings[SETTING_KEYS.smtpPort]?.trim()) {
      errors[SETTING_KEYS.smtpPort] = "SMTP port is required when email is enabled";
    } else if (!/^\d+$/.test(settings[SETTING_KEYS.smtpPort].trim())) {
      errors[SETTING_KEYS.smtpPort] = "SMTP port must be a number";
    }
    if (!settings[SETTING_KEYS.smtpUser]?.trim()) {
      errors[SETTING_KEYS.smtpUser] = "SMTP username is required when email is enabled";
    }
    if (!settings[SETTING_KEYS.smtpPass]?.trim()) {
      errors[SETTING_KEYS.smtpPass] = "SMTP password is required when email is enabled";
    }
    if (!settings[SETTING_KEYS.smtpFrom]?.trim()) {
      errors[SETTING_KEYS.smtpFrom] = "From email is required when email is enabled";
    } else if (!validateEmail(settings[SETTING_KEYS.smtpFrom].trim())) {
      errors[SETTING_KEYS.smtpFrom] = "Enter a valid from email";
    }
    if (
      settings[SETTING_KEYS.smtpAdminEmail]?.trim() &&
      !validateEmail(settings[SETTING_KEYS.smtpAdminEmail].trim())
    ) {
      errors[SETTING_KEYS.smtpAdminEmail] = "Enter a valid admin notification email";
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateWidgetSettings(
  _settings: Record<string, string>
): { valid: boolean; errors: FieldErrors } {
  return { valid: true, errors: {} };
}

function isValidOptionalUrl(value: string): boolean {
  if (!value.trim()) return true;
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateSocialSettings(
  settings: Record<string, string>
): { valid: boolean; errors: FieldErrors } {
  const errors: FieldErrors = {};

  const urlFields = [
    [SETTING_KEYS.socialLinkedin, "LinkedIn URL"],
    [SETTING_KEYS.socialFacebook, "Facebook URL"],
    [SETTING_KEYS.socialTwitter, "Twitter / X URL"],
    [SETTING_KEYS.socialYoutube, "YouTube URL"],
  ] as const;

  for (const [key, label] of urlFields) {
    const value = settings[key]?.trim() ?? "";
    if (value && !isValidOptionalUrl(value)) {
      errors[key] = `Enter a valid ${label} (https://...)`;
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
