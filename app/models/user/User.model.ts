import { InferSchemaType, model, models, Schema } from "mongoose";

const userSchema = new Schema(
  {
    companyId: {
      type: Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["Admin", "Employee"],
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Active", "Inactive"],
      default: "Pending",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const User = models.User || model("User", userSchema);

export type UserFromDb = InferSchemaType<typeof userSchema>;
