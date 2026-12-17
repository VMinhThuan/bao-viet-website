import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import Rich from "./Rich";
import { Public } from "./Public";
import { Site, current, paths, href, questions } from "./model";
export function links(d: Site) {
  return [
    "/",
    ...paths(d)
      .filter(
        (a) =>
          !a.robots?.includes("noindex") &&
          (!a.canonicalUrl || a.canonicalUrl === href(a)),
      )
      .map(href),
  ];
}
export function render(d: Site, path: string, base: string) {
  const x = current(d, path),
    s = d.settings;
  const title =
    x?.metaTitle ||
    (path === "/"
      ? "Chăm sóc người cao tuổi tại nhà"
      : x?.title || "Không tìm thấy trang") +
      " | " +
      s.title;
  const description = x?.metaDescription || x?.excerpt || s.excerpt;
  const url = new URL(x?.canonicalUrl || path, base).href;
  const img = new URL(
    x?.ogImage || x?.thumbnail || d.banners[0]?.thumbnail || "/icon.svg",
    base,
  ).href;
  const org = {
    "@type": "Organization",
    name: s.title,
    telephone: s.hotline,
    address: s.address,
    url: base,
    logo: base + "/icon.svg",
  };
  const schema: any[] = [org];
  if (path !== "/" && x)
    schema.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: base },
        { "@type": "ListItem", position: 2, name: x.title, item: url },
      ],
    });
  if (x?.kind === "services" || x?.kind === "locations")
    schema.push({
      "@type": "Service",
      name: title,
      description,
      provider: org,
      url,
      ...(x.kind === "locations" ? { areaServed: x.title } : {}),
    });
  if (x?.kind === "posts")
    schema.push({
      "@type": "Article",
      headline: x.title,
      image: img,
      datePublished: x.publishedAt,
      dateModified: x.updatedAt,
      author: x.author ? { "@type": "Person", name: x.author } : org,
    });
  if (
    x &&
    (path === "/" ||
      path === "/bang-gia" ||
      ["locations", "services"].includes(x.kind)) &&
    questions(d, x).length
  )
    schema.push({
      "@type": "FAQPage",
      mainEntity: questions(d, x).map((f) => ({
        "@type": "Question",
        name: f.title,
        acceptedAnswer: { "@type": "Answer", text: f.excerpt },
      })),
    });
  const head = renderToString(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={x ? x.robots || "index,follow" : "noindex"}
      />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={x?.ogTitle || title} />
      <meta
        property="og:description"
        content={x?.ogDescription || description}
      />
      <meta property="og:image" content={img} />
      <meta property="og:url" content={url} />
      <meta
        property="og:type"
        content={x?.kind === "posts" ? "article" : "website"}
      />
      <meta name="twitter:card" content="summary_large_image" />
      {import.meta.env.VITE_GOOGLE_SITE_VERIFICATION && (
        <meta
          name="google-site-verification"
          content={import.meta.env.VITE_GOOGLE_SITE_VERIFICATION}
        />
      )}
    </>,
  );
  return {
    head,
    html: renderToString(
      <StaticRouter location={path}>
        <Public d={d} Rich={Rich} />
      </StaticRouter>,
    ),
    schema: { "@context": "https://schema.org", "@graph": schema },
    status: x ? 200 : 404,
  };
}
