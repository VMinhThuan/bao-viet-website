import { config } from "dotenv";
import mongoose, { Schema } from "mongoose";
import { z } from "zod";
config({ path: "backend/.env", quiet: true });
export const env = process.env,
  prod = env.NODE_ENV === "production" || !!env.VERCEL,
  port = z.coerce
    .number()
    .int()
    .positive()
    .parse(env.PORT || 5173);
export const base = z
  .url()
  .parse(
    env.CLIENT_URL ||
      (env.VERCEL_PROJECT_PRODUCTION_URL &&
        "https://" + env.VERCEL_PROJECT_PRODUCTION_URL) ||
      (env.VERCEL_URL && "https://" + env.VERCEL_URL) ||
      (!prod ? "http://localhost:" + port : ""),
  )
  .replace(/\/$/, "");
if (prod && !base.startsWith("https://")) throw Error("Cần HTTPS");
export const readOnly = prod && !env.MONGODB_URI;
let opening: Promise<typeof mongoose> | undefined;
export function connect() {
  if (mongoose.connection.readyState === 1) return Promise.resolve(mongoose);
  if (readOnly) throw Error("MONGODB_URI required");
  return (opening ??= mongoose
    .connect(env.MONGODB_URI || "mongodb://127.0.0.1:27428/baoviet", {
      ...(env.MONGODB_DB
        ? { dbName: env.MONGODB_DB }
        : env.VERCEL
          ? { dbName: "baoviet" }
          : {}),
      serverSelectionTimeoutMS: 5000,
      maxPoolSize: 5,
      maxIdleTimeMS: 30000,
    })
    .finally(() => {
      opening = undefined;
    }));
}
export const kinds = [
  "settings",
  "pages",
  "services",
  "posts",
  "locations",
  "prices",
  "faqs",
  "testimonials",
  "banners",
  "blocks",
  "categories",
  "media",
] as const;
export const id = z.string().regex(/^[a-f0-9]{24}$/);
const short = z.string().trim().max(500),
  text = short.min(1),
  url = z
    .string()
    .max(2048)
    .refine((v) => !v.startsWith("//"))
    .regex(/^(https:\/\/[^\s]+|\/[a-zA-Z0-9_./-]+|)$/);
export const content = z
  .object({
    title: text,
    slug: z
      .string()
      .max(120)
      .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    status: z.enum(["published", "draft"]),
    excerpt: short,
    content: z.string().max(90000),
    thumbnail: url,
    metaTitle: short,
    metaDescription: short,
    canonicalUrl: url,
    ogTitle: short,
    ogDescription: short,
    ogImage: url,
    robots: z.enum(["index,follow", "noindex,follow"]),
    displayOrder: z.coerce.number().int(),
    categoryId: id.or(z.literal("")),
    serviceId: id.or(z.literal("")),
    referenceId: id.or(z.literal("")),
    author: short,
    suitableFor: short,
    tasks: short,
    serviceAreas: short,
    priceType: z.enum(["CONTACT", "FIXED", "RANGE", "FROM"]),
    minimumPrice: z.coerce.number().min(0),
    maximumPrice: z.coerce.number().min(0),
    unit: short,
    consentConfirmed: z.boolean(),
    hotline: short,
    workingHours: short,
    address: short,
    email: short,
    zaloUrl: url,
    socialUrl: url,
    privacyPolicyVersion: short,
  })
  .partial()
  .required({ title: true, status: true, slug: true });
type Entry = z.infer<typeof content> & {
  kind: string;
  publishedAt?: Date;
  previous?: string[];
  width?: number;
  height?: number;
  size?: number;
  imageData?: Buffer;
};
const fields = Object.fromEntries(
  Object.keys(content.shape).map((key) => [
    key,
    ["displayOrder", "minimumPrice", "maximumPrice"].includes(key)
      ? Number
      : key === "consentConfirmed"
        ? Boolean
        : String,
  ]),
);
const schema = new Schema<Entry>(
  {
    ...fields,
    kind: { type: String, enum: kinds, required: true },
    publishedAt: Date,
    previous: [String],
    width: Number,
    height: Number,
    size: Number,
    imageData: { type: Buffer, select: false },
  },
  { timestamps: true },
);
schema.index({ kind: 1, slug: 1 }, { unique: true });
schema.index({ kind: 1, status: 1, publishedAt: -1 });
schema.index(
  { serviceId: 1 },
  {
    unique: true,
    partialFilterExpression: { kind: "prices", status: "published" },
  },
);
export const Item = mongoose.model("Content", schema);
export const User = mongoose.model(
  "User",
  new Schema(
    {
      email: { type: String, unique: true, required: true },
      name: String,
      passwordHash: { type: String, required: true },
      role: { type: String, enum: ["admin", "editor"], default: "editor" },
      isActive: { type: Boolean, default: true },
      lastLoginAt: Date,
    },
    { timestamps: true },
  ),
);
export const Session = mongoose.model(
  "Session",
  new Schema({
    hash: { type: String, unique: true },
    userId: Schema.Types.ObjectId,
    expires: { type: Date, expires: 0 },
  }),
);
export const statuses = [
  "NEW",
  "CONTACTED",
  "CONSULTING",
  "COMPLETED",
  "CANCELLED",
] as const;
export const input = z.object({
  fullName: z.string().trim().min(2).max(90),
  phone: z.string().regex(/^(0|\+84)[35789]\d{8}$/),
  serviceId: id,
  locationId: id,
  consentAccepted: z.literal(true),
  website: z.literal("").optional(),
  utmSource: short.optional(),
  utmMedium: short.optional(),
  utmCampaign: short.optional(),
  landingPage: short.optional(),
});
const leads = new Schema(
  {
    fullName: String,
    phone: { type: String, index: true },
    serviceId: { type: String, index: true },
    locationId: { type: String, index: true },
    consentAccepted: Boolean,
    consentAt: Date,
    privacyPolicyVersion: String,
    source: { type: String, default: "website" },
    utmSource: String,
    utmMedium: String,
    utmCampaign: String,
    landingPage: String,
    status: { type: String, enum: statuses, default: "NEW" },
    internalNotes: String,
    notificationStatus: { type: String, default: "pending" },
  },
  { timestamps: true },
);
leads.index({ createdAt: -1 });
leads.index({ status: 1, createdAt: -1 });
export const Lead = mongoose.model("Lead", leads);
export const live = {
  status: "published" as const,
  $or: [{ kind: { $ne: "testimonials" } }, { consentConfirmed: true }],
};
export async function site() {
  const rows = await Item.find({ ...live, kind: { $ne: "media" } })
    .select("-previous -__v")
    .sort({ displayOrder: 1, publishedAt: -1, _id: 1 })
    .lean();
  return Object.fromEntries(
    kinds.map((k) => [
      k,
      k === "settings"
        ? rows.find((x) => x.kind === k)
        : rows.filter((x) => x.kind === k),
    ]),
  );
}

export const LimitBucket = mongoose.model(
  "LimitBucket",
  new Schema({
    _id: String,
    hits: Number,
    expires: { type: Date, expires: 0 },
  }),
);
