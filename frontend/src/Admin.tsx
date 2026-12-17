import { useState, useEffect, FormEvent } from "react";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  Users,
  HeartHandshake,
  Wallet,
  BookOpen,
  Tags,
  MapPin,
  MessagesSquare,
  HelpCircle,
  Image,
  GalleryHorizontal,
  Files,
  Search,
  Settings,
  User,
  ArrowRight,
} from "lucide-react";
import Markdown from "react-markdown";
import { Row, Site, request } from "./model";
import { Brand } from "./Public";
import "./admin.css";
const modules: Record<string, [string, any]> = {
  dashboard: ["Tổng quan", LayoutDashboard],
  leads: ["Khách hàng tư vấn", Users],
  services: ["Dịch vụ", HeartHandshake],
  pricing: ["Bảng giá", Wallet],
  posts: ["Bài viết", BookOpen],
  categories: ["Chuyên mục", Tags],
  locations: ["Khu vực phục vụ", MapPin],
  testimonials: ["Đánh giá khách hàng", MessagesSquare],
  faqs: ["Câu hỏi thường gặp", HelpCircle],
  blocks: ["Nội dung trang chủ", Files],
  banners: ["Ảnh bìa", GalleryHorizontal],
  media: ["Thư viện ảnh", Image],
  pages: ["Nội dung trang", Files],
  seo: ["SEO", Search],
  settings: ["Cài đặt website", Settings],
  account: ["Tài khoản", User],
};
const [, , part, key] = location.pathname.split("/"),
  kind = part === "pricing" ? "prices" : part === "seo" ? "pages" : part;
const statuses: Record<string, string> = {
  NEW: "Mới",
  CONTACTED: "Đã liên hệ",
  CONSULTING: "Đang tư vấn",
  COMPLETED: "Hoàn tất",
  CANCELLED: "Đã hủy",
  published: "Đã đăng",
  draft: "Bản nháp",
  pending: "Chờ gửi",
  disabled: "Chưa cấu hình",
  sent: "Đã gửi",
  failed: "Thất bại",
};
const fields: Record<string, string> = {
  title: "Tiêu đề",
  slug: "Đường dẫn",
  excerpt: "Mô tả ngắn",
  content: "Nội dung",
  author: "Tác giả",
  tasks: "Công việc",
  suitableFor: "Đối tượng phù hợp",
  serviceAreas: "Phạm vi phục vụ",
  thumbnail: "Đường dẫn ảnh",
  displayOrder: "Thứ tự",
  minimumPrice: "Giá tối thiểu (đ)",
  maximumPrice: "Giá tối đa (đ)",
  unit: "Đơn vị",
  hotline: "Điện thoại",
  email: "Email",
  address: "Địa chỉ",
  workingHours: "Giờ tư vấn",
  zaloUrl: "Liên kết Zalo",
  socialUrl: "Mạng xã hội",
  privacyPolicyVersion: "Phiên bản chính sách",
  metaTitle: "Tiêu đề SEO",
  metaDescription: "Mô tả SEO",
  canonicalUrl: "URL chuẩn",
  ogTitle: "Tiêu đề chia sẻ",
  ogDescription: "Mô tả chia sẻ",
  ogImage: "Ảnh chia sẻ",
  internalNotes: "Ghi chú nội bộ",
};
const extra: Record<string, string> = {
  blocks: "thumbnail content",
  pages: "thumbnail content",
  services: "thumbnail tasks suitableFor content",
  posts: "thumbnail author content",
  locations: "thumbnail serviceAreas content",
  banners: "thumbnail",
  testimonials: "thumbnail content",
  prices: "minimumPrice maximumPrice unit",
  settings:
    "hotline email address workingHours zaloUrl socialUrl privacyPolicyVersion",
  leads: "internalNotes",
};
const client = new QueryClient({
  defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
});
const url = "/admin/" + part;
const msg = (e: unknown) =>
  e instanceof Error ? e.message : "Không thể kết nối";
