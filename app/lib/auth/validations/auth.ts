import z from "zod";

//.regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),

export const registerSchema = z
  .object({
    companyName: z.string().min(2, "Company name must be at least 2 characters"),
    name: z.string().min(2, "Username must be at least 2 characters"),
    email: z.email("invalid email").trim().toLowerCase().normalize(),
    password: z
      .string("invalid Password")
      .min(8, "min 8 character")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password do not match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.email("invalid email").trim().toLowerCase().normalize(),
  password: z.string().min(8, "min 8 character"),
});
