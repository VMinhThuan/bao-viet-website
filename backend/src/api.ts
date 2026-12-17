import express, { Response, Request } from "express";
import { z } from "zod";
import { randomBytes, createHash } from "node:crypto";

import multer from "multer";
import sharp from "sharp";
import { compare, hash } from "bcryptjs";
import { rateLimit } from "express-rate-limit";
import nodemailer from "nodemailer";
import pino from "pino";
import {
  env,
  base,
  prod,
  id,
  site,
  kinds,
  input,
  live,
  content,
  Session,
  User,
  Item,
  Lead,
  LimitBucket,
  statuses,
} from "./db.js";
export const log = pino(),
  api = express.Router();
const ok = (r: Response, data: unknown = null, meta = {}) =>
  r.json({ success: true, message: "Thao tác thành công", data, meta });
export function fail(
  r: Response,
  status = 400,
  message = "Vui lòng kiểm tra lại thông tin",
) {
  r.status(status).json({ success: false, code: "BV_" + status, message });
}
const windowMs = 900000;
const limit = (n: number) =>
  rateLimit({
    windowMs,
    limit: n,
    store: {
      async increment(ip) {
        const bucket = Math.floor(Date.now() / windowMs);
        const resetTime = new Date((bucket + 1) * windowMs);
        const _id = digest([n, ip, bucket].join(":"));
        const record = await LimitBucket.findByIdAndUpdate(
          _id,
          { $inc: { hits: 1 }, $setOnInsert: { expires: resetTime } },
          { upsert: true, returnDocument: "after" },
        );
        return { totalHits: record!.hits!, resetTime };
      },
      async decrement(ip) {
        await LimitBucket.updateOne(
          { _id: digest([n, ip, Math.floor(Date.now() / windowMs)].join(":")) },
          { $inc: { hits: -1 } },
        );
      },
      async resetKey(ip) {
        await LimitBucket.deleteOne({
          _id: digest([n, ip, Math.floor(Date.now() / windowMs)].join(":")),
        });
      },
    },
    handler: (_, r) => fail(r, 429, "Vui lòng thử lại sau 15 phút"),
  });
const digest = (s: string) => createHash("sha256").update(s).digest("hex");
const password = z
  .string()
  .min(12)
  .refine((s) => Buffer.byteLength(s) <= 72);
