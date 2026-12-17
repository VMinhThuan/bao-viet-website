import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import { randomBytes } from "node:crypto";
import { spawn, execFileSync } from "node:child_process";
import { once } from "node:events";
import { setTimeout as wait } from "node:timers/promises";
import mongoose from "mongoose";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:5279",
  db = "baoviet_test_" + randomBytes(8).toString("hex");
const env = {
  ...process.env,
  NODE_ENV: "test",
  VERCEL: "",
  VERCEL_URL: "",
  MONGODB_DB: db,
  PORT: "5279",
  MONGODB_URI: "mongodb://127.0.0.1:27428/" + db,
  CLIENT_URL: base,
  ADMIN_EMAIL: "qa@example.invalid",
  ADMIN_PASSWORD: randomBytes(20).toString("hex"),
  SMTP_HOST: "",
  LEAD_NOTIFICATION_EMAIL: "",
};
for (const script of ["seed", "create-admin"])
  execFileSync(process.execPath, ["backend/dist/" + script + ".js"], { env });
const server = spawn(process.execPath, ["backend/dist/server.js"], {
  env,
  stdio: "inherit",
});
let browser;
try {
  for (let i = 0; i < 60; i++) {
    if (
      await fetch(base + "/health")
        .then((r) => r.ok)
        .catch(() => false)
    )
      break;
    await wait(200);
  }
  assert.equal(server.exitCode, null);
  browser = await chromium.launch();
  const page = await browser.newPage({
    baseURL: base,
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("Failed to load resource"))
      errors.push(m.text().slice(0, 200));
  });
  const get = async (p) => fetch(base + p);
  const publicData = (await (await get("/api/v1/public/home")).json()).data;
  const pages = [
    "/",
    ...["pages", "services", "locations", "categories"].flatMap((k) =>
      publicData[k].map(
        (x) =>
          ({
            pages: "/",
            services: "/dich-vu/",
            locations: "/khu-vuc/",
            categories: "/kien-thuc/chuyen-muc/",
          })[k] + x.slug,
      ),
    ),
  ];
  assert.equal((await get("/khong-co")).status, 404);
  assert.equal((await get("/api/v1/admin/leads")).status, 401);
  assert.equal((await get("/admin/dashboard")).url, base + "/admin/login");
  assert.equal(
    (await fetch(base + "/api/v1/public/leads", { method: "POST" })).status,
    403,
  );
  const test = (body) =>
    fetch(base + "/api/v1/public/leads", {
      method: "POST",
      headers: {
        Origin: base,
        "X-BV": "1",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
  assert.equal((await test({})).status, 400);
  assert.match(await (await get("/robots.txt")).text(), /sitemap.xml/);
  let count = 0;
  for (const width of [1440, 390, 360, 375, 768, 1024, 1920]) {
    await page.setViewportSize({ width, height: width > 1100 ? 960 : 844 });
    for (const path of pages) {
      const res = await page.goto(path);
      assert.equal(res.status(), 200, path);
      const source = await res.text();
      for (const what of [
        "<h1",
        "application/ld+json",
        'rel="canonical"',
        "og:title",
        'name="description"',
      ])
        assert.ok(source.includes(what), path + what);
      const status = await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = "eager";
            return img.decode().catch(() => {});
          }),
        );
        return [
          document.documentElement.scrollWidth - innerWidth,
          [...document.images].filter((a) => !a.naturalWidth).length,
        ];
      });
      if (
        path === "/" ||
        ((width === 1440 || width === 390) &&
          ["/bang-gia", "/dich-vu", "/lien-he"].includes(path))
      )
        await page.screenshot({
          path: "docs/qa/" + (path.slice(1) || "home") + "-" + width + ".png",
        });
      assert.deepEqual(status, [0, 0], path + width);
      count++;
    }
    console.log(width, count, errors.slice(0, 1));
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByLabel("Mở menu").click();
  await page.getByLabel("Mở danh sách Khu vực phục vụ").click();
  await page.locator("nav").getByText("TP.HCM").click();
  await page.waitForURL("**/khu-vuc/tp-hcm");
  assert.equal(
    await page.inputValue("[name=locationId]"),
    publicData.locations[0]._id,
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.locator(".faq button").first().click();
  assert.equal(
    await page.locator(".faq button").first().getAttribute("aria-expanded"),
    "true",
  );
  await page.locator(".card").first().click();
  await page.waitForURL("**/dich-vu/*");
  await page.locator("form button").click();
  await page.getByText("Vui lòng nhập họ tên").waitFor();
  await page.fill("[name=fullName]", "Kiểm thử nội bộ");
  await page.fill("[name=phone]", "0900000000");
  await page.selectOption("[name=locationId]", { index: 1 });
  await page.check("[name=consentAccepted]");
  await page.locator("form button").click();
  await page.getByText("Đã nhận yêu cầu tư vấn").waitFor();
  await page.goto("/admin/login");
  await page.fill("[name=email]", env.ADMIN_EMAIL);
  await page.fill("[name=password]", env.ADMIN_PASSWORD);
  await page.locator("form button").click();
  await page.waitForURL("**/admin/dashboard");
  await page.getByText("Kiểm thử nội bộ", { exact: false }).first().waitFor();
  await page.screenshot({ path: "docs/qa/dashboard-test.png" });
  await page.locator("td a").first().click();
  const save = async () => {
    await page.getByText("Lưu thay đổi").click();
    await page.waitForURL("**?saved=1");
  };
  await page.locator("select").first().selectOption("CONTACTED");
  await save();
  await page.locator("td .badge").getByText("Đã liên hệ").waitFor();
  await page.goto("/admin/pricing");
  await page.locator("td a").first().click();
  await page.getByLabel("Kiểu giá").selectOption("FROM");
  await page.getByLabel("Giá tối thiểu").fill("123456");
  await save();
  assert.match(await (await get("/bang-gia")).text(), /123.456/);
  await page.goto("/admin/posts/new");
  await page.getByLabel("Tiêu đề", { exact: true }).fill("Kiểm thử bài viết");
  await page.getByLabel("Đường dẫn", { exact: true }).fill("kiem-thu");
  await page
    .getByLabel("Nội dung (Markdown)")
    .fill("## Phần đầu\nNội dung kiểm thử");
  await save();
  assert.equal((await get("/kien-thuc/kiem-thu")).status, 404);
  await page.locator("td a").first().click();
  await page.getByLabel("Trạng thái").selectOption("published");
  await save();
  assert.match(
    await (await get("/kien-thuc/kiem-thu")).text(),
    /<title>Kiểm thử bài viết/,
  );
  assert.match(await (await get("/sitemap.xml")).text(), /kien-thuc\/kiem-thu/);
  const api = page.request;
  const origin = { Origin: base, "X-BV": "1" };
  const posts = (await (await api.get("/api/v1/admin/posts")).json()).data;
  const endpoint = "/api/v1/admin/posts/" + posts[0]._id;
  assert.equal(
    (
      await api.patch(endpoint, {
        headers: origin,
        data: { slug: "doi-duong-dan" },
      })
    ).status(),
    200,
  );
  assert.equal(
    (await fetch(base + "/kien-thuc/kiem-thu", { redirect: "manual" })).status,
    301,
  );
  assert.equal((await api.delete(endpoint, { headers: origin })).status(), 200);
  assert.equal((await get("/kien-thuc/doi-duong-dan")).status, 404);
  const leads = await (
    await api.get("/api/v1/admin/leads?status=CONTACTED&q=0900&page=1")
  ).json();
  assert.equal(leads.meta.total, 1);
  assert.equal(leads.data[0].notificationStatus, "disabled");
  assert.equal(
    (
      await api.post("/api/v1/admin/media", {
        headers: origin,
        multipart: {
          image: {
            name: "wrong.png",
            mimeType: "image/png",
            buffer: Buffer.from("not an image"),
          },
        },
      })
    ).status(),
    400,
  );
  const upload = await api.post("/api/v1/admin/media", {
    headers: origin,
    multipart: {
      image: {
        name: "qa.webp",
        mimeType: "image/webp",
        buffer: readFileSync("frontend/public/images/0.webp"),
      },
    },
  });
  assert.equal(upload.status(), 200);
  const media = (await upload.json()).data;
  assert.equal(media.imageData, undefined);
  const image = await get(media.thumbnail);
  assert.equal(image.headers.get("content-type"), "image/webp");
  assert.equal((await image.arrayBuffer()).byteLength, media.size);
  assert.equal(
    (
      await api.delete("/api/v1/admin/media/" + media._id, { headers: origin })
    ).status(),
    200,
  );
  assert.equal((await get(media.thumbnail)).status, 404);
  for (const screen of [
    "dashboard",
    "leads",
    "services",
    "pricing",
    "posts",
    "categories",
    "locations",
    "testimonials",
    "faqs",
    "banners",
    "blocks",
    "media",
    "pages",
    "seo",
    "settings",
    "account",
  ]) {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/admin/" + screen);
    await page.locator(".panel").first().waitFor();
    await page.locator(".animate-pulse").waitFor({ state: "hidden" });
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      ),
      0,
      screen,
    );
  }
  assert.equal(
    (await api.post("/api/v1/auth/logout", { headers: origin })).status(),
    200,
  );
  assert.equal((await api.get("/api/v1/admin/leads")).status(), 401);
  for (let i = 0; i < 5; i++)
    if (i === 4) assert.equal((await test({})).status, 429);
    else await test({});
  assert.deepEqual(errors.slice(0, 3), []);
  console.log("PASS", count, "page widths + API & E2E");
} finally {
  await browser?.close();
  if (server.exitCode === null) {
    server.kill();
    await once(server, "exit");
  }
  await mongoose.connect(env.MONGODB_URI);
  if (mongoose.connection.name === db) await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
}
