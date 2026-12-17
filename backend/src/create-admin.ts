import { connect, User, env } from "./db.js";
import { hash } from "bcryptjs";
import { z } from "zod";
const email = z.email().parse(env.ADMIN_EMAIL).toLowerCase(),
  pw = z.string().min(12).max(72).parse(env.ADMIN_PASSWORD);
if (Buffer.byteLength(pw) > 72) throw Error("Mật khẩu quá dài");
const db = await connect();
try {
  await User.create({
    name: "Quản trị viên",
    email,
    passwordHash: await hash(pw, 12),
    role: "admin",
  });
} finally {
  await db.disconnect();
}
