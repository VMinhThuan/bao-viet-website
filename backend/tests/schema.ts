import test from "node:test";
import assert from "node:assert/strict";
import { input, content } from "../src/db.js";
const lead = {
  fullName: "Kiểm thử",
  phone: "0900000000",
  serviceId: "a".repeat(24),
  locationId: "b".repeat(24),
  consentAccepted: true,
};
test("Chỉ nhận các trường biểu mẫu công khai", () =>
  assert.deepEqual(
    input.parse({ ...lead, status: "COMPLETED", internalNotes: "a" }),
    lead,
  ));
for (const [name, changes] of Object.entries({
  "Thiếu đồng ý": { consentAccepted: false },
  "Sai số điện thoại": { phone: "0123" },
  Bot: { website: "link" },
  "Tên rỗng": { fullName: " " },
  "Mã sai": { serviceId: { $ne: "" } },
})) {
  test(name, () =>
    assert.equal(input.safeParse({ ...lead, ...changes }).success, false),
  );
}
const page = { slug: "cham-soc", title: "Chăm sóc", status: "published" };
test("Lọc trường ngoài schema", () =>
  assert.deepEqual(content.parse({ ...page, passwordHash: "x" }), page));
test("Chặn slug sai", () =>
  assert.equal(
    content.safeParse({ ...page, slug: "../admin" }).success,
    false,
  ));
test("Chặn URL script", () =>
  assert.equal(
    content.safeParse({ ...page, thumbnail: "javascript:alert()" }).success,
    false,
  ));
test("Chặn URL thiếu giao thức", () =>
  assert.equal(
    content.safeParse({ ...page, thumbnail: "//bad.test" }).success,
    false,
  ));
