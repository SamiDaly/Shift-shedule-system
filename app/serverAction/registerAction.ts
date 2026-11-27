"use server";
import { connectDB } from "../lib/db";
import { registerSchema } from "../lib/auth/validations/auth";
import { hashPassword } from "../lib/auth/password";
import { Company } from "../models/company/Company.model";
import { User } from "../models/user/User.model";
import { createSession } from "../lib/auth/session";
import { redirect } from "next/navigation";
import type { RegisterState } from "../types/registerTypes";

// zod validerar formulärData.

export const registerAction = async (prevState: RegisterState, formData: FormData): Promise<RegisterState> => {
  const data = {
    companyName: formData.get("companyName"),
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  };

  const result = registerSchema.safeParse(data);

  /*
     -result.error innehåller Zods valideringsfel.
     -flatten() delar upp felen i fält.
     -fieldErrors ger exempelvis fel för email, password och confirmPassword.
  */

  if (!result.success) {
    return {
      success: false,
      message: "",
      errors: result.error.flatten().fieldErrors,
    } satisfies RegisterState;
  }

  const validateData = result.data;
  let createdCompanyId: string | null = null;

  try {
    await connectDB();

    /*
       MongoDB – Unique Index
       unique: true i Mongoose-schemat deklarerar ett unikt index (t.ex. email_1).
       User.findOne() ger en vänlig kontroll före skapandet, medan det unika indexet
       i databasen är den slutliga garantin vid samtidiga anrop.
    */
    const existingUser = await User.findOne({
      email: validateData.email,
    });

    if (existingUser) {
      return {
        success: false,
        message: "",
        errors: {
          email: ["This email address is already registered."],
        },
      } satisfies RegisterState;
    }

    const passwordHash = await hashPassword(validateData.password);

    // 1. Skapa företaget
    const company = await Company.create({
      name: validateData.companyName,
    });
    createdCompanyId = company._id.toString();

    // 2. Skapa admin-användaren
    const user = await User.create({
      companyId: company._id,
      name: validateData.name,
      email: validateData.email,
      passwordHash,
      role: "Admin",
      status: "Active",
    });

    // 3. Skapa session
    await createSession({
      userId: user._id.toString(),
      companyId: company._id.toString(),
    });
  } catch (error) {
    console.error("Unable to register:", error);

    // Städa bort företaget om det hann skapas innan felet inträffade
    if (createdCompanyId) {
      try {
        await Company.findByIdAndDelete(createdCompanyId);
      } catch (cleanupError) {
        console.error("Failed to clean up company after failed registration:", cleanupError);
      }
    }

    /*
       typeof error === "object" && error !== null -> kontrollerar att felet är ett objekt.
       "code" in error -> säkerställer att egenskapen code finns.
       error.code === 11000 -> MongoDB duplicate key (t.ex. e-postadressen finns redan).
       return i catch -> avslutar funktionen och hindrar att redirect() körs.
       satisfies RegisterState -> säkerställer att objektet följer typen RegisterState.
    */
    if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
      return {
        success: false,
        message: "",
        errors: {
          email: ["This email address is already registered."],
        },
      } satisfies RegisterState;
    }

    return {
      success: false,
      message: "Registration failed. Please try again.",
    } satisfies RegisterState;
  }

  redirect("/login");
};

/* type CreateCompanyAndAdminInput = {
  companyName: string;
  name: string;
  email: string;
  passwordHash: string;
};

const createCompanyAndAdmin = async ({
  companyName,
  name,
  email,
  passwordHash,
}: CreateCompanyAndAdminInput) => {
  const company = await Company.create({ name: companyName });

  try {
    const user = await User.create({
      companyId: company._id,
      name,
      email,
      passwordHash,
      role: "Admin",
      status: "Active",
    });

    return {
      companyId: company._id.toString(),
      userId: user._id.toString(),
    };
  } catch (error) {
    await Company.findByIdAndDelete(company._id).catch((cleanupError) => {
      console.error("Failed to clean up company after failed registration:", cleanupError);
    });
    throw error;
  }
};

export const registerAction = async (
  _prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> => {
  const parsed = registerSchema.safeParse({
    companyName: formData.get("companyName"),
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "",
      errors: parsed.error.flatten().fieldErrors,
    } satisfies RegisterState;
  }

  const { companyName, name, email, password } = parsed.data;

  try {
    await connectDB();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return {
        success: false,
        message: "",
        errors: {
          email: ["This email address is already registered."],
        },
      } satisfies RegisterState;
    }

    const passwordHash = await hashPassword(password);
    const { companyId, userId } = await createCompanyAndAdmin({
      companyName,
      name,
      email,
      passwordHash,
    });

    await createSession({ userId, companyId });
  } catch (error) {
    console.error("Unable to register:", error);

    if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
      return {
        success: false,
        message: "",
        errors: {
          email: ["This email address is already registered."],
        },
      } satisfies RegisterState;
    }

    return {
      success: false,
      message: "Registration failed. Please try again.",
    } satisfies RegisterState;
  }

  redirect("/dashboard");
}; */
