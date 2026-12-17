import { kinds, content } from "./db.js";
export async function initialContent(
  add: (
    kind: string,
    slug: string,
    title: string,
    excerpt?: string,
    data?: Record<string, unknown>,
  ) => Promise<string>,
) {
  await add(
    "settings",
    "site",
    "Giúp Việc Nhà Bảo Việt",
    "Dịch vụ chăm sóc người cao tuổi tại nhà của Công ty TNHH Dịch Vụ Bảo Việt.",
    {
      hotline: "0981 936 948",
      email: "dichvugiupviecbaoviet@gmail.com",
      address: "72/18 Huỳnh Văn Nghệ, Phường Tân Sơn, TP.HCM",
      zaloUrl: "https://zalo.me/0981936948",
      workingHours: "8:00 – 20:00, Thứ 2 – Chủ nhật",
      privacyPolicyVersion: "1",
    },
  );
  await add(
    "blocks",
    "gia-dinh",
    "Khi ông bà cần thêm một người bên cạnh",
    "Khi bạn đi làm hoặc sống xa nhà, người chăm sóc có thể cùng ông bà đi dạo, chuyện trò, hỗ trợ ăn uống và vệ sinh cá nhân.",
    {
      thumbnail: "/images/2.webp",
      content: [
        "Chọn người có kinh nghiệm phù hợp",
        "Trao đổi hồ sơ trước khi nhận việc",
        "Thống nhất chi phí ngay từ đầu",
        "Hỗ trợ gia đình trong quá trình chăm sóc",
      ].join("\n"),
    },
  );
  for (const [i, [title, excerpt]] of [
    [
      "Tiếp nhận nhu cầu",
      "Gia đình chia sẻ lịch sinh hoạt và những việc cần hỗ trợ.",
    ],
    [
      "Tư vấn và chọn người",
      "Cùng xem hồ sơ và trao đổi trực tiếp với người dự kiến nhận việc.",
    ],
    [
      "Thống nhất điều kiện",
      "Hai bên xác nhận lịch làm, ngày nghỉ, chi phí và điều kiện đổi người.",
    ],
    [
      "Bắt đầu chăm sóc",
      "Gia đình hướng dẫn nếp sinh hoạt và phản hồi khi cần điều chỉnh.",
    ],
  ].entries())
    await add("blocks", "buoc-" + (i + 1), title, excerpt, { displayOrder: i });
  await add(
    "banners",
    "home",
    "An tâm chăm sóc, trọn vẹn yêu thương.",
    "Dịch vụ chăm sóc người cao tuổi tại nhà, đồng hành cùng gia đình bạn bằng sự tận tâm và chuyên nghiệp.",
    { thumbnail: "/images/home1440.webp" },
  );
  for (const [i, [slug, title, excerpt, suitableFor, tasks]] of [
    [
      "an-o-lai",
      "Chăm sóc người già ăn ở lại",
      "Người chăm sóc ở cùng gia đình, hỗ trợ ông bà từ bữa sáng đến lúc nghỉ tối.",
      "Gia đình cần người đồng hành cùng ông bà cả ngày và buổi tối.",
      "Chuẩn bị bữa ăn, hỗ trợ vệ sinh cá nhân và đi lại, cùng ông bà trò chuyện.",
    ],
    [
      "ban-ngay",
      "Chăm sóc người già ban ngày",
      "Người chăm sóc đến nhà theo giờ đã hẹn và ra về khi gia đình tiếp nhận việc chăm sóc.",
      "Gia đình đi làm ban ngày và có thể chăm sóc ông bà buổi tối.",
      "Đồng hành khi đi dạo, chuẩn bị bữa trưa, hỗ trợ nghỉ ngơi và bàn giao cuối ngày.",
    ],
  ].entries()) {
    const serviceId = await add(
      "services",
      "cham-soc-nguoi-gia-" + slug,
      title,
      excerpt,
      {
        thumbnail: "/images/" + i + ".webp",
        suitableFor,
        tasks,
        displayOrder: i,
        content:
          "## Trước khi bắt đầu\nGia đình và người chăm sóc cùng thống nhất lịch làm việc, thời gian nghỉ và những việc cần hỗ trợ.\n\n## Khi cần đổi người\nHãy liên hệ Bảo Việt để trao đổi về điều kiện đổi người và các khoản phí theo thỏa thuận của gia đình.",
      },
    );
    await add("prices", slug, title, "", {
      serviceId,
      priceType: "CONTACT",
      displayOrder: i,
    });
  }
  for (const [i, [slug, title, excerpt]] of [
    [
      "tp-hcm",
      "TP.HCM",
      "Cho biết phường và giờ cần người đến nhà để trao đổi về ca ban ngày.",
    ],
    [
      "binh-duong",
      "Bình Dương",
      "Gia đình làm việc theo ca có thể gửi lịch luân phiên để được tư vấn giờ bàn giao.",
    ],
    [
      "dong-nai",
      "Đồng Nai",
      "Nếu nhà ở xa trung tâm, hãy trao đổi trước về thời gian đi lại của người chăm sóc.",
    ],
    [
      "tay-ninh",
      "Tây Ninh",
      "Nếu cần người ở lại, hãy mô tả chỗ nghỉ và sinh hoạt chung của gia đình.",
    ],
    [
      "long-an",
      "Long An",
      "Bạn có thể gửi mốc đường gần nhà để tư vấn viên kiểm tra khả năng di chuyển mỗi ngày.",
    ],
    [
      "tien-giang",
      "Tiền Giang",
      "Khi con cháu ở xa, gia đình có thể thống nhất đầu mối nhận thông tin mỗi ngày.",
    ],
  ].entries())
    await add("locations", slug, title, excerpt, {
      robots: "noindex,follow",
      thumbnail: "/images/" + (i % 4) + ".webp",
      displayOrder: i,
    });
  for (const [i, title] of [
    "Kinh nghiệm thuê người chăm sóc",
    "Lựa chọn người chăm sóc",
    "Chăm sóc người cao tuổi tại nhà",
    "Sinh hoạt và dinh dưỡng",
    "Những lưu ý khi chăm sóc",
    "Chăm sóc theo tình trạng sức khỏe",
  ].entries())
    await add(
      "categories",
      ["kinh-nghiem", "lua-chon", "tai-nha", "sinh-hoat", "luu-y", "suc-khoe"][
        i
      ],
      title,
    );
  for (const [i, [q, a]] of [
    [
      "Nên chọn chăm sóc ban ngày hay ở lại?",
      "Nếu cả nhà có thể thay phiên chăm sóc vào buổi tối, ca ban ngày có thể phù hợp. Nếu ông bà cần hỗ trợ cả tối, hãy trao đổi về phương án ở lại và thời gian nghỉ của người chăm sóc.",
    ],
    [
      "Gia đình cần chuẩn bị thông tin gì?",
      "Hãy ghi lại những việc ông bà muốn được hỗ trợ, khung giờ và khu vực cần người đến. Bạn chưa cần cung cấp hồ sơ sức khỏe khi đăng ký.",
    ],
    [
      "Chi phí chăm sóc được tính như thế nào?",
      "Bảo Việt sẽ trao đổi về lịch làm việc, địa điểm và mức độ hỗ trợ sinh hoạt trước khi báo chi phí.",
    ],
    [
      "Tôi có thể đề nghị đổi người chăm sóc không?",
      "Bạn có thể gọi cho tư vấn viên để kiểm tra điều kiện đổi người trong thỏa thuận và trao đổi về nhu cầu mới.",
    ],
  ].entries())
    await add("faqs", "cau-" + i, q, a, { displayOrder: i });
  for (const [slug, title, excerpt] of [
    [
      "dich-vu",
      "Dịch vụ chăm sóc người cao tuổi",
      "Chọn hình thức chăm sóc phù hợp với nhịp sinh hoạt của gia đình.",
    ],
    [
      "bang-gia",
      "Bảng giá tham khảo",
      "Chi phí tùy thuộc vào thời gian, địa điểm và những công việc gia đình cần hỗ trợ.",
    ],
    [
      "khu-vuc",
      "Khu vực phục vụ",
      "Chọn khu vực để trao đổi về khả năng sắp xếp người chăm sóc tại địa chỉ của bạn.",
    ],
    [
      "kien-thuc",
      "Kiến thức chăm sóc",
      "Kinh nghiệm chọn người chăm sóc và đồng hành cùng ông bà tại nhà.",
    ],
    [
      "gioi-thieu",
      "Giúp Việc Nhà Bảo Việt",
      "Từ năm 2015, Công ty TNHH Dịch Vụ Bảo Việt kết nối các gia đình với người giúp việc và người chăm sóc tại nhà.",
    ],
    [
      "lien-he",
      "Liên hệ Bảo Việt",
      "Trao đổi với tư vấn viên về lịch sinh hoạt của người thân và thời gian gia đình cần hỗ trợ.",
    ],
    [
      "chinh-sach-bao-mat",
      "Chính sách bảo mật",
      "Khi bạn đồng ý gửi biểu mẫu, Bảo Việt lưu tên, số điện thoại, dịch vụ, khu vực, nguồn truy cập và thời điểm đồng ý để liên hệ tư vấn. Nhân sự phụ trách có thể truy cập thông tin để xử lý yêu cầu. Bạn có thể liên hệ qua email bên dưới để yêu cầu xem, sửa hoặc xóa thông tin.",
    ],
  ])
    await add("pages", slug, title, excerpt);
}
export async function publishedCatalog() {
  const rows = [] as Array<
    ReturnType<typeof content.parse> & { kind: string; _id: string }
  >;
  await initialContent(async (kind, slug, title, excerpt = "", data = {}) => {
    const _id = (rows.length + 1).toString(16).padStart(24, "0");
    rows.push({
      kind,
      _id,
      ...content.parse({ slug, title, excerpt, status: "published", ...data }),
    });
    return _id;
  });
  return Object.fromEntries(
    kinds.map((k) => [
      k,
      k === "settings"
        ? rows.find((r) => r.kind === k)
        : rows.filter((r) => r.kind === k),
    ]),
  );
}
