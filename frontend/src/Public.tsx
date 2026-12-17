import { useState, useEffect, ReactNode } from "react";
import { useLocation } from "react-router";
import {
  ArrowRight,
  ArrowUp,
  Phone,
  Clock3,
  Mail,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  MapPin,
  Check,
  HeartHandshake,
  ShieldCheck,
  HandHeart,
  FileCheck2,
  Wallet,
  UsersRound,
  MessageCircle,
  Plus,
  Sun,
  HouseHeart,
  Quote,
  Star,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type RichText from "./Rich";
import { Site, Row, current, href, request, track, questions } from "./model";
const nav = [
  ["/", "Trang chủ"],
  ["/dich-vu", "Dịch vụ"],
  ["/bang-gia", "Bảng giá"],
  ["/khu-vuc", "Khu vực phục vụ"],
  ["/kien-thuc", "Kiến thức"],
  ["/gioi-thieu", "Giới thiệu"],
  ["/lien-he", "Liên hệ"],
];
export const Brand = () => (
  <a className="brand" href="/">
    <img src="/icon.svg" width="55" height="55" alt="" />
    <span>
      Giúp việc nhà<strong>Bảo Việt</strong>
    </span>
  </a>
);
const CTA = () => (
  <a className="btn" href="#tu-van">
    Đăng ký tư vấn <ArrowRight />
  </a>
);
const Mark = () => (
  <svg
    aria-hidden="true"
    width="32"
    height="26"
    viewBox="0 0 36 28"
    fill="currentColor"
  >
    <path d="M18 24Q7 14 18 1q11 13 0 23M16 25Q3 23 2 9q12 2 14 16m4 0Q33 23 34 9 22 11 20 25" />
  </svg>
);
function Title({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="title">
      <div className="over">{label}</div>
      <h2>{children}</h2>
    </div>
  );
}
function Header({ d, p }: { d: Site; p: string }) {
  const [open, toggle] = useState(false),
    [drop, set] = useState(""),
    [scroll, show] = useState(false);
  useEffect(() => {
    const update = () => show(scrollY > 450);
    update();
    addEventListener("scroll", update);
    return () => removeEventListener("scroll", update);
  }, []);
  const s = d.settings,
    tel = "tel:" + s.hotline.replace(/ /g, "");
  return (
    <>
      <a className="skip" href="#main">
        Đến nội dung chính
      </a>
      <div className="top">
        <div className="wrap flex items-center">
          <span>
            <Clock3 />
            {s.workingHours}
          </span>
          <a href={"mailto:" + s.email}>
            <Mail />
            {s.email}
          </a>
          <a href={tel}>
            <Phone />
            Hotline <b>{s.hotline}</b>
          </a>
        </div>
      </div>
      <header onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))toggle(false)}}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            set("");
            if(open)e.currentTarget.querySelector<HTMLButtonElement>(".hamb")?.focus()
            toggle(false);
          }
        }}
      >
        <div className="wrap flex items-center justify-between">
          <Brand />
          <button
            className="hamb" aria-controls="navigation"
            aria-expanded={open}
            aria-label={open ? "Đóng menu" : "Mở menu"}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav id="navigation" aria-label="Điều hướng chính" className={open ? "open" : ""}>
            {nav.map(([url, name]) => {
              const list =
                url === "/dich-vu"
                  ? d.services
                  : url === "/khu-vuc"
                    ? d.locations
                    : [];
              return (
                <div
                  className={
                    "navitem " +
                    (p === url || p.startsWith(url + "/") ? "active" : "")
                  }
                  key={url}
                  onMouseLeave={() => set("")}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) set("");
                  }}
                >
                  <a href={url} aria-current={p===url?"page":undefined}>{name}</a>
                  {!!list.length && (
                    <>
                      <button
                        aria-label={"Mở danh sách " + name}
                        aria-expanded={drop === url}
                        onClick={() => set(drop === url ? "" : url)}
                      >
                        <ChevronDown size={16} />
                      </button>
                      {drop === url && (
                        <div className="sub">
                          {list.map((x) => (
                            <a key={x.slug} href={href(x)}>
                              {x.title}
                            </a>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="header-action" onClick={() => toggle(false)}>
            <CTA />
          </div>
        </div>
      </header>
      <aside className={scroll ? "floating shown" : "floating"}>
        <a href={tel} aria-label="Gọi ngay">
          <Phone />
          <span>Gọi ngay</span>
        </a>
        <a aria-label="Nhắn Zalo" href={s.zaloUrl}>
          <b>Zalo</b>
          <span>Nhắn Zalo</span>
        </a>
        <a href="#tu-van" aria-label="Tư vấn" onClick={() => toggle(false)}>
          <MessageCircle />
          <span>Tư vấn</span>
        </a>
        {scroll && (
          <a href="#top" aria-label="Lên đầu trang">
            <ArrowUp />
          </a>
        )}
      </aside>
    </>
  );
}
function Home({ x }: { x: Row }) {
  const split = x.title.indexOf(",") + 1;
  return (
    <section className="hero" data-enter="">
      <div className="wrap">
        <div className={x.title.length > 40 ? "copy longer" : "copy"}>
          <div className="over">
            <Mark />
            Chăm sóc người cao tuổi tại nhà
          </div>
          <h1>
            {x.title.slice(0, split)}
            <em>{x.title.slice(split).trim()}</em>
          </h1>
          <p>{x.excerpt}</p>
          <div className="actions">
            <a className="btn" href="#tu-van">
              <Phone />
              Đăng ký tư vấn
            </a>
            <a className="btn outlineBtn" href="#dich-vu">
              Xem dịch vụ <ArrowRight />
            </a>
          </div>
          <div className="features">
            <span>
              <ShieldCheck />
              Hồ sơ rõ ràng
            </span>
            <span>
              <HeartHandshake />
              Tư vấn miễn phí
            </span>
          </div>
        </div>
      <div className="photo">
        <img
          src={x.thumbnail || "/images/home1440.webp"}
          srcSet={
            x.thumbnail === "/images/home1440.webp"
              ? "/images/home768.webp 768w, /images/home1440.webp 1440w"
              : undefined
          }
          sizes="(max-width:760px) 100vw,(max-width:910px) 92vw, 48vw"
          fetchPriority="high"
          alt="Người chăm sóc trò chuyện cùng bà tại nhà"
        />
      </div>
      </div>
    </section>
  );
}
const formSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập họ tên")
    .max(90, "Họ tên quá dài"),
  phone: z
    .string()
    .transform((x) => x.replace(/[ .-]/g, ""))
    .pipe(
      z
        .string()
        .regex(/^(0|\+84)[35789]\d{8}$/, "Nhập số di động Việt Nam hợp lệ"),
    ),
  serviceId: z.string().min(1, "Vui lòng chọn dịch vụ"),
  locationId: z.string().min(1, "Vui lòng chọn khu vực"),
  consentAccepted: z.boolean().refine(Boolean, "Cần đồng ý để gửi yêu cầu"),
  website: z.string(),
});
function Consult({ d, x, selection }: { d: Site; x?: Row; selection?: {id:string} }) {
  const {
    register,setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(formSchema) });
  useEffect(()=>{if(selection)setValue("serviceId",selection.id,{shouldValidate:true})},[selection,setValue])
  const [sent, done] = useState(false),
    [error, set] = useState("");
  const submit = handleSubmit(async (data) => {
    set("");
    const params = new URLSearchParams(location.search);
    try {
      await request("public/leads", "POST", {
        ...data,
        landingPage: location.pathname,
        utmSource: params.get("utm_source") || "",
        utmMedium: params.get("utm_medium") || "",
        utmCampaign: params.get("utm_campaign") || "",
      });
      done(true);
      track("generate_lead");
    } catch (e) {
      set(
        e instanceof Error
          ? e.message
          : "Không gửi được yêu cầu. Vui lòng thử lại.",
      );
    }
  });
  return (
    <section className="dark" id="tu-van">
      <div className="wrap split">
        <div>
          <h2>Đăng ký tư vấn chăm sóc tại nhà</h2>
          <p>
            Chia sẻ nhu cầu của gia đình để Bảo Việt liên hệ và cùng bạn chọn
            hình thức chăm sóc phù hợp.
          </p>
          <a
            className="hot"
            href={"tel:" + d.settings.hotline.replace(/ /g, "")}
          >
            <Phone />
            {d.settings.hotline}
          </a>
          <a href={d.settings.zaloUrl}>Nhắn tin qua Zalo →</a>
        </div>
        {d.readOnly ? (
          <div className="panel">
            <h3>Liên hệ trực tiếp</h3>
            <p>
              Biểu mẫu tạm thời chưa tiếp nhận yêu cầu. Bạn có thể gọi điện hoặc
              nhắn Zalo để được tư vấn.
            </p>
            <a
              className="btn"
              href={"tel:" + d.settings.hotline.replace(/ /g, "")}
            >
              <Phone />
              Gọi tư vấn
            </a>
          </div>
        ) : sent ? (
          <div className="panel" role="status">
            <Check />
            <h3>Đã nhận yêu cầu tư vấn</h3>
            <p>Bảo Việt sẽ liên hệ qua số điện thoại bạn đã cung cấp.</p>
          </div>
        ) : (
          <form className="panel fields" onSubmit={submit} noValidate aria-busy={isSubmitting}>
             <span className="sr-only" role="status">{isSubmitting?"Đang gửi yêu cầu":Object.keys(errors).length?"Vui lòng kiểm tra lại thông tin đã nhập":""}</span>
            <label>
              Họ và tên
              <input autoComplete="name" {...register("fullName")} />
              <small>{errors.fullName?.message}</small>
            </label>
            <label>
              Số điện thoại
              <input type="tel" autoComplete="tel" {...register("phone")} />
              <small>{errors.phone?.message}</small>
            </label>
            {(["serviceId", "locationId"] as const).map((k, i) => (
              <label key={k}>
                {i ? "Khu vực" : "Hình thức chăm sóc"}
                <select
                  defaultValue={
                    x?.kind === (i ? "locations" : "services") ? x._id : ""
                  }
                  {...register(k)}
                >
                  <option value="">Vui lòng chọn</option>
                  {(i ? d.locations : d.services).map((y) => (
                    <option key={y._id} value={y._id}>
                      {y.title}
                    </option>
                  ))}
                </select>
                <small>{errors[k]?.message}</small>
              </label>
            ))}
            <input
              hidden
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
            <label className="full">
              <input type="checkbox" {...register("consentAccepted")} /> Tôi
              đồng ý với{" "}
              <a
                className="underline"
                target="_blank"
                href="/chinh-sach-bao-mat"
              >
                chính sách bảo mật
              </a>
              <small>{errors.consentAccepted?.message}</small>
            </label>
            {error && (
              <small role="alert" className="full">
                {error}
              </small>
            )}
            <button disabled={isSubmitting} className="btn full">
              {isSubmitting ? "Đang gửi…" : "Đăng ký tư vấn"}
              <ArrowRight />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
function Blog({ d, x, list }: { d: Site; x: Row; list: boolean }) {
  const [q, set] = useState(""),
    [page, go] = useState(0);
  const posts = d.posts.filter(
    (a) =>
      a !== x &&
      (x.kind !== "categories" || a.categoryId === x._id) &&
      (a.title + " " + a.excerpt).toLowerCase().includes(q.toLowerCase()),
  );
  if (!list && !posts.length) return null;
  return (
    <section>
      <div className="wrap">
        {list ? (
          <div className="filters">
            <label>
              Tìm bài viết
              <input
                type="search"
                value={q}
                onChange={(e) => {
                  go(0);
                  set(e.target.value);
                }}
              />
            </label>
            <label>
              Chuyên mục
              <select
                defaultValue={x.kind === "categories" ? href(x) : "/kien-thuc"}
                onChange={(e) => location.assign(e.target.value)}
              >
                <option value="/kien-thuc">Tất cả chuyên mục</option>
                {d.categories.map((c) => (
                  <option key={c.slug} value={href(c)}>
                    {c.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
        ) : (
          <Title label="Kiến thức">Bài viết về chăm sóc tại nhà</Title>
        )}
        <div className="tiles articles">
          {posts.slice(page * 6, page * 6 + (list ? 6 : 3)).map((a) => (
            <a className="card" href={href(a)} key={a.slug}>
              {a.thumbnail && (
                <img loading="lazy" src={a.thumbnail} alt={a.title} />
              )}
              <div>
                <span>
                  {d.categories.find((c) => c._id === a.categoryId)?.title} ·{" "}
                  {date(a.publishedAt)}
                </span>
                <h3>{a.title}</h3>
                <p>{a.excerpt}</p>
                <b>Đọc thêm →</b>
              </div>
            </a>
          ))}
        </div>
        {!posts.length && (
          <p>
            {q
              ? "Không tìm thấy bài viết phù hợp."
              : "Chưa có bài viết trong mục này."}
          </p>
        )}
        {list && posts.length > 6 && (
          <div className="actions">
            <button disabled={!page} onClick={() => go(page - 1)}>
              Trang trước
            </button>
            {page + 1}
            <button
              disabled={(page + 1) * 6 >= posts.length}
              onClick={() => go(page + 1)}
            >
              Trang sau
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
const date = (v: string) =>
  new Date(v).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
function price(y?: Row) {
  if (!y || !y.priceType || y.priceType === "CONTACT") return "Liên hệ tư vấn";
  const money = (v: number) => v.toLocaleString("vi-VN");
  return (
    (y.priceType === "FROM" ? "Từ " : "") +
    money(y.minimumPrice || 0) +
    (y.priceType === "RANGE" ? " – " + money(y.maximumPrice || 0) : "") +
    " đ" +
    (y.unit ? " / " + y.unit : "")
  );
}
const demoReviews = [
  {
    slug: "gia-dinh-chi-minh-thu",
    title: "Gia đình chị Minh Thư · Quận 7, TP.HCM",
    excerpt: "Chăm sóc người già ăn ở lại",
    content:
      "Bà ngoại mình năm nay 84 tuổi, đi lại chậm và hay kén ăn. Từ ngày có cô Hạnh do Bảo Việt giới thiệu qua ở cùng, bà vui vẻ hẳn, ăn uống điều độ và ngủ ngon hơn. Gia đình đi làm cả ngày cũng thật sự yên tâm.",
  },
  {
    slug: "gia-dinh-anh-hoang-nam",
    title: "Anh Hoàng Nam · TP. Thủ Dầu Một, Bình Dương",
    excerpt: "Chăm sóc người già ban ngày",
    content:
      "Hai vợ chồng đi làm khu công nghiệp nên cần người trông ba vào ban ngày. Tư vấn viên Bảo Việt lắng nghe rất kỹ lịch sinh hoạt, chọn được người hiền lành, đúng giờ và cuối ngày đều nhắn lại tình hình ăn uống của ba.",
  },
  {
    slug: "gia-dinh-chi-lan-anh",
    title: "Chị Lan Anh · Quận Bình Thạnh, TP.HCM",
    excerpt: "Chăm sóc người bệnh tại bệnh viện",
    content:
      "Đợt mẹ nằm viện sau phẫu thuật, nhà neo người không xoay kịp ca đêm. Nhờ có cô chăm sóc túc trực tại viện chu đáo, hỗ trợ lau người, đút cháo và báo điều dưỡng kịp thời, mẹ hồi phục nhanh và cả nhà đỡ vất vả hơn nhiều.",
  },
  {
    slug: "gia-dinh-co-thanh-mai",
    title: "Cô Thanh Mai · TP. Biên Hòa, Đồng Nai",
    excerpt: "Chăm sóc & hỗ trợ theo giờ",
    content:
      "Mình đặt lịch 3 buổi mỗi tuần để phụ nấu ăn, dọn phòng và trò chuyện cùng mẹ. Chi phí thống nhất rõ ràng từ đầu, người làm quen việc và rất nhẹ nhàng với người lớn tuổi.",
  },
];

function ReviewCarousel({ items }: { items: Row[] }) {
  const list = items.length ? items : (demoReviews as unknown as Row[]);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchX, setTouchX] = useState<number | null>(null);
  const total = list.length;
  const go = (n: number) => setIdx((n + total) % total);

  useEffect(() => {
    if (paused || total <= 1) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % total), 6000);
    return () => clearInterval(t);
  }, [paused, total]);

  return (
    <section
      className="cream reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="wrap">
        <Title label="Đánh giá từ khách hàng">
          Chia sẻ của các gia đình đã đồng hành
        </Title>
        <div
          className="carousel-shell"
          role="region"
          aria-roledescription="carousel"
          aria-label="Đánh giá từ gia đình"
          onTouchStart={(e) => setTouchX(e.touches[0]?.clientX ?? null)}
          onTouchEnd={(e) => {
            if (touchX === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? touchX) - touchX;
            if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
            setTouchX(null);
          }}
        >
          <div className="carousel-viewport">
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${idx * 100}%)` }}
            >
              {list.map((a) => (
                <div className="carousel-slide" key={a.slug}>
                  <blockquote className="review-card">
                    <div className="review-head">
                      <span className="review-stars" aria-label="Đánh giá 5 sao">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <Star key={s} />
                        ))}
                      </span>
                      <Quote className="review-quote-icon" aria-hidden="true" />
                    </div>
                    <p className="review-text">“{a.content}”</p>
                    <div className="review-author">
                      {a.thumbnail && (
                        <img src={a.thumbnail} width="48" height="48" alt="" />
                      )}
                      <div>
                        <b>{a.title}</b>
                        {a.excerpt && <span>{a.excerpt}</span>}
                      </div>
                    </div>
                  </blockquote>
                </div>
              ))}
            </div>
          </div>
          {total > 1 && (
            <div className="carousel-controls">
              <button
                type="button"
                className="carousel-btn"
                aria-label="Đánh giá trước"
                onClick={() => go(idx - 1)}
              >
                <ChevronLeft />
              </button>
              <div className="carousel-dots">
                {list.map((a, i) => (
                  <button
                    key={a.slug}
                    type="button"
                    className={i === idx ? "dot active" : "dot"}
                    aria-label={`Xem đánh giá ${i + 1}`}
                    aria-current={i === idx ? "true" : undefined}
                    onClick={() => setIdx(i)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="carousel-btn"
                aria-label="Đánh giá tiếp theo"
                onClick={() => go(idx + 1)}
              >
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Public({ d, Rich }: { d: Site; Rich?: typeof RichText }) {
  const p = useLocation().pathname,
    x = current(d, p),
    s = d.settings,
    home = p === "/",
    service = x?.kind === "services",
    local = x?.kind === "locations",
    about = p === "/gioi-thieu",
    listing = p === "/kien-thuc" || x?.kind === "categories",
    post = x?.kind === "posts";
  const [selection,choose]=useState<{id:string}>()
  const [faq, set] = useState("");
  useEffect(() => {
    const root = document.getElementById("main");
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sections = [...root.querySelectorAll("section:not(.hero):not(.intro)")];
    if (!("IntersectionObserver" in window)) {
      sections.forEach((s) => s.classList.add("in"));
      return;
    }
    document.documentElement.classList.add("anim-ready");
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" },
    );
    for (const s of sections) {
      if (s.getBoundingClientRect().top < innerHeight * 0.92) s.classList.add("in");
      else obs.observe(s);
    }
    return () => obs.disconnect();
  }, [p]);
  const group = nav.find(([u]) => u !== "/" && p.startsWith(u + "/"));
  const family = d.blocks.find((a) => a.slug === "gia-dinh"),
    steps = d.blocks.filter((a) => a.slug.startsWith("buoc-"));
  const services = d.services.filter((y) => y !== x);
  return (
    <>
      <Header d={d} p={p} />
      <main id="main" tabIndex={-1}>
        {!x ? (
          <section className="wrap">
            <h1>Không tìm thấy trang</h1>
            <a className="btn" href="/">
              Về trang chủ
            </a>
          </section>
        ) : (
          <>
            {home ? (
              <Home x={x} />
            ) : (
              <section className="cream intro">
                <div
                  className={"wrap " + (x.thumbnail && !post ? "split" : "")}
                >
                  <div>
                    <div className="crumb">
                      <a href="/">Trang chủ</a> /{" "}
                      {group && (
                        <>
                          <a href={group[0]}>{group[1]}</a> /{" "}
                        </>
                      )}
                      {x.title}
                    </div>
                    <h1>
                      {local
                        ? "Chăm sóc người cao tuổi tại " + x.title
                        : x.title}
                    </h1>
                    <p>{x.excerpt}</p>
                    {post && (
                      <p>
                        {x.author} · {date(x.publishedAt)} · Cập nhật{" "}
                        {date(x.updatedAt)}
                      </p>
                    )}
                    {local && (
                      <p>
                        {x.serviceAreas ||
                          "Liên hệ để xác nhận phạm vi phục vụ tại địa chỉ cụ thể."}
                      </p>
                    )}
                    {(service || local) && <CTA />}
                  </div>
                  {x.thumbnail && <img src={x.thumbnail} alt={x.title} />}
                </div>
              </section>
            )}
            {service && (
              <div className="wrap tasks">
                <h2>Công việc hằng ngày</h2>
                <p>{x.tasks}</p>
                <h3>Phù hợp với ai?</h3>
                <p>{x.suitableFor}</p>
              </div>
            )}
            {x.content && Rich && <Rich value={x.content} />}
            {(home || p === "/dich-vu" || service || local) &&
              !!services.length && (
                <section id="dich-vu">
                  <div className="wrap">
                    <Title label="Dịch vụ của Bảo Việt">
                      {service
                        ? "Dịch vụ khác"
                        : "Giải pháp chăm sóc phù hợp với gia đình bạn"}
                    </Title>
                    <div className="cards">
                      {services.map((a) => (
                        <a href={href(a)} key={a.slug} className="card">
                          <img
                            loading="lazy"
                            src={a.thumbnail || "/images/2.webp"}
                            alt={a.title}
                          />
                          <div>
                            <h3>
                              {a.slug.endsWith("ban-ngay") ? (
                                <Sun />
                              ) : a.slug.includes("benh-vien") ? (
                                <ShieldCheck />
                              ) : a.slug.includes("theo-gio") ? (
                                <Clock3 />
                              ) : (
                                <HouseHeart />
                              )}
                              {a.title}
                            </h3>
                            <p>{a.excerpt}</p>
                            <p>{a.suitableFor}</p>
                            <b>
                              Xem chi tiết <ArrowRight />
                            </b>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </section>
              )}
            {(home || about) && family && (
              <section className="cream story">
                <div className="wrap split">
                  <img
                    width="762"
                    height="506"
                    loading="lazy"
                    src={family.thumbnail || "/images/2.webp"}
                    alt="Đồng hành cùng bà khi đi dạo"
                  />
                  <div>
                    <div className="over">Vì sao chọn Bảo Việt?</div>
                    <h2>{family.title}</h2>
                    <p>{family.excerpt}</p>
                    {family.content
                      ?.split("\n")
                      .filter(Boolean)
                      .map((t, i) => {
                        const Icon =
                          [UsersRound, FileCheck2, Wallet, HandHeart][i] ||
                          Check;
                        return (
                          <div className="point" key={i}>
                            <Icon />
                            {t}
                          </div>
                        );
                      })}
                  </div>
                </div>
              </section>
            )}
            {(home || service || local || about || p === "/dich-vu") &&
              !!steps.length && (
                <section className="process">
                  <div className="wrap">
                    <Title label="Quy trình">
                      {steps.length === 4 ? "Bốn bước" : "Các bước"} để bắt đầu
                      chăm sóc
                    </Title>
                    <div className="steps">
                      {steps.map((t, i) => (
                        <div key={t._id}>
                          <b>{i + 1}</b>
                          <h3>{t.title}</h3>
                          <p>{t.excerpt}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}
            {(home || service || local || p === "/bang-gia") && (
              <section className="tint">
                <div className="wrap">
                  <Title label="Chi phí dịch vụ">
                    Bảng giá chăm sóc tại nhà
                  </Title>
                  {d.services
                    .filter((a) => !service || a === x)
                    .map((a) => {
                      const y = d.prices.find((y) => y.serviceId === a._id);
                      return (
                        <div className="pricing" key={a.slug}>
                          <div>
                            <h3>{a.title}</h3>
                            {y?.excerpt}
                          </div>
                          <strong>{price(y)}</strong>
                          <a className="btn" href="#tu-van" onClick={()=>choose({id:a._id})}>
                            Nhận tư vấn chi phí
                          </a>
                        </div>
                      );
                    })}
                  <p>
                    Chi phí phụ thuộc vào giờ làm, khu vực và mức độ hỗ trợ sinh
                    hoạt.
                  </p>
                </div>
              </section>
            )}
            {(home || p === "/khu-vuc") && (
              <section>
                <div className="wrap">
                  <Title label="Địa bàn phục vụ">Khu vực chăm sóc tại nhà</Title>
                  <div className="tiles">
                    {d.locations.map((a) => (
                      <a className="place" key={a.slug} href={href(a)}>
                        <h3>
                          <MapPin />
                          {a.title}
                          <ArrowRight />
                        </h3>
                        <p>{a.excerpt}</p>
                      </a>
                    ))}
                  </div>
                </div>
              </section>
            )}
            {(home || about || service) && <ReviewCarousel items={d.testimonials} />}
            {(home || service || local || p === "/bang-gia") &&
              !!questions(d, x).length && (
                <section>
                  <div className="wrap split faq-layout">
                    <div>
                      <div className="over">Giải đáp</div>
                      <h2>Câu hỏi về dịch vụ chăm sóc</h2>
                      <p>Bạn có câu hỏi riêng về trường hợp của gia đình?</p>
                      <a className="btn outlineBtn" href={s.zaloUrl}>Nhắn tin qua Zalo <ArrowRight/></a>
                    </div>
                    <div>
                      {questions(d, x).map((a) => (
                        <div className="faq" key={a.slug}>
                          <button
                            aria-expanded={faq === a.slug}
                            onClick={() => set(faq === a.slug ? "" : a.slug)}
                          >
                            {a.title}
                            <Plus />
                          </button>
                          {faq === a.slug && <p>{a.excerpt}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}
            {(home || listing || post || service) && (
              <Blog d={d} x={x} list={listing} />
            )}
            {p === "/lien-he" && (
              <div className="wrap contacts">
                <p>
                  <MapPin />
                  {s.address}
                </p>
                <p>
                  <Clock3 />
                  {s.workingHours}
                </p>
                <a href={"mailto:" + s.email}>
                  <Mail />
                  {s.email}
                </a>
              </div>
            )}
          </>
        )}
      <Consult d={d} x={x} selection={selection} />
      </main>
      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <Brand />
              <p>{s.excerpt}</p>
            </div>
            <div>
              <h3>Dịch vụ</h3>
              {d.services.map((a) => (
                <a key={a.slug} href={href(a)}>
                  {a.title}
                </a>
              ))}
              <a href="/bang-gia">Bảng giá</a>
              <a href="/chinh-sach-bao-mat">Chính sách bảo mật</a>
            </div>
            <div>
              <h3>Khu vực</h3>
              {d.locations.map((a) => (
                <a key={a.slug} href={href(a)}>
                  {a.title}
                </a>
              ))}
            </div>
            <div>
              <h3>Liên hệ</h3>
              {s.address}
              <a href={"mailto:" + s.email}>{s.email}</a>
              <a href={"tel:" + s.hotline.replace(/ /g, "")}>{s.hotline}</a>
              {s.workingHours}
              {s.socialUrl && <a href={s.socialUrl}>Mạng xã hội</a>}
            </div>
          </div>
          © {new Date().getFullYear()} {s.title} · Công ty TNHH Dịch Vụ Bảo Việt
        </div>
      </footer>
    </>
  );
}
