"use server";

import { comparePassword } from "../lib/auth/password";
import { loginSchema } from "../lib/auth/validations/auth";
import { connectDB } from "../lib/db";
import { User } from "../models/user/User.model";
import { Company } from "../models/company/Company.model";
import { createSession } from "../lib/auth/session";
import { redirect } from "next/navigation";
import type { LoginState } from "../types/loginType";
import { checkRateLimit } from "../lib/auth/rateLimit";
import { headers } from "next/headers";

export const loginAction = async (_prevState: LoginState, formData: FormData): Promise<LoginState> => {
  // Count invalid submissions too, so rate-limit before validating the form.
  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    requestHeaders.get("x-real-ip") ??
    (process.env.NODE_ENV === "development" ? "local-development" : null);

  if (!ip) {
    return {
      success: false,
      message: "Could not verify your connection. Please try again.",
    };
  }

  if (!(await checkRateLimit(`login:${ip}`, 5, 15 * 60 * 1000))) {
    return {
      success: false,
      message: "Too many attempts. Please try again later.",
    };
  }

  const result = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!result.success) {
    return {
      success: false,
      message: "",
      errors: result.error.flatten().fieldErrors,
    } satisfies LoginState;
  }

  const { email, password } = result.data;

  try {
    await connectDB();

    const user = await User.findOne({ email });
    if (!user) {
      return {
        success: false,
        message: "Invalid email or password.",
      } satisfies LoginState;
    }

    if (user.status !== "Active") {
      return {
        success: false,
        message: "Your account is not active. Please contact your administrator.",
      } satisfies LoginState;
    }

    const company = await Company.findById(user.companyId);
    if (!company || company.status !== "Active") {
      return {
        success: false,
        message: "This company account is currently inactive.",
      } satisfies LoginState;
    }

    const isPasswordValid = await comparePassword(password, user.passwordHash);
    if (!isPasswordValid) {
      return {
        success: false,
        message: "Invalid email or password.",
      } satisfies LoginState;
    }

    await createSession({
      userId: user._id.toString(),
      companyId: user.companyId.toString(),
    });
  } catch (error) {
    console.error("Unable to sign in:", error);
    return {
      success: false,
      message: "Sign in failed. Please try again.",
    } satisfies LoginState;
  }

  redirect("/dashboard");
};
