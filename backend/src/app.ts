import express from "express";
import compression from "compression";
import helmet from "helmet";
import { readFileSync } from "node:fs";
import { publishedCatalog } from "./catalog.js";
import { ZodError } from "zod";
import { base, connect, env, readOnly, site, Item, live, prod } from "./db.js";
import { api, account, fail, log } from "./api.js";
const bundle = "../../frontend/ssr/render.js";
const { render, links } = await import(bundle);
const assets = JSON.parse(
  readFileSync("frontend/dist/.vite/manifest.json", "utf8"),
)["src/client.tsx"];
const app = express();
if (env.VERCEL) app.set("trust proxy", 1);
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        "upgrade-insecure-requests": prod ? [] : null,
        "script-src": ["'self'", "https://www.googletagmanager.com"],
        "connect-src": [
          "'self'",
          "https://*.google-analytics.com",
          "https://*.analytics.google.com",
          "https://www.googletagmanager.com",
        ],
        "img-src": ["'self'", "https:", "data:"],
      },
    },
    strictTransportSecurity: prod ? undefined : false,
  }),
  compression(),
  express.json({ limit: "200kb" }),
);
if (!env.VERCEL)
  app.use(express.static("frontend/dist", { index: false, redirect: false }));
const catalog = readOnly ? publishedCatalog() : null;
const loadSite = () => catalog || site();
app.use(async (q, r, next) => {
  if (!readOnly) {
    try {
      await connect();
    } catch {
      return fail(r, 503, "Chưa kết nối được cơ sở dữ liệu");
    }
  }
  if (q.path === "/health") {
    if (!readOnly) await Item.db.db!.admin().ping();
    r.status(readOnly ? 503 : 200).json({ ok: !readOnly });
    return;
  }
  if (readOnly) {
    r.set("X-Robots-Tag", "noindex");
    if (q.path.startsWith("/api/")) {
      const data = await loadSite();
      const match = q.path.match(
        /^\/api\/v1\/public\/([a-z]+)(?:\/([a-z0-9-]+))?$/,
      );
      if (q.method !== "GET" || !match)
        return fail(
          r,
          503,
          "Hệ thống đang chờ kết nối dữ liệu. Vui lòng gọi trực tiếp.",
        );
      const rows =
        match[1] === "home"
          ? data
          : Object.hasOwn(data, match[1])
            ? data[match[1]]
            : null;
      const result =
        match[2] && Array.isArray(rows)
          ? rows.find((x) => x.slug === match[2])
          : rows;
      if (!result) return fail(r, 404);
      r.json({
        success: true,
        message: "Nội dung chỉ đọc",
        data: result,
        meta: { readOnly: true },
      });
      return;
    }
  }
  next();
});
app.use("/api/v1", api, (_, r) => fail(r, 404));
app.get("/uploads/:slug.webp", async (q, r) => {
  if (readOnly || !/^[a-f0-9]{32}$/.test(q.params.slug)) return fail(r, 404);
  const img = await Item.findOne({
    ...live,
    kind: "media",
    slug: q.params.slug,
  }).select("+imageData");
  if (!img?.imageData) return fail(r, 404);
  r.type("image/webp")
    .set("Cache-Control", "public, max-age=3600")
    .send(img.imageData);
});
app.get("/robots.txt", (_, r) =>
  r
    .type("text")
    .send(
      "User-agent: *\nDisallow: /admin\nDisallow: /api/\nSitemap: " +
        base +
        "/sitemap.xml",
    ),
);
app.get("/sitemap.xml", async (_, r) => {
  r.type("xml").send(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      links(await loadSite())
        .map((p: string) => "<url><loc>" + base + p + "</loc></url>")
        .join("") +
      "</urlset>",
  );
});
const safe = (x: unknown) => JSON.stringify(x).replace(/</g, "\\u003c");
app.get("/{*rest}", async (q, r) => {
  const path = q.path;
  if (path !== "/" && path.endsWith("/")) {
    r.redirect(301, base + path.replace(/\/+$/, ""));
    return;
  }
  const admin = path.startsWith("/admin");
  if (admin) {
    r.set({ "X-Robots-Tag": "noindex", "Cache-Control": "no-store" });
    if (path !== "/admin/login" && (readOnly || !(await account(q))))
      return r.redirect("/admin/login");
    if (path === "/admin") return r.redirect("/admin/dashboard");
  }
  const data: Record<string, unknown> | null = admin
    ? null
    : { ...(await loadSite()), readOnly };
  if (!admin && !data?.settings) throw Error("Chưa khởi tạo dữ liệu");
  const out = admin
    ? {
        status: 200,
        html: "",
        head: '<title>Quản trị Bảo Việt</title><meta name="robots" content="noindex">',
      }
    : render(JSON.parse(safe(data)), path, base);
  if (!readOnly && out.status === 404) {
    const prefix: Record<string, string> = {
      "/dich-vu/": "services",
      "/khu-vuc/": "locations",
      "/kien-thuc/": "posts",
      "/kien-thuc/chuyen-muc/": "categories",
      "/": "pages",
    };
    const start = path.slice(0, path.lastIndexOf("/") + 1);
    if (Object.hasOwn(prefix, start)) {
      const item = await Item.findOne({
        ...live,
        kind: prefix[start],
        previous: path.slice(start.length),
      });
      if (item) return r.redirect(301, start + item.slug);
    }
  }
  r.status(out.status)
    .type("html")
    .send(
      `<!doctype html><html lang="vi" data-type="service"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="page-type" content="service"><meta name="site-kind" content="other"><meta name="theme-color" content="#145547"><link rel="icon" href="/icon.svg">${out.head}${assets.css.map((file: string) => '<link rel="stylesheet" href="/' + file + '">').join("")}${admin ? "" : '<script type="application/ld+json">' + safe(out.schema) + "</script>"}</head><body id="top"><div id="app">${out.html}</div><script type="application/json" id="data">${safe(data)}</script><script type="module" src="/${assets.file}"></script></body></html>`,
    );
});
app.use(((err, _q, r, _next) => {
  if (
    err instanceof ZodError ||
    err.name === "MulterError" ||
    err.status === 400
  )
    return fail(r);
  if (err.code === 11000) return fail(r, 409, "Đường dẫn đã được sử dụng");
  if (err.status === 404) return fail(r, 404, "Không tìm thấy tệp");
  if (err.status === 413) return fail(r, 413, "Nội dung quá lớn");
  log.error({ name: err.name }, "Lỗi xử lý yêu cầu");
  fail(r, 500, "Không thể xử lý lúc này, vui lòng thử lại sau");
}) as express.ErrorRequestHandler);
export default app;
