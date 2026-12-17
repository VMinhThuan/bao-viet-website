import "./style.css";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { Public } from "./Public";
import { track, current } from "./model";
const root = document.getElementById("app")!;
if (location.pathname.startsWith("/admin")) {
  import("./Admin").then(({ default: Admin }) =>
    createRoot(root).render(<Admin />),
  );
} else {
  const data = JSON.parse(document.getElementById("data")!.textContent!);
  async function start() {
    const Rich = current(data, location.pathname)?.content
      ? (await import("./Rich")).default
      : undefined;
    hydrateRoot(
      root,
      <BrowserRouter>
        <Public d={data} Rich={Rich} />
      </BrowserRouter>,
    );
  }
  void start();
  const { VITE_GA4_ID: ga, VITE_GTM_ID: gtm } = import.meta.env;
  if (gtm || ga) {
    const win = window as any;
    win.dataLayer = [];
    win.bvDirect = ga && !gtm;
    win.gtag = function () {
      win.dataLayer.push(arguments);
    };
    const tag = document.createElement("script");
    tag.src =
      "https://www.googletagmanager.com/" +
      (gtm ? "gtm.js?id=" + gtm : "gtag/js?id=" + ga);
    if (gtm) win.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    else {
      win.gtag("js", new Date());
      win.gtag("config", ga, {
        page_location: location.origin + location.pathname,
        send_page_view: true,
      });
    }
    document.head.appendChild(tag);
    document.addEventListener("click", (e) => {
      const url =
        (e.target as Element).closest("a")?.getAttribute("href") || "";
      if (url.startsWith("tel:")) track("click_call");
      if (url.includes("zalo.me")) track("click_zalo");
      if (url === "#tu-van") track("click_consultation");
    });
  }
}
