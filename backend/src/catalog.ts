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
      "Gia đình chia sẻ lịch sinh hoạt, tình trạng đi lại và những việc cần hỗ trợ.",
    ],
    [
      "Tư vấn và chọn người",
      "Cùng xem hồ sơ, kinh nghiệm thực tế và trao đổi trực tiếp với người dự kiến nhận việc.",
    ],
    [
      "Thống nhất điều kiện",
      "Hai bên xác nhận lịch làm, ngày nghỉ, chi phí minh bạch và điều kiện đổi người.",
    ],
    [
      "Bắt đầu chăm sóc",
      "Gia đình hướng dẫn nếp sinh hoạt và phản hồi để Bảo Việt đồng hành điều chỉnh.",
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

  const services: Array<{
    slug: string;
    title: string;
    excerpt: string;
    suitableFor: string;
    tasks: string;
    thumb: string;
    priceExcerpt: string;
    priceType: "FROM" | "RANGE" | "CONTACT";
    min?: number;
    max?: number;
    unit: string;
    content: string;
  }> = [
    {
      slug: "an-o-lai",
      title: "Chăm sóc người già ăn ở lại",
      excerpt:
        "Người chăm sóc ở cùng gia đình, hỗ trợ ông bà từ bữa sáng đến lúc nghỉ tối.",
      suitableFor:
        "Gia đình cần người đồng hành cùng ông bà cả ngày và buổi tối.",
      tasks:
        "Chuẩn bị bữa ăn, hỗ trợ vệ sinh cá nhân và đi lại, nhắc lịch uống thuốc, cùng ông bà trò chuyện và nghỉ ngơi đúng giờ.",
      thumb: "/images/0.webp",
      priceExcerpt:
        "Bao ăn ở tại gia đình, đồng hành trọn ngày theo nhịp sinh hoạt",
      priceType: "FROM",
      min: 9000000,
      unit: "tháng",
      content: `## Công việc hằng ngày
- Chuẩn bị 3 bữa ăn chính và bữa phụ theo khẩu vị, chế độ ăn mềm hoặc kiêng cữ của ông bà.
- Hỗ trợ vệ sinh cá nhân, tắm rửa, thay trang phục, giữ phòng ngủ thoáng sạch.
- Đồng hành khi đi dạo quanh nhà, trò chuyện, đọc sách hoặc tập vận động nhẹ.
- Nhắc uống nước, uống thuốc đúng giờ theo đơn gia đình giao và theo dõi giấc ngủ buổi tối.

## Lịch sinh hoạt tham khảo
- **06:00 – 08:30**: Hỗ trợ thức dậy, vệ sinh cá nhân, ăn sáng và uống nước ấm.
- **09:00 – 11:30**: Vận động nhẹ, phơi nắng, chuẩn bị bữa trưa phù hợp tiêu hóa.
- **13:30 – 16:30**: Nghỉ trưa, trò chuyện, dùng bữa xế và vệ sinh buổi chiều.
- **17:30 – 21:00**: Ăn tối, lau người, chuẩn bị chỗ ngủ và hỗ trợ khi ông bà thức giấc ban đêm.

## Tiêu chuẩn nhân sự & đổi người
Người chăm sóc có hồ sơ nhân thân rõ ràng, kinh nghiệm thực tế chăm người cao tuổi và được gia đình phỏng vấn trực tiếp trước khi nhận việc. Khi cần điều chỉnh hoặc đổi người, gia đình liên hệ Bảo Việt để được hỗ trợ theo đúng thỏa thuận.`,
    },
    {
      slug: "ban-ngay",
      title: "Chăm sóc người già ban ngày",
      excerpt:
        "Người chăm sóc đến nhà theo giờ đã hẹn và ra về khi gia đình tiếp nhận việc chăm sóc.",
      suitableFor:
        "Gia đình đi làm ban ngày và có thể chăm sóc ông bà vào buổi tối.",
      tasks:
        "Đồng hành khi đi dạo, chuẩn bị bữa trưa, hỗ trợ nghỉ ngơi, giữ không gian sạch sẽ và bàn giao cuối ngày.",
      thumb: "/images/1.webp",
      priceExcerpt: "Ca 8–10 giờ mỗi ngày, phù hợp gia đình đi làm giờ hành chính",
      priceType: "FROM",
      min: 7500000,
      unit: "tháng",
      content: `## Công việc trong ca ban ngày
- Đến nhà đúng giờ hẹn buổi sáng, tiếp nhận tình hình sức khỏe và dặn dò từ người thân.
- Chuẩn bị bữa trưa, bữa phụ, nhắc uống nước và hỗ trợ ông bà ăn uống gọn gàng.
- Hỗ trợ đi lại trong nhà, đi dạo sân vườn, vệ sinh cá nhân và thay đồ khi cần.
- Ghi chú ngắn gọn tình hình ăn ngủ trong ngày để bàn giao lại cho gia đình lúc cuối ca.

## Thời gian làm việc linh hoạt
- **Ca hành chính 8 giờ**: 07:30 – 16:30 hoặc 08:00 – 17:00 (Thứ 2 – Thứ 7).
- **Ca mở rộng 10 giờ**: Phù hợp gia đình đi làm xa hoặc có lịch về muộn.

## Cam kết từ Bảo Việt
Hai bên thống nhất rõ thời gian làm việc, ngày nghỉ tuần và mức phụ cấp đi lại nếu nhà ở xa trung tâm ngay trước khi bắt đầu.`,
    },
    {
      slug: "cham-soc-nguoi-benh-tai-benh-vien",
      title: "Chăm sóc người bệnh tại bệnh viện",
      excerpt:
        "Người chăm sóc trực tiếp tại bệnh viện theo ca ngày hoặc đêm, hỗ trợ ăn uống và vệ sinh cho người bệnh.",
      suitableFor:
        "Gia đình có người thân nằm viện dài ngày nhưng con cháu bận công việc, không thể túc trực 24/24.",
      tasks:
        "Hỗ trợ ăn uống, lau người, thay tã/quần áo, xoay trở chống loét, lấy nước nóng và báo ngay cho điều dưỡng khi có dấu hiệu bất thường.",
      thumb: "/images/2.webp",
      priceExcerpt: "Nhận ca 12 giờ (ngày hoặc đêm) hoặc trọn gói 24 giờ tại viện",
      priceType: "RANGE",
      min: 400000,
      max: 550000,
      unit: "ca 12 giờ",
      content: `## Nội dung hỗ trợ tại bệnh viện
- Giữ vệ sinh cá nhân tại giường bệnh: lau người bằng nước ấm, thay trang phục, thay bỉm và giữ ga giường khô thoáng.
- Hỗ trợ ăn cháo, súp, sữa hoặc tiếp nước theo hướng dẫn của bác sĩ và gia đình.
- Xoay trở nhẹ nhàng theo lịch để người bệnh đỡ mỏi và hạn chế tì đè.
- Phối hợp kịp thời với nhân viên y tế khi truyền dịch, thay băng hoặc phát sinh nhu cầu đột xuất.

## Hình thức nhận ca
- **Ca ngày (07:00 – 19:00)** hoặc **Ca đêm (19:00 – 07:00)**: Phù hợp gia đình luân phiên vào thăm buổi còn lại.
- **Trực 24/24 ngắn ngày**: Sắp xếp nhân sự có kinh nghiệm chăm bệnh nhân sau phẫu thuật hoặc tai biến nhẹ.

## Lưu ý khi đặt lịch
Gia đình cung cấp tên bệnh viện, khoa điều trị và tình trạng đi lại của người bệnh để Bảo Việt chọn người có kinh nghiệm phù hợp nhất.`,
    },
    {
      slug: "giup-viec-cham-soc-theo-gio",
      title: "Chăm sóc & hỗ trợ theo giờ",
      excerpt:
        "Hỗ trợ chăm sóc ông bà và dọn dẹp không gian sinh hoạt linh hoạt theo buổi, tối thiểu 3 giờ mỗi lần.",
      suitableFor:
        "Gia đình cần người phụ giúp tắm rửa, nấu ăn, trò chuyện cùng ông bà vài buổi mỗi tuần.",
      tasks:
        "Nấu bữa ăn dinh dưỡng, dọn dẹp phòng ngủ ông bà, giặt giũ đồ cá nhân, hỗ trợ tắm gội và đi dạo.",
      thumb: "/images/3.webp",
      priceExcerpt: "Linh hoạt theo buổi (tối thiểu 3 giờ/lần), không ràng buộc ở lại",
      priceType: "FROM",
      min: 90000,
      unit: "giờ",
      content: `## Khi nào nên chọn gói theo giờ?
- Ông bà vẫn tự sinh hoạt cơ bản được nhưng cần người phụ nấu ăn, dọn phòng và bầu bạn 2–4 buổi/tuần.
- Gia đình cần người hỗ trợ tạm thời trong thời gian con cháu đi công tác hoặc có việc bận đột xuất.

## Công việc thực hiện trong buổi
- Đi chợ hoặc sơ chế, nấu sẵn bữa ăn mềm dễ tiêu cho cả ngày.
- Lau dọn khu vực phòng ngủ, nhà vệ sinh của ông bà để đảm bảo khô ráo, chống trơn trượt.
- Hỗ trợ gội đầu, cắt móng tay, sắp xếp quần áo và trò chuyện cùng ông bà.

## Đặt lịch nhanh chóng
Gia đình chỉ cần chọn khung giờ cố định trong tuần để Bảo Việt sắp xếp nhân sự quen việc đến đều đặn.`,
    },
  ];

  for (const [i, s] of services.entries()) {
    const serviceId = await add(
      "services",
      s.slug.startsWith("cham-soc-") || s.slug.startsWith("giup-viec-")
        ? s.slug
        : "cham-soc-nguoi-gia-" + s.slug,
      s.title,
      s.excerpt,
      {
        thumbnail: s.thumb,
        suitableFor: s.suitableFor,
        tasks: s.tasks,
        displayOrder: i,
        content: s.content,
      },
    );
    await add("prices", s.slug, s.title, s.priceExcerpt, {
      serviceId,
      priceType: s.priceType,
      ...(s.min ? { minimumPrice: s.min } : {}),
      ...(s.max ? { maximumPrice: s.max } : {}),
      unit: s.unit,
      displayOrder: i,
    });
  }

  for (const [i, [slug, title, excerpt, serviceAreas, locContent]] of [
    [
      "tp-hcm",
      "TP.HCM",
      "Cho biết phường và giờ cần người đến nhà để trao đổi về ca ban ngày hoặc ăn ở lại.",
      "Phục vụ toàn bộ các quận nội thành (Quận 1, 3, 5, 7, 10, Bình Thạnh, Gò Vấp, Tân Bình, Phú Nhuận), TP. Thủ Đức và các huyện Bình Chánh, Hóc Môn, Nhà Bè.",
      `## Hỗ trợ nhanh tại TP.HCM
- Ca ban ngày và theo giờ: Tư vấn viên kiểm tra tuyến di chuyển từ nơi ở của nhân sự đến địa chỉ gia đình trong ngày.
- Ca ăn ở lại & trực bệnh viện: Sẵn sàng sắp xếp tại các bệnh viện lớn như Chợ Rẫy, Đại học Y Dược, 115, Thống Nhất, Gia Định và tại nhà riêng.`,
    ],
    [
      "binh-duong",
      "Bình Dương",
      "Gia đình làm việc theo ca có thể gửi lịch luân phiên để được tư vấn giờ bàn giao phù hợp.",
      "TP. Thủ Dầu Một, TP. Dĩ An, TP. Thuận An, TP. Tân Uyên, Bến Cát và khu vực giáp ranh TP.HCM.",
      `## Dịch vụ tại Bình Dương
- Phù hợp cho các gia đình làm việc tại khu công nghiệp cần người trông nom ông bà theo ca ngày hoặc ăn ở lại lâu dài.
- Hỗ trợ trao đổi hồ sơ và phỏng vấn qua video trước khi nhân sự di chuyển đến nhận việc.`,
    ],
    [
      "dong-nai",
      "Đồng Nai",
      "Nếu nhà ở xa trung tâm, hãy trao đổi trước về thời gian đi lại của người chăm sóc.",
      "TP. Biên Hòa, Long Thành, Nhơn Trạch, Trảng Bom và các khu dân cư lân cận.",
      `## Dịch vụ tại Đồng Nai
- Ưu tiên phương án ăn ở lại hoặc ca ban ngày đối với khu vực Biên Hòa, Long Thành để đảm bảo giờ giấc ổn định.
- Tư vấn viên thông báo rõ chi phí đi lại (nếu có) trước khi hai bên xác nhận.`,
    ],
    [
      "tay-ninh",
      "Tây Ninh",
      "Nếu cần người ở lại, hãy mô tả chỗ nghỉ và sinh hoạt chung của gia đình.",
      "TP. Tây Ninh, Trảng Bàng, Gò Dầu, Hòa Thành và các huyện lân cận.",
      `## Dịch vụ tại Tây Ninh
- Hỗ trợ sắp xếp người chăm sóc ăn ở lại dài hạn cho các gia đình có con cháu làm việc tại TP.HCM.
- Gia đình có thể gọi điện trao đổi trực tiếp hằng tuần với đầu mối phụ trách của Bảo Việt.`,
    ],
    [
      "long-an",
      "Long An",
      "Bạn có thể gửi mốc đường gần nhà để tư vấn viên kiểm tra khả năng di chuyển mỗi ngày.",
      "TP. Tân An, Đức Hòa, Bến Lức, Cần Giuộc, Cần Đước.",
      `## Dịch vụ tại Long An
- Khu vực giáp ranh Bình Chánh, Quận 7 có thể bố trí ca ban ngày hoặc theo giờ linh hoạt.
- Khu vực xa trung tâm được tư vấn phương án ăn ở lại với mức chi phí phù hợp.`,
    ],
    [
      "tien-giang",
      "Tiền Giang",
      "Khi con cháu ở xa, gia đình có thể thống nhất đầu mối nhận thông tin mỗi ngày.",
      "TP. Mỹ Tho, Cai Lậy, Gò Công, Châu Thành và các khu vực lân cận.",
      `## Dịch vụ tại Tiền Giang
- Chú trọng sự ổn định lâu dài cho ông bà sống tại quê khi con cái công tác xa.
- Người chăm sóc phối hợp báo cáo tình hình ăn ngủ của ông bà qua Zalo/điện thoại cho người thân.`,
    ],
  ].entries())
    await add("locations", slug, title, excerpt, {
      robots: "noindex,follow",
      thumbnail: "/images/" + (i % 4) + ".webp",
      serviceAreas,
      content: locContent,
      displayOrder: i,
    });

  const catIds: Record<string, string> = {};
  for (const [i, title] of [
    "Kinh nghiệm thuê người chăm sóc",
    "Lựa chọn người chăm sóc",
    "Chăm sóc người cao tuổi tại nhà",
    "Sinh hoạt và dinh dưỡng",
    "Những lưu ý khi chăm sóc",
    "Chăm sóc theo tình trạng sức khỏe",
  ].entries()) {
    const slug = [
      "kinh-nghiem",
      "lua-chon",
      "tai-nha",
      "sinh-hoat",
      "luu-y",
      "suc-khoe",
    ][i];
    catIds[slug] = await add("categories", slug, title);
  }

  for (const [i, post] of [
    {
      slug: "chuan-bi-lich-sinh-hoat-khi-don-nguoi-cham-soc",
      title: "Cách chuẩn bị lịch sinh hoạt khi đón người chăm sóc tại nhà",
      excerpt:
        "Ghi lại thói quen ăn ngủ, khẩu vị và những điều ông bà thích hoặc kiêng để người mới bắt nhịp ngay từ ngày đầu.",
      cat: "luu-y",
      thumb: "/images/0.webp",
      content: `## 1. Viết ra khung giờ sinh hoạt quen thuộc
Người cao tuổi thường có nhịp thức dậy, ăn sáng, ngủ trưa và đi dạo rất cố định. Gia đình nên ghi rõ các mốc giờ này ra giấy để người chăm sóc dễ theo dõi trong 3 ngày đầu.

## 2. Lưu ý khẩu vị và chế độ kiêng cữ
- Ông bà thích ăn món mềm, nhạt hay cần hạn chế đường/mỡ?
- Có loại thực phẩm nào gây dị ứng hoặc khó tiêu vào buổi tối không?
- Thói quen uống nước ấm, sữa hoặc trà thảo mộc vào giờ nào?

## 3. Thống nhất đầu mối trao đổi trong gia đình
Nên có một thành viên chính làm đầu mối dặn dò và tiếp nhận phản hồi mỗi ngày, tránh việc nhiều người chỉ dẫn khác nhau khiến người chăm sóc lúng túng.`,
    },
    {
      slug: "phan-biet-cham-soc-ban-ngay-va-an-o-lai",
      title: "Nên chọn chăm sóc ban ngày hay ăn ở lại cho ông bà?",
      excerpt:
        "So sánh chi tiết hai hình thức chăm sóc phổ biến để gia đình chọn đúng phương án phù hợp với nếp sống và ngân sách.",
      cat: "lua-chon",
      thumb: "/images/1.webp",
      content: `## Khi nào nên chọn ca ban ngày?
- Con cháu đi làm giờ hành chính nhưng có mặt ở nhà vào buổi tối và cuối tuần.
- Không gian nhà ở hạn chế, chưa thuận tiện bố trí phòng ngủ riêng cho người ở lại.
- Ông bà ngủ yên vào ban đêm, ít cần hỗ trợ đi vệ sinh lúc khuya.

## Khi nào nên chọn ăn ở lại 24/7?
- Ông bà sống một mình hoặc con cháu thường xuyên đi công tác, trực ca đêm.
- Ông bà cần hỗ trợ đi lại, uống nước hoặc vệ sinh vào buổi tối.
- Gia đình muốn có một người quen thuộc đồng hành ổn định cả ngày lẫn đêm.

## Gợi ý từ Bảo Việt
Nếu còn phân vân, gia đình có thể bắt đầu với hình thức phù hợp nhất hiện tại và trao đổi trước với tư vấn viên về điều kiện chuyển đổi khi nhu cầu thay đổi.`,
    },
    {
      slug: "thuc-don-de-tieu-cho-nguoi-cao-tuoi",
      title: "Gợi ý thực đơn mềm, dễ tiêu và đủ chất cho người cao tuổi",
      excerpt:
        "Nguyên tắc chế biến bữa ăn hằng ngày giúp ông bà ăn ngon miệng, hấp thu tốt và hạn chế đầy bụng buổi tối.",
      cat: "sinh-hoat",
      thumb: "/images/2.webp",
      content: `## Nguyên tắc chuẩn bị bữa ăn cho ông bà
- **Chia nhỏ bữa**: Ngoài 3 bữa chính, có thể thêm 1–2 bữa phụ nhẹ như sữa hạt, chè đậu xanh ít đường hoặc trái cây mềm.
- **Chế biến mềm, ấm**: Các món hấp, luộc, hầm nhừ hoặc cháo thịt băm giúp dễ nhai nuốt và nhẹ bụng.
- **Bữa tối nhẹ nhàng**: Ăn tối trước 18:30 với lượng vừa phải để ông bà ngủ sâu giấc hơn.

## Gợi ý kết hợp trong tuần
- Sáng: Cháo yến mạch thịt băm, bún mọc mềm hoặc bánh mì chấm sữa.
- Trưa: Cơm mềm, canh rau mồng tơi/bí đỏ, cá hấp gừng hoặc thịt kho nhạt.
- Chiều tối: Súp rau củ, đậu hũ non hấp hoặc canh chua cá lóc nấu nhạt.`,
    },
    {
      slug: "phong-tranh-te-nga-trong-nha-cho-ong-ba",
      title: "7 điểm cần kiểm tra để phòng tránh té ngã cho ông bà tại nhà",
      excerpt:
        "Những điều chỉnh nhỏ về ánh sáng, thảm chùi chân và tay vịn nhà tắm giúp không gian sống an toàn hơn mỗi ngày.",
      cat: "tai-nha",
      thumb: "/images/3.webp",
      content: `## 1. Nhà vệ sinh và khu vực tắm rửa
- Lắp thêm thanh tay vịn chắc chắn cạnh bồn cầu và khu vực tắm.
- Sử dụng thảm cao su chống trượt và giữ sàn luôn khô ráo sau khi sử dụng.

## 2. Lối đi và ánh sáng ban đêm
- Dọn gọn dây điện, ghế đẩu hoặc thảm vải dễ xê dịch dọc hành lang.
- Bật đèn ngủ ánh sáng dịu ở lối đi từ giường đến nhà vệ sinh để ông bà nhìn rõ khi thức giấc.

## 3. Dép đi trong nhà
Chọn dép đế cao su có độ bám tốt, ôm chân vừa vặn và thay mới ngay khi đế bị mòn trơn.`,
    },
    {
      slug: "kinh-nghiem-phong-van-nguoi-cham-soc",
      title: "Kinh nghiệm trao đổi và chọn người chăm sóc phù hợp ngay từ buổi đầu",
      excerpt:
        "Những câu hỏi thực tế giúp gia đình đánh giá thái độ, kinh nghiệm và sự hòa hợp trước khi thống nhất nhận việc.",
      cat: "kinh-nghiem",
      thumb: "/images/0.webp",
      content: `## Quan sát sự kiên nhẫn và cách giao tiếp
Chăm sóc người cao tuổi đòi hỏi sự nhẹ nhàng và biết lắng nghe. Khi trao đổi, gia đình nên hỏi về những trường hợp người chăm sóc từng phụ trách trước đây và cách họ xử lý khi ông bà khó tính hoặc ăn uống chậm.

## Hỏi rõ về lịch nghỉ và thói quen cá nhân
- Thời gian nghỉ trong tuần hoặc cuối tháng mong muốn như thế nào?
- Có quen nấu các món ăn gia đình miền Nam/miền Bắc không?
- Sức khỏe có đảm bảo để đỡ ông bà khi di chuyển nhẹ không?

## Cho thời gian làm quen 3–5 ngày đầu
Sự hòa hợp giữa ông bà và người chăm sóc cần vài ngày đầu để làm quen nếp sống. Gia đình nên động viên và hướng dẫn nhẹ nhàng để cả hai bên thoải mái.`,
    },
    {
      slug: "cham-soc-nguoi-cao-tuoi-sau-xuat-vien",
      title: "Những lưu ý quan trọng khi chăm sóc người cao tuổi sau xuất viện",
      excerpt:
        "Giai đoạn hồi phục tại nhà cần theo sát lịch uống thuốc, vệ sinh vết mổ/da và chế độ vận động nhẹ nhàng.",
      cat: "suc-khoe",
      thumb: "/images/1.webp",
      content: `## Tuân thủ hướng dẫn của bác sĩ điều trị
Gia đình cần sắp xếp hộp chia thuốc theo buổi sáng – trưa – tối và ghi chú rõ liều lượng để người chăm sóc nhắc đúng giờ, tuyệt đối không tự ý thay đổi đơn thuốc.

## Giữ vệ sinh và vận động vừa sức
- Hỗ trợ lau người bằng nước ấm, thay quần áo sạch mỗi ngày.
- Tập ngồi dậy, hít thở sâu hoặc đi lại nhẹ trong phòng theo chỉ dẫn phục hồi chức năng.

## Theo dõi các dấu hiệu cần báo ngay cho gia đình
Nếu thấy người thân mệt lả, sốt, ăn kém bất thường hoặc khó ngủ liên tục, người chăm sóc cần thông báo ngay cho người nhà để liên hệ cơ sở y tế kịp thời.`,
    },
  ].entries()) {
    await add("posts", post.slug, post.title, post.excerpt, {
      categoryId: catIds[post.cat],
      author: "Ban biên tập Bảo Việt",
      thumbnail: post.thumb,
      content: post.content,
      displayOrder: i,
    });
  }

  for (const [i, [q, a]] of [
    [
      "Nên chọn chăm sóc ban ngày hay ở lại?",
      "Nếu cả nhà có thể thay phiên chăm sóc vào buổi tối, ca ban ngày có thể phù hợp. Nếu ông bà cần hỗ trợ cả tối, hãy trao đổi về phương án ở lại và thời gian nghỉ của người chăm sóc.",
    ],
    [
      "Gia đình cần chuẩn bị thông tin gì?",
      "Hãy ghi lại những việc ông bà muốn được hỗ trợ, khung giờ và khu vực cần người đến. Bạn chưa cần cung cấp hồ sơ sức khỏe chi tiết khi đăng ký tư vấn.",
    ],
    [
      "Chi phí chăm sóc được tính như thế nào?",
      "Bảo Việt báo giá minh bạch theo hình thức dịch vụ (theo giờ, ca ban ngày, trực bệnh viện hoặc ăn ở lại), dựa trên lịch làm việc và mức độ hỗ trợ sinh hoạt.",
    ],
    [
      "Tôi có thể đề nghị đổi người chăm sóc không?",
      "Có. Gia đình có thể gọi cho tư vấn viên bất cứ lúc nào để kiểm tra điều kiện đổi người trong thỏa thuận và sắp xếp nhân sự phù hợp hơn.",
    ],
    [
      "Hồ sơ nhân sự có được kiểm tra trước khi nhận việc không?",
      "Tất cả nhân sự đều có giấy tờ tùy thân, thông tin liên hệ người thân và được gia đình trao đổi trực tiếp trước khi thống nhất nhận việc.",
    ],
    [
      "Ngày lễ, Tết hoặc cuối tuần tính lịch làm việc ra sao?",
      "Lịch nghỉ tuần và thỏa thuận làm việc dịp lễ, Tết được trao đổi rõ ràng ngay từ đầu giữa gia đình và người chăm sóc để tránh phát sinh bất ngờ.",
    ],
  ].entries())
    await add("faqs", "cau-" + i, q, a, { displayOrder: i });

  for (const [slug, title, excerpt, extraData] of [
    [
      "dich-vu",
      "Dịch vụ chăm sóc người cao tuổi",
      "Chọn hình thức chăm sóc phù hợp với nhịp sinh hoạt của gia đình — từ theo giờ, ca ban ngày, trực bệnh viện đến ăn ở lại 24/7.",
      {},
    ],
    [
      "bang-gia",
      "Bảng giá tham khảo",
      "Chi phí minh bạch theo từng hình thức chăm sóc, tùy thuộc vào thời gian, địa điểm và những công việc gia đình cần hỗ trợ.",
      {
        content: `## Nguyên tắc báo giá tại Bảo Việt
- Thống nhất mức phí rõ ràng trước khi người chăm sóc đến nhận việc.
- Không thu thêm phụ phí ẩn ngoài các thỏa thuận về ngày lễ, đi lại xa (nếu có) đã báo trước với gia đình.
- Hỗ trợ tư vấn miễn phí để gia đình chọn đúng gói tiết kiệm và phù hợp nhất.`,
      },
    ],
    [
      "khu-vuc",
      "Khu vực phục vụ",
      "Bảo Việt hỗ trợ sắp xếp người chăm sóc tại TP.HCM và các tỉnh lân cận như Bình Dương, Đồng Nai, Tây Ninh, Long An, Tiền Giang.",
      {},
    ],
    [
      "kien-thuc",
      "Kiến thức chăm sóc",
      "Tổng hợp kinh nghiệm chọn người chăm sóc, dinh dưỡng, phòng tránh té ngã và đồng hành cùng ông bà tại nhà.",
      {},
    ],
    [
      "gioi-thieu",
      "Giúp Việc Nhà Bảo Việt",
      "Từ năm 2015, Công ty TNHH Dịch Vụ Bảo Việt kết nối các gia đình với người giúp việc và người chăm sóc tại nhà tận tâm, rõ ràng về hồ sơ và chi phí.",
      {
        thumbnail: "/images/3.webp",
        content: `## Hành trình đồng hành cùng gia đình Việt
Được thành lập từ năm 2015 tại TP.HCM, **Giúp Việc Nhà Bảo Việt** hiểu rằng việc tìm một người đáng tin cậy để chăm sóc cha mẹ, ông bà là quyết định rất quan trọng của mỗi gia đình.

## Quy trình tuyển chọn & kết nối 3 bước
1. **Xác minh nhân thân**: Kiểm tra giấy tờ tùy thân, thông tin liên hệ gia đình và lịch sử công việc trước đây.
2. **Đánh giá kinh nghiệm thực tế**: Ưu tiên người có tâm huyết, điềm đạm và từng chăm sóc người cao tuổi hoặc người bệnh.
3. **Gia đình phỏng vấn trực tiếp**: Chỉ bắt đầu công việc khi gia đình và người chăm sóc cảm thấy phù hợp và thống nhất rõ điều kiện.

## Cam kết phục vụ
- Lắng nghe kỹ nhu cầu riêng của từng gia đình trước khi giới thiệu nhân sự.
- Đồng hành hỗ trợ sau khi nhận việc và sẵn sàng đổi người theo đúng thỏa thuận khi cần.`,
      },
    ],
    [
      "lien-he",
      "Liên hệ Bảo Việt",
      "Trao đổi trực tiếp với tư vấn viên về lịch sinh hoạt của người thân, thời gian gia đình cần hỗ trợ và khu vực phục vụ.",
      {
        content: `## Văn phòng tiếp nhận & tư vấn
- **Địa chỉ**: 72/18 Huỳnh Văn Nghệ, Phường Tân Sơn, TP.HCM
- **Hotline**: 0981 936 948 (8:00 – 20:00, Thứ 2 – Chủ nhật)
- **Email**: dichvugiupviecbaoviet@gmail.com

Gia đình có thể gọi điện trực tiếp, nhắn tin qua Zalo hoặc điền biểu mẫu bên dưới để được tư vấn viên liên hệ lại trong ngày.`,
      },
    ],
    [
      "chinh-sach-bao-mat",
      "Chính sách bảo mật",
      "Khi bạn đồng ý gửi biểu mẫu, Bảo Việt lưu tên, số điện thoại, dịch vụ, khu vực, nguồn truy cập và thời điểm đồng ý để liên hệ tư vấn. Nhân sự phụ trách có thể truy cập thông tin để xử lý yêu cầu. Bạn có thể liên hệ qua email bên dưới để yêu cầu xem, sửa hoặc xóa thông tin.",
      {},
    ],
  ] as Array<[string, string, string, Record<string, unknown>]>)
    await add("pages", slug, title, excerpt, extraData);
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
