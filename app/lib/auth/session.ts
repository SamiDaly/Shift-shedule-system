import "server-only";
import { cookies } from "next/headers";
import { connectDB } from "../db";
import { createHash, randomBytes } from "crypto";
import { Session } from "@/app/models/session/Session.model";
import { User } from "@/app/models/user/User.model";
import { Company } from "@/app/models/company/Company.model";
import { connection } from "next/server";

const SESSION_DURATION_SECONDS = 12 * 60 * 60;

//create session
export async function createSession({ userId, companyId }: { userId: string; companyId: string }) {
  await connectDB();

  const token = randomBytes(64).toString("hex");
  const tokenHash = createHash("sha256").update(token).digest("hex");

  const expiresAt = new Date(Date.now() + SESSION_DURATION_SECONDS * 1000);

  await Session.create({
    userId,
    companyId,
    tokenHash,
    expiresAt,
  });

  const cookieStore = await cookies();

  cookieStore.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_DURATION_SECONDS,
    path: "/",
  });
}
//getSession();
export async function getSession() {
  await connection();
  const cookieStore = await cookies();

  const sessionToken = cookieStore.get("session")?.value;

  if (!sessionToken) return null;

  await connectDB();

  const tokenHash = createHash("sha256").update(sessionToken).digest("hex");

  const session = await Session.findOne({
    tokenHash,
    expiresAt: { $gt: new Date() },
    revokedAt: null,
  }).lean();

  if (!session) return null;

  const [user, company] = await Promise.all([
    User.findOne({
      _id: session.userId,
      companyId: session.companyId,
      status: "Active",
    })
      .select("name email role companyId")
      .lean(),

    Company.findOne({
      _id: session.companyId,
      status: "Active",
    })
      .select("name status")
      .lean(),
  ]);

  if (!user || !company) {
    await Session.updateOne({ _id: session._id }, { $set: { revokedAt: new Date() } });
    return null;
  }

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    companyId: user.companyId.toString(),
    companyName: company.name,
  };
}
//delete session
export async function deleteSession() {
  await connectDB();

  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session")?.value;

  if (!sessionToken) return;

  const tokenHash = createHash("sha256").update(sessionToken).digest("hex");

  await Session.updateOne(
    {
      tokenHash,
      revokedAt: null,
    },
    {
      $set: { revokedAt: new Date() },
    },
  );
  cookieStore.delete("session");
}