function Auth() {
  const login = part === "login",
    [error, set] = useState(""),
    [busy, wait] = useState(false);
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    wait(true);
    try {
      await request(
        "auth/" + (login ? "login" : "change-password"),
        "POST",
        Object.fromEntries(new FormData(e.currentTarget)),
      );
      location.assign(login ? "/admin/dashboard" : "/admin/login");
    } catch (err) {
      set(msg(err));
      wait(false);
    }
  }
  return (
    <div className={login ? "login" : ""}>
      <form className="panel" onSubmit={send}>
        <Brand />
        <h1>{login ? "Đăng nhập quản trị" : "Đổi mật khẩu"}</h1>
        {login ? (
          <label>
            Email
            <input name="email" type="email" required autoComplete="username" />
          </label>
        ) : (
          <label>
            Mật khẩu hiện tại
            <input
              name="old"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>
        )}
        <label>
          {login ? "Mật khẩu" : "Mật khẩu mới (từ 12 ký tự)"}
          <input
            name="password"
            type="password"
            minLength={login ? 1 : 12}
            autoComplete={login ? "current-password" : "new-password"}
            required
          />
        </label>
        <small role="alert">{error}</small>
        <button className="btn" disabled={busy}>
          {login ? "Đăng nhập" : "Đổi mật khẩu"}
          <ArrowRight />
        </button>
      </form>
    </div>
  );
}
const stamp = (x: string) => new Date(x).toLocaleString("vi-VN");
function Table({ rows }: { rows: Row[] }) {
  return !rows.length ? (
    <p>Chưa có dữ liệu.</p>
  ) : (
    <div className="scrolltable">
      <table>
        <thead>
          <tr>
            <th>{rows[0].fullName ? "Khách hàng" : "Tên"}</th>
            <th>Trạng thái</th>
            <th>Ngày tạo</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((y) => (
            <tr key={y._id}>
              <td>
                {y.thumbnail && <img src={y.thumbnail} alt="" />}
                {y.title || y.fullName}
                <div>{y.phone || y.slug}</div>
              </td>
              <td>
                <span className="badge">{statuses[y.status]}</span>
              </td>
              <td>{stamp(y.createdAt)}</td>
              <td>
                <a href={(y.fullName ? "/admin/leads" : url) + "/" + y._id}>
                  Chi tiết
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Dashboard({ data, d }: { data: any; d: Site }) {
  const counts = Object.fromEntries(
    data.byStatus.map((v: any) => [v._id, v.count]),
  );
  return (
    <>
      <div className="stats">
        {Object.entries({
          "Tổng yêu cầu": data.byDay.reduce(
            (n: number, a: any) => n + a.count,
            0,
          ),
          Mới: counts.NEW,
          "Đang tư vấn": counts.CONSULTING,
          "Hoàn tất": counts.COMPLETED,
          "Bài đã đăng": data.posts,
          "Dịch vụ": data.services,
        }).map(([name, n]) => (
          <div className="panel" key={name}>
            {name}
            <strong>{Number(n || 0)}</strong>
          </div>
        ))}
      </div>
      <div className="panel">
        <h3>Yêu cầu theo ngày</h3>
        {data.byDay.length ? (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data.byDay}>
              <XAxis dataKey="_id" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar name="Yêu cầu" dataKey="count" fill="#145547" radius={5} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p>Chưa có yêu cầu trong khoảng thời gian này.</p>
        )}
        {["byService", "byLocation"].map((k, i) => (
          <div key={k}>
            {data[k].map((a: any) => (
              <span className="badge" key={a._id}>
                {(i ? d.locations : d.services).find((y) => y._id === a._id)
                  ?.title || "Đã ẩn"}{" "}
                · {a.count}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="panel">
        <h3>Khách hàng mới nhất</h3>
        <Table rows={data.recent} />
      </div>
    </>
  );
}
function Editor({ value, d }: { value: any; d: Site }) {
  const [v, set] = useState<any>(value),
    [dirty, change] = useState(false),
    [error, warn] = useState(""),
    [busy, wait] = useState(false),
    [preview, view] = useState(false);
  const lead = kind === "leads",
    settings = kind === "settings",
    media = kind === "media",
    link = "admin/" + kind + (v._id ? "/" + v._id : "");
  useEffect(() => {
    const leave = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = true;
    };
    if (dirty) window.addEventListener("beforeunload", leave);
    return () => window.removeEventListener("beforeunload", leave);
  }, [dirty]);
  function edit(k: string, t: any) {
    change(true);
    set({ ...v, [k]: t });
  }
  async function action(method: string) {
    if (method === "DELETE" && !confirm("Xóa vĩnh viễn mục này?")) return;
    wait(true);
    warn("");
    try {
      const result = await request(
        link + (method === "POST" && lead ? "/retry" : ""),
        method,
        method === "DELETE" ? undefined : v,
      );
      if (method === "POST" && lead) {
        set({ ...v, notificationStatus: result.data.notificationStatus });
        wait(false);
        return;
      }
      change(false);
      setTimeout(() => location.assign(url + "?saved=1"), 50);
    } catch (e) {
      warn(msg(e));
      wait(false);
    }
  }
  function input(k: string) {
    const label =
      (kind === "blocks" && k === "slug"
        ? "Mã nội dung"
        : kind === "faqs"
          ? k === "title"
            ? "Câu hỏi"
            : k === "excerpt"
              ? "Câu trả lời"
              : ""
          : kind === "testimonials" && k === "title"
            ? "Tên khách hàng"
            : media
              ? "Mô tả ảnh"
              : "") || fields[k];
    const attr = {
      value: v[k] ?? "",
      onChange: (e: any) => edit(k, e.target.value),
    };
    if (k === "content")
      return (
        <div className="full" key={k}>
          <div className="actions">
            {[
              ["Tiêu đề", "## "],
              ["In đậm", "**Nội dung**"],
              ["Danh sách", "- "],
              ["Liên kết", "[Xem thêm](/lien-he)"],
            ].map(([name, code]) => (
              <button
                key={name}
                type="button"
                onClick={() => edit(k, (v[k] || "") + "\n\n" + code)}
              >
                {name}
              </button>
            ))}
            <button type="button" onClick={() => view(!preview)}>
              {preview ? "Soạn thảo" : "Xem trước"}
            </button>
          </div>
          {preview ? (
            <article>
              <Markdown>{v.content || ""}</Markdown>
            </article>
          ) : (
            <label>
              Nội dung (Markdown)
              <textarea rows={10} {...attr} />
            </label>
          )}
        </div>
      );
    return (
      <label key={k}>
        {label}
        {["excerpt", "internalNotes", "tasks", "serviceAreas"].includes(k) ? (
          <textarea rows={3} {...attr} />
        ) : (
          <input
            {...attr}
            required={["title", "slug"].includes(k)}
            pattern={k === "slug" ? "[a-z0-9]+(-[a-z0-9]+)*" : undefined}
            readOnly={
              k === "slug" &&
              (settings || (kind === "blocks" && !!key && key !== "new"))
            }
            type={
              k.includes("Price") || k === "displayOrder" ? "number" : "text"
            }
          />
        )}
      </label>
    );
  }
  function select(k: string, title: string, options: Record<string, string>) {
    return (
      <label>
        {title}
        <select value={v[k] || ""} onChange={(e) => edit(k, e.target.value)}>
          {Object.entries(options).map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
    );
  }
  const options = (rows: Row[]) =>
    Object.fromEntries(rows.map((y) => [y._id, y.title]));
  return (
    <form
      className="panel fields"
      onSubmit={(e) => {
        e.preventDefault();
        action(v._id ? "PATCH" : "POST");
      }}
    >
      {lead ? (
        <div className="full">
          <h3>{v.fullName}</h3>
          <p>
            {v.phone} · {stamp(v.createdAt)}
          </p>
          <p>
            {options(d.services)[v.serviceId]} ·{" "}
            {options(d.locations)[v.locationId]}
          </p>
          Thông báo email • {statuses[v.notificationStatus]}{" "}
          <button type="button" disabled={busy} onClick={() => action("POST")}>
            Gửi lại
          </button>
        </div>
      ) : (
        (media ? ["title"] : ["title", "slug", "excerpt", "displayOrder"]).map(
          input,
        )
      )}
      {!settings &&
        !media &&
        select(
          "status",
          "Trạng thái",
          lead
            ? Object.fromEntries(Object.entries(statuses).slice(0, 5))
            : { draft: "Bản nháp", published: "Đã đăng" },
        )}
      {kind === "posts" &&
        select("categoryId", "Chuyên mục", {
          "": "Chọn chuyên mục",
          ...options(d.categories),
        })}
      {kind === "faqs" &&
        select("referenceId", "Hiển thị tại", {
          "": "Dùng chung",
          ...options([...d.services, ...d.locations, ...d.pages]),
        })}
      {kind === "prices" && (
        <>
          {select("serviceId", "Dịch vụ", {
            "": "Chọn dịch vụ",
            ...options(d.services),
          })}
          {select("priceType", "Kiểu giá", {
            CONTACT: "Liên hệ",
            FIXED: "Cố định",
            FROM: "Giá từ",
            RANGE: "Khoảng giá",
          })}
        </>
      )}
      {kind === "testimonials" && (
        <label>
          <input
            type="checkbox"
            checked={!!v.consentConfirmed}
            onChange={(e) => edit("consentConfirmed", e.target.checked)}
          />{" "}
          Khách hàng đã đồng ý công bố
        </label>
      )}
      {extra[kind]?.split(" ").map(input)}
      {(extra[kind]?.includes("thumbnail") || media) && (
        <div>
          <label>
            Tải ảnh lên
            <input
              disabled={busy}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const body = new FormData();
                body.append("image", file);
                wait(true);
                try {
                  const result = await request("admin/media", "POST", body);
                  if (media) {
                    change(false);
                    setTimeout(() => location.assign("/admin/media"), 50);
                  } else edit("thumbnail", result.data.thumbnail);
                } catch (err) {
                  warn(msg(err));
                } finally {
                  wait(false);
                }
              }}
            />
          </label>
          {v.thumbnail && (
            <>
              <img width="180" src={v.thumbnail} alt="Xem trước" />
              <code>{v.thumbnail}</code>
            </>
          )}
        </div>
      )}
      {[
        "banners",
        "pages",
        "posts",
        "services",
        "locations",
        "categories",
      ].includes(kind) && (
        <details open={part === "seo"} className="full">
          <summary>Thông tin SEO</summary>
          <div className="fields">
            {[
              "metaTitle",
              "metaDescription",
              "canonicalUrl",
              "ogTitle",
              "ogDescription",
              "ogImage",
            ].map(input)}
            {select("robots", "Lập chỉ mục", {
              "index,follow": "Cho phép",
              "noindex,follow": "Không cho phép",
            })}
          </div>
        </details>
      )}
      <small className="full" role="alert">
        {error}
      </small>
      <div className="actions full">
        {(!media || v._id) && (
          <button className="btn" disabled={busy}>
            {busy ? "Đang xử lý…" : "Lưu thay đổi"}
          </button>
        )}
        {v._id && !settings && kind !== "blocks" && (
          <button
            type="button"
            className="text-red-700"
            disabled={busy}
            onClick={() => action("DELETE")}
          >
            Xóa
          </button>
        )}
        <a href={url}>Quay lại</a>
      </div>
    </form>
  );
}
function Content() {
  const dash = part === "dashboard",
    lead = part === "leads",
    single = kind === "settings",
    [filters, set] = useState<Record<string, string>>({ page: "1" });
  const query = useQuery({
    queryKey: [kind, key, filters],
    queryFn: () =>
      request(
        "admin/" +
          kind +
          (key ? "/" + key : "") +
          "?" +
          new URLSearchParams(filters),
      ),
    enabled: key !== "new",
  });
  const site = useQuery({
    queryKey: ["home"],
    queryFn: () => request("public/home"),
  });
  if (query.error || site.error)
    return <p role="alert">{msg(query.error || site.error)}</p>;
  if (!site.data || (!query.data && key !== "new"))
    return <div className="panel animate-pulse">Đang tải dữ liệu…</div>;
  const d: Site = site.data.data,
    data = query.data?.data,
    meta = query.data?.meta;
  if (key || single)
    return (
      <Editor
        d={d}
        value={
          single
            ? data[0]
            : key === "new"
              ? {
                  status: "draft",
                  priceType: "CONTACT",
                  robots: "index,follow",
                }
              : data
        }
      />
    );
  const update = (k: string, t: string) =>
    set({ ...filters, page: "1", [k]: t });
  return (
    <>
      {location.search.includes("saved=1") && (
        <p role="status">Đã lưu thay đổi.</p>
      )}
      <form
        className="filters"
        onSubmit={(e) => {
          e.preventDefault();
          update("q", String(new FormData(e.currentTarget).get("q")));
        }}
      >
        {!dash && (
          <>
            <label>
              Tìm kiếm
              <input
                name="q"
                type="search"
                placeholder={lead ? "Tên hoặc số điện thoại" : "Tiêu đề"}
              />
            </label>
            <button className="btn">Tìm</button>
            <label>
              Trạng thái
              <select
                value={filters.status || ""}
                onChange={(e) => update("status", e.target.value)}
              >
                <option value="">Tất cả</option>
                {Object.entries(statuses)
                  .slice(lead ? 0 : 5, lead ? 5 : 7)
                  .map(([id, t]) => (
                    <option key={id} value={id}>
                      {t}
                    </option>
                  ))}
              </select>
            </label>
          </>
        )}
        {(dash || lead) && (
          <>
            <label>
              Từ ngày
              <input
                type="date"
                value={filters.from || ""}
                onChange={(e) => update("from", e.target.value)}
              />
            </label>
            <label>
              Đến ngày
              <input
                type="date"
                value={filters.to || ""}
                onChange={(e) => update("to", e.target.value)}
              />
            </label>
          </>
        )}
        {lead &&
          ["serviceId", "locationId"].map((k, i) => (
            <label key={k}>
              {i ? "Khu vực" : "Dịch vụ"}
              <select onChange={(e) => update(k, e.target.value)}>
                <option value="">Tất cả</option>
                {(i ? d.locations : d.services).map((y) => (
                  <option value={y._id} key={y._id}>
                    {y.title}
                  </option>
                ))}
              </select>
            </label>
          ))}
        {!dash && !lead && part !== "seo" && part !== "blocks" && (
          <a className="btn" href={url + "/new"}>
            Thêm mới
          </a>
        )}
      </form>
      {dash ? (
        <Dashboard d={d} data={data} />
      ) : (
        <div className="panel">
          <Table rows={data} />
          <div className="actions">
            <button
              disabled={meta.page <= 1}
              onClick={() => update("page", String(meta.page - 1))}
            >
              Trang trước
            </button>
            Trang {meta.page} · {meta.total} mục
            <button
              disabled={meta.page * meta.size >= meta.total}
              onClick={() => update("page", String(meta.page + 1))}
            >
              Trang sau
            </button>
          </div>
        </div>
      )}
    </>
  );
}
export default function Admin() {
  const [open, toggle] = useState(false);
  return (
    <QueryClientProvider client={client}>
      <div className="admin">
        {part === "login" ? (
          <Auth />
        ) : (
          <>
            <aside className={open ? "visible" : ""}>
              <Brand />
              {Object.entries(modules).map(([k, [name, Icon]]) => (
                <a
                  className={k === part ? "selected" : ""}
                  href={"/admin/" + k}
                  key={k}
                >
                  <Icon size={19} />
                  {name}
                </a>
              ))}
              <button
                onClick={async () => {
                  await request("auth/logout", "POST");
                  location.assign("/admin/login");
                }}
              >
                <LogOut size={19} />
                Đăng xuất
              </button>
            </aside>
            <main>
              <div className="adminbar">
                <button onClick={() => toggle(!open)} aria-label="Menu">
                  {open ? <X /> : <Menu />}
                </button>
                <h1>{modules[part]?.[0] || "Không tìm thấy mục"}</h1>
                <a href="/">Xem website</a>
              </div>
              {part === "account" ? <Auth /> : modules[part] && <Content />}
            </main>
          </>
        )}
      </div>
    </QueryClientProvider>
  );
}
