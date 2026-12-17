export type Row = {
  _id: string;
  title: string;
  slug: string;
  kind: string;
  excerpt: string;
  thumbnail: string;
  content: string;
  [key: string]: any;
};
export type Site = {
  readOnly?: boolean;
  settings: Row;
  services: Row[];
  locations: Row[];
  categories: Row[];
  prices: Row[];
  posts: Row[];
  pages: Row[];
  testimonials: Row[];
  faqs: Row[];
  banners: Row[];
  blocks: Row[];
};
export const routes: Record<string, string> = {
  services: "/dich-vu/",
  locations: "/khu-vuc/",
  categories: "/kien-thuc/chuyen-muc/",
  posts: "/kien-thuc/",
  pages: "/",
};
export const href = (x: Row) => routes[x.kind] + x.slug;
export function paths(d: Site) {
  return Object.keys(routes).flatMap((k) => d[k as keyof Site] as Row[]);
}
export function current(d: Site, p: string) {
  return p === "/"
    ? d.banners[0] || d.settings
    : paths(d).find((x) => href(x) === p);
}
export const questions = (d: Site, x: Row) =>
  d.faqs.filter((f) => !f.referenceId || f.referenceId === x._id);
export async function request(url: string, method = "GET", body?: any) {
  const file = body instanceof FormData;
  const res = await fetch("/api/v1/" + url, {
    method,
    headers: {
      "X-BV": "1",
      ...(!file ? { "Content-Type": "application/json" } : {}),
    },
    body: file ? body : JSON.stringify(body),
  });
  if (
    res.status === 401 &&
    location.pathname.startsWith("/admin/") &&
    !location.pathname.endsWith("/login")
  )
    location.assign("/admin/login");
  const result = await res.json();
  if (!res.ok) throw Error(result.message || "Không thể xử lý yêu cầu");
  return result;
}
export function track(event: string) {
  const win = window as any;
  if (win.bvDirect) win.gtag("event", event, { page_path: location.pathname });
  else win.dataLayer?.push({ event, page_path: location.pathname });
  if (event === "generate_lead" && import.meta.env.VITE_ADS_CONVERSION)
    win.gtag?.("event", "conversion", {
      send_to: import.meta.env.VITE_ADS_CONVERSION,
    });
}