const cookie = {
  secure: prod,
  httpOnly: true,
  sameSite: "strict" as const,
  path: "/",
};
export async function account(q: Request) {
  const hash = digest(
    q.headers.cookie?.match(/(?:^|; *)bv=([a-f0-9]+)/)?.[1] || "",
  );
  const session = await Session.findOne({ hash, expires: { $gt: new Date() } });
  return (
    session &&
    User.findOne({ _id: session.userId, isActive: true }).select(
      "-passwordHash",
    )
  );
}
export async function notify(key: string) {
  let state = "disabled";
  if (env.SMTP_HOST && env.LEAD_NOTIFICATION_EMAIL && env.NODE_ENV !== "test") {
    try {
      await nodemailer
        .createTransport({
          host: env.SMTP_HOST,
          connectionTimeout: 5000,
          greetingTimeout: 5000,
          socketTimeout: 8000,
          port: Number(env.SMTP_PORT || 587),
          secure: env.SMTP_PORT === "465",
          requireTLS: true,
          auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
        })
        .sendMail({
          from: env.SMTP_FROM,
          to: env.LEAD_NOTIFICATION_EMAIL,
          subject: "Bảo Việt • Yêu cầu tư vấn mới",
          text: base + "/admin/leads/" + key,
        });
      state = "sent";
    } catch {
      state = "failed";
      log.warn("Không thể gửi thông báo");
    }
  }
  await Lead.updateOne({ _id: key }, { notificationStatus: state });
}
api.use((q, r, next) => {
  r.set("Cache-Control", "no-store");
  if (
    q.method !== "GET" &&
    ((q.headers.origin !== base &&
      !(env.VERCEL_URL && q.headers.origin === "https://" + env.VERCEL_URL)) ||
      q.get("X-BV") !== "1")
  )
    return fail(r, 403, "Yêu cầu không hợp lệ");
  next();
});
api.post("/auth/login", limit(10), async (q, r) => {
  const { email, password } = z
    .object({ email: z.email(), password: z.string().max(100) })
    .parse(q.body);
  const user = await User.findOne({
    email: email.toLowerCase(),
    isActive: true,
  });
  if (!user || !(await compare(password, user.passwordHash)))
    return fail(r, 401, "Email hoặc mật khẩu chưa đúng");
  const token = randomBytes(32).toString("hex"),
    maxAge = 8 * 3600000;
  await Session.create({
    hash: digest(token),
    userId: user.id,
    expires: new Date(Date.now() + maxAge),
  });
  user.lastLoginAt = new Date();
  await user.save();
  r.cookie("bv", token, { ...cookie, maxAge });
  ok(r);
});
api.post("/public/leads", limit(6), async (q, r) => {
  const data = input.parse(q.body);
  const [s, l, settings] = await Promise.all([
    Item.exists({ ...live, _id: data.serviceId, kind: "services" }),
    Item.exists({ ...live, _id: data.locationId, kind: "locations" }),
    Item.findOne({ ...live, kind: "settings" }),
  ]);
  if (!s || !l || !settings) return fail(r);
  const lead = await Lead.create({
    ...data,
    consentAt: new Date(),
    privacyPolicyVersion: settings.privacyPolicyVersion,
  });
  await notify(lead.id).catch(() => log.error("Lỗi lưu trạng thái thư"));
  ok(r.status(201));
});
api.get("/public/:kind{/:slug}", async (q, r) => {
  const { kind, slug } = q.params;
  if (kind === "home") return ok(r, await site());
  if (kind === "settings")
    return ok(r, await Item.findOne({ ...live, kind }).select("-previous"));
  if (!kinds.includes(kind as (typeof kinds)[number]) || kind === "media")
    return fail(r, 404);
  const query = { ...live, kind, ...(slug ? { slug } : {}) };
  if (slug) {
    const row = await Item.findOne(query).select("-previous");
    return row ? ok(r, row) : fail(r, 404);
  }
  ok(
    r,
    await Item.find(query)
      .select("-previous")
      .sort({ displayOrder: 1, publishedAt: -1 }),
  );
});
api.use(async (q, r, next) => {
  const user = await account(q);
  if (!user) return fail(r, 401, "Vui lòng đăng nhập");
  r.locals.user = user;
  if (q.method !== "GET")
    log.info({ user: user.id, action: q.method, path: q.path });
  if (
    user.role !== "admin" &&
    (/^\/admin\/(leads|dashboard|settings)/.test(q.path) ||
      q.method === "DELETE")
  )
    return fail(r, 403, "Bạn không có quyền thực hiện thao tác này");
  next();
});
api.get("/auth/me", (_, r) => ok(r, r.locals.user));
api.post("/auth/logout", async (_, r) => {
  await Session.deleteMany({ userId: r.locals.user.id });
  r.clearCookie("bv", cookie);
  ok(r);
});
api.post("/auth/change-password", limit(6), async (q, r) => {
  const user = await User.findById(r.locals.user.id);
  if (
    !user ||
    !(await compare(z.string().parse(q.body.old), user.passwordHash))
  )
    return fail(r, 400, "Mật khẩu hiện tại chưa đúng");
  user.passwordHash = await hash(password.parse(q.body.password), 12);
  await user.save();
  await Session.deleteMany({ userId: user.id });
  r.clearCookie("bv", cookie);
  ok(r);
});
function filter(q: Request) {
  const f: Record<string, unknown> = {};
  const { from, to, status, serviceId, locationId } = q.query;
  if (from || to)
    f.createdAt = {
      ...(from
        ? { $gte: new Date(z.iso.date().parse(from) + "T00:00:00+07:00") }
        : {}),
      ...(to
        ? { $lte: new Date(z.iso.date().parse(to) + "T23:59:59.999+07:00") }
        : {}),
    };
  if (status) f.status = z.string().parse(status);
  if (serviceId) f.serviceId = id.parse(serviceId);
  if (locationId) f.locationId = id.parse(locationId);
  return f;
}
api.get("/admin/dashboard", async (q, r) => {
  const group = (field: unknown) =>
    Lead.aggregate([
      { $match: filter(q) },
      { $group: { _id: field, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
  const [byDay, byService, byLocation, byStatus, recent, posts, services] =
    await Promise.all([
      group({
        $dateToString: {
          format: "%Y-%m-%d",
          date: "$createdAt",
          timezone: "Asia/Ho_Chi_Minh",
        },
      }),
      group("$serviceId"),
      group("$locationId"),
      group("$status"),
      Lead.find(filter(q)).sort({ createdAt: -1 }).limit(6),
      Item.countDocuments({ ...live, kind: "posts" }),
      Item.countDocuments({ ...live, kind: "services" }),
    ]);
  ok(r, { byDay, byService, byLocation, byStatus, recent, posts, services });
});
api.post(
  "/admin/media",
  multer({ limits: { fileSize: 4 * 1024 * 1024, files: 1 } }).single("image"),
  async (q, r) => {
    const f = q.file;
    if (!f || !["image/png", "image/jpeg", "image/webp"].includes(f.mimetype))
      return fail(r);
    const img = sharp(f.buffer, { limitInputPixels: 30000000 });
    const meta = await img.metadata().catch(() => null);
    if (!meta || "image/" + meta.format !== f.mimetype) return fail(r);
    const slug = randomBytes(16).toString("hex"),
      name = slug + ".webp";
    const {
      data,
      info: { width, height, size },
    } = await img
      .rotate()
      .resize({
        width: 1920,
        height: 1920,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp()
      .toBuffer({ resolveWithObject: true });
    if (size > 4 * 1024 * 1024) return fail(r, 413, "Ảnh quá lớn");
    const media = await Item.create({
      kind: "media",
      title: f.originalname,
      slug,
      width,
      height,
      size,
      thumbnail: "/uploads/" + name,
      status: "published",
      imageData: data,
    });
    ok(r, await Item.findById(media.id));
  },
);
api.post("/admin/leads/:id/retry", async (q, r) => {
  const key = id.parse(q.params.id);
  if (!(await Lead.exists({ _id: key }))) return fail(r, 404);
  await notify(key);
  ok(r, await Lead.findById(key));
});
const corePages = [
  "dich-vu",
  "bang-gia",
  "khu-vuc",
  "kien-thuc",
  "gioi-thieu",
  "lien-he",
  "chinh-sach-bao-mat",
];
api.all("/admin/:kind{/:id}", async (q, r) => {
  const kind = z.enum([...kinds, "leads"]).parse(q.params.kind),
    key = q.params.id ? id.parse(q.params.id) : null,
    isLead = kind === "leads";
  const where = isLead ? {} : { kind };
  if (!key && q.method === "GET") {
    const page = z.coerce
        .number()
        .int()
        .min(1)
        .max(100000)
        .parse(q.query.page || 1),
      size = 15;
    const term = z
      .string()
      .max(80)
      .parse(q.query.q || "")
      .replace(/[^\p{L}\p{N} ]/gu, "");
    const query = {
      ...where,
      ...filter(q),
      ...(term
        ? {
            $or: (isLead ? ["fullName", "phone"] : ["title"]).map((k) => ({
              [k]: new RegExp(term, "i"),
            })),
          }
        : {}),
    };
    const result = isLead ? Lead.find(query) : Item.find(query);
    const count = isLead
      ? Lead.countDocuments(query)
      : Item.countDocuments(query);
    ok(
      r,
      await result
        .sort({ createdAt: -1 })
        .skip((page - 1) * size)
        .limit(size),
      { page, total: await count, size },
    );
    return;
  }
  const old = key
    ? isLead
      ? await Lead.findById(key)
      : await Item.findOne({ ...where, _id: key })
    : null;
  if (key && !old) return fail(r, 404);
  if (old && q.method === "GET") return ok(r, old);
  if (old && q.method === "DELETE" && kind !== "settings") {
    if (kind === "pages" && corePages.includes(old.get("slug")))
      return fail(r, 409, "Trang hệ thống không thể xóa");
    if (!isLead) {
      const refs = [{ serviceId: key }, { locationId: key }];
      if (
        (await Lead.exists({ $or: refs })) ||
        (await Item.exists({
          $or: [
            { categoryId: key },
            { referenceId: key },
            { serviceId: key },
            ...(kind === "media"
              ? [
                  { thumbnail: old.get("thumbnail"), kind: { $ne: "media" } },
                  { ogImage: old.get("thumbnail") },
                ]
              : []),
          ],
        }))
      )
        return fail(r, 409, "Dữ liệu đang được sử dụng");
    }
    await old.deleteOne();
    return ok(r);
  }
  if (key ? q.method !== "PATCH" : q.method !== "POST") return fail(r, 405);
  if (isLead) {
    if (!old) return fail(r, 405);
    old.set(
      z
        .object({
          status: z.enum(statuses),
          internalNotes: z.string().max(5000).optional(),
        })
        .parse(q.body),
    );
    return ok(r, await old.save());
  }
  const data = content.parse({ ...old?.toObject(), ...q.body });
  if (kind === "media" && old) {
    old.set("title", data.title);
    return ok(r, await old.save());
  }
  if (
    kind === "media" ||
    (kind === "settings" &&
      (!old ||
        data.status !== "published" ||
        data.slug !== "site" ||
        !data.hotline ||
        !data.zaloUrl ||
        !data.privacyPolicyVersion))
  )
    return fail(r);
  if (
    kind === "testimonials" &&
    data.status === "published" &&
    !data.consentConfirmed
  )
    return fail(r, 400, "Cần xác nhận quyền công bố");
  if (
    kind === "prices" &&
    (!data.serviceId ||
      (data.priceType !== "CONTACT" &&
        (!data.minimumPrice ||
          (data.priceType === "RANGE" &&
            (!data.maximumPrice || data.maximumPrice < data.minimumPrice)))))
  )
    return fail(r, 400, "Vui lòng kiểm tra dịch vụ và mức giá");
  if (
    kind === "pages" &&
    old &&
    corePages.includes(old.get("slug")) &&
    (data.status !== "published" || data.slug !== old.get("slug"))
  )
    return fail(r, 409, "Trang hệ thống cần được giữ công khai");
  if (
    kind === "pages" &&
    ["admin", "api", "uploads", "assets", "health"].some((p) =>
      data.slug.startsWith(p),
    )
  )
    return fail(r);
  if (
    kind === "settings" &&
    (!/^https:\/\/zalo\.me\//.test(data.zaloUrl || "") ||
      !/^([+0-9 ]{9,20})$/.test(data.hotline || "") ||
      !z.email().safeParse(data.email).success)
  )
    return fail(r);
  if (kind === "banners" && data.status === "published" && !data.thumbnail)
    return fail(r, 400, "Vui lòng chọn ảnh bìa");
  for (const [ref, type] of [
    [data.serviceId, "services"],
    [data.categoryId, "categories"],
    [data.referenceId, ""],
  ])
    if (
      ref &&
      !(await Item.exists({ _id: ref, ...(type ? { kind: type } : {}) }))
    )
      return fail(r);
  const item = old || new Item({ kind });
  if (old && old.get("slug") !== data.slug)
    item.set("previous", [...old.get("previous"), old.get("slug")]);
  item.set(data);
  if (data.status === "published" && !item.get("publishedAt"))
    item.set("publishedAt", new Date());
  ok(r, await item.save());
});
