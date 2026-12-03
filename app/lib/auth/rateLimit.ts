import "server-only";
import mongoose, { Schema } from "mongoose";
import { connectDB } from "../db";

const RateLimitSchema = new Schema({
  key: { type: String, required: true, unique: true },
  count: { type: Number, default: 1 },
  expiresAt: { type: Date, required: true },
});

RateLimitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const RateLimit = mongoose.models.RateLimit || mongoose.model("RateLimit", RateLimitSchema);

export async function checkRateLimit(key: string, limit: number, windowMs: number) {
  await connectDB();

  const now = new Date();
  const resetAt = new Date(now.getTime() + windowMs);
  const record = await RateLimit.findOneAndUpdate(
    { key },
    [
      {
        $set: {
          key: { $literal: key },
          count: {
            $cond: [{ $gt: ["$expiresAt", now] }, { $add: [{ $ifNull: ["$count", 0] }, 1] }, 1],
          },
          expiresAt: {
            $cond: [{ $gt: ["$expiresAt", now] }, "$expiresAt", resetAt],
          },
        },
      },
    ],
    { upsert: true, new: true },
  );

  return record.count <= limit;
}
