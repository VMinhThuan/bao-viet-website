# Kết quả kiểm tra bố cục

Báo cáo nguyên văn của công cụ, lần 2.

1. **hero-fill** section#dich-vu "Giải pháp chăm sóc phù hợp với gia đình " — the next section shows on the first screen: it starts at 712px on a 900px screen (the hero ends at 712px)
2. **flush** main#main > section.hero > div.photo > img "img: Người chăm sóc trò chuyện cùng bà t" — its last line sits 0px above the lower edge of section.hero, where the ground changes to section#dich-vu
3. **nav** div#app > header > div.wrap.flex > a.brand "GIÚP VIỆC NHÀ BẢO VIỆT" — nav link wraps to a second line
4. **no-visual** main#main > section:nth-of-type(4) "Bốn bước để bắt đầu chăm sóc" — no picture, effect or mock in this section; a feature section needs a visual
5. **no-visual** main#main > section.tint "Bảng giá chăm sóc tại nhà" — no picture, effect or mock in this section; a feature section needs a visual
6. **no-visual** main#main > section:nth-of-type(6) "Gia đình bạn ở đâu?" — no picture, effect or mock in this section; a feature section needs a visual
7. **button-styles** (the page) — 3 button styles on the page: pill, fill #145547, outline #145547 x5 ("Đăng ký tư vấn"); pill, outline #145547 x1 ("Xem dịch vụ"); pill, fill #0868ef x1 ("Zalo")
8. **cta** main#main > section:nth-of-type(7) "Câu hỏi thường gặp" — the last section before the footer ends with no button
9. **copy-headings** section:nth-of-type(6) > div.wrap > div.title > h2 "Gia đình bạn ở đâu?" — "Gia đình bạn ở đâu?" names no product, part, place or section (3 headings like it; at most one brand line per page) (and 2 more like it: "Câu hỏi thường gặp", "Đăng ký tư vấn")
10. **top-stagger** main#main > section:nth-of-type(7) > div.wrap.split "GIẢI ĐÁP Câu hỏi thường gặp Bạn có câu h" — 2 boxes side by side start at different heights (+52, +0px)
11. **section-gaps** main#main > section.hero / section#dich-vu — 71px between these sections, -60% against the median 178px
12. **phone-number** div#app > div.top > div.wrap.flex > a:nth-of-type(2) "0981 936 948" — a phone number with its area code: "0981 936 948"; a visitor can dial it and reach a stranger (and 4 more like it: section#tu-van > div.wrap.split > div > a.hot, div.wrap > div.foot > div:nth-of-type(4) > a:nth-of-type(2), again here, ...)
13. **section-tile** main#main > section.cream "Khi ông bà cần thêm một người bên cạnh" — the section is 562px tall (0.62 screens at 1440x900), shorter than the screen: its tile (the screen from its top) shows 562px of it and 338px of the next section, its heading "Bốn bước để bắt đầu chăm sóc" on screen
14. **section-tile** main#main > section.tint "Bảng giá chăm sóc tại nhà" — the section is 562px tall (0.62 screens at 1440x900), shorter than the screen: its tile (the screen from its top) shows 562px of it and 338px of the next section, its heading "Gia đình bạn ở đâu?" on screen
15. **hero-enter** main#main > section.hero — the hero does not enter on load: no head line setting html.m-enter (motion.md, The hero's entrance)
16. **moment-none** (the page) — a service page (--type) deals no moment: every kind carries one, two on a long page (moments.md)
17. **hero-screen** main#main > section.hero "Chăm sóc người cao tuổi tại nhàAn tâm ch" — the hero ends at 712px on a 900px screen, 188px above the fold: it ends at the fold, 1px either way (SR-1)
18. **hero-screen** section#dich-vu "Dịch vụ của Bảo ViệtGiải pháp chăm sóc p" — 188px of the next section shows on the first screen (from 712px on a 900px screen): nothing below the hero shows at load (SR-1)
19. **section-height** div#app > footer "Giúp việc nhàBảo ViệtDịch vụ chăm sóc ng" — the section is 403px tall (0.4 screens), 497px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
20. **section-height** main#main > section:nth-of-type(7) "Giải đápCâu hỏi thường gặpBạn có câu hỏi" — the section is 450px tall (0.5 screens), 450px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
21. **one-section** section:nth-of-type(6) > div.wrap > div.title > h2 "Gia đình bạn ở đâu?" — the screen at scroll 2700px (stride 3) shows 438px of section 6 and the heading of section 6 whole and the content of 2 sections, over 24px each beside section 5: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
22. **one-section** section.tint > div.wrap > div.title > h2 "Bảng giá chăm sóc tại nhà" — the screen at scroll 2124px (the top of section 4) shows 424px of section 5 and the heading of section 5 whole and the content of 2 sections, over 24px each beside section 4: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
23. **one-heading** section:nth-of-type(4) > div.wrap > div.title > h2 "Bốn bước để bắt đầu chăm sóc" — headings of two sections show whole on one screen at 22 of 87 scroll positions (25.3%; at scroll 1400, 1450, 1500, 1550px), here with "Khi ông bà cần thêm một người bê": at most 3% on a desktop (SR-5)
24. **container-edges** div#app "Đến nội dung chính8:00 – 20:00, Thứ 2 – " — a <div> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6)
25. **container-edges** main#main > section.hero > div.photo — a child of section 1 beside its .wrap is no valid background layer: not img, picture, video or canvas; does not span the screen from 0 to 1440px; z-index auto, not 0 (and 2 more like it: "Chăm sóc người cao tuổi ", "Chăm sóc người cao tuổi ") (SR-6)
26. **container-edges** main#main > section.hero > div.photo > img "Người chăm sóc trò chuyện cùng bà tại nh" — "Người chăm sóc trò chuyện cùng b" runs 691-1440px, outside the container lines of section 1 at 86-1354px: full width is for background layers and grounds only (SR-6)
27. **container-edges** section.cream > div.wrap.split > div > h2 "Khi ông bà cần thêm một người bên cạnh" — 2 text blocks start on a left line at x 764, 678px from the container's left: text starts on the container's left, or on one split line (x 624, 732, 840) (also "Khi bạn đi làm hoặc sống xa nhà,") (SR-6)
28. **container-edges** section#dich-vu > div.wrap > div.title > h2 "Giải pháp chăm sóc phù hợp với gia đình " — "Giải pháp chăm sóc phù hợp với g" is set centred across 1267px, over half the 1267px container: text that wide is set left (SR-6)
29. **container-edges** section:nth-of-type(4) > div.wrap > div.title > h2 "Bốn bước để bắt đầu chăm sóc" — "Bốn bước để bắt đầu chăm sóc" is set centred across 1267px, over half the 1267px container: text that wide is set left (and 2 more like it: "Bảng giá chăm sóc tại nh", "Gia đình bạn ở đâu?") (SR-6)
30. **row-lines** main#main > section.hero > div.photo > img "Người chăm sóc trò chuyện cùng bà tại nh" — "Người chăm sóc trò chuyện cùng b" ends at 1440px, past the container's right line at 1354px (SR-7)
31. **split-pair** main#main > section.cream > div.wrap.split "Vì sao chọn Bảo Việt?Khi ông bà cần thêm" — the split's left column starts with a picture or a box, not text: text left, the visual right, on every split (SR-8)
32. **fold-cut** section#dich-vu > div.wrap > div.title > h2 "Giải pháp chăm sóc phù hợp với gia đình " — a 28px line is sliced by the bottom of the first screen (12px of it below the fold)
33. **button-styles** (one screen) — 3 button styles on one screen: pill, fill #145547, outline #145547 ("Đăng ký tư vấn"); round, fill #145547 ("Tư vấn"); pill, outline #145547 ("Xem dịch vụ"); the odd one out: "Xem dịch vụ"
34. **edge-right** #dich-vu a.card "Chăm sóc người già ăn ở lạiNgười" — ends at x 706; the right line is 1353.6
35. **edge-left** #dich-vu a.card "Chăm sóc người già ban ngàyNgười" — starts at x 734; the lines are 86.4 and the column starts
36. **edge-right** section.cream img — ends at x 675.6; the right line is 1353.6
37. **edge-left** section.cream div "Vì sao chọn Bảo Việt?Khi ông bà " — starts at x 764.3; the lines are 86.4 and the column starts
38. **edge-left** section.cream h2 "Khi ông bà cần thêm một người bê" — starts at x 764.3; the lines are 86.4 and the column starts
39. **edge-left** section.cream p "Khi bạn đi làm hoặc sống xa nhà," — starts at x 764.3; the lines are 86.4 and the column starts
40. **edge-left** section h3 "Thống nhất điều kiện" — starts at x 734; the lines are 86.4 and the column starts
41. **edge-left** section p "Hai bên xác nhận lịch làm, ngày " — starts at x 734; the lines are 86.4 and the column starts
42. **edge-left** section h3 "Bắt đầu chăm sóc" — starts at x 1057.8; the lines are 86.4 and the column starts
43. **edge-left** section p "Gia đình hướng dẫn nếp sinh hoạt" — starts at x 1057.8; the lines are 86.4 and the column starts
44. **edge-left** section div "Nên chọn chăm sóc ban ngày hay ở" — starts at x 764.3; the lines are 86.4 and the column starts
45. **one-sided** section.cream section.cream "Vì sao chọn Bảo Việt?Khi ông bà " — its visuals end at x 675.6, short of the right line 1353.6
46. **screen-short** section.hero section.hero "Chăm sóc người cao tuổi tại nhàA" — 588px tall; one screen under the nav is 900px
47. **neighbour** section.hero section.hero "Chăm sóc người cao tuổi tại nhàA" — framed, 53px of #dich-vu section "Dịch vụ của Bảo ViệtGiải pháp ch" shows
48. **screen-short** #dich-vu section "Dịch vụ của Bảo ViệtGiải pháp ch" — 850px tall; one screen under the nav is 900px
49. **neighbour-ground** #dich-vu section "Dịch vụ của Bảo ViệtGiải pháp ch" — framed, 50px of section.cream section.cream "Vì sao chọn Bảo Việt?Khi ông bà "'s ground shows
50. **screen-short** section.cream section.cream "Vì sao chọn Bảo Việt?Khi ông bà " — 562px tall; one screen under the nav is 900px
51. **screen-height** section.cream section.cream "Vì sao chọn Bảo Việt?Khi ông bà " — 562px, 0.62 screens; a section is exactly one or two (--h)
52. **neighbour** section.cream section.cream "Vì sao chọn Bảo Việt?Khi ông bà " — framed, 53px of section section "Quy trìnhBốn bước để bắt đầu chă" shows
53. **screen-short** section section "Quy trìnhBốn bước để bắt đầu chă" — 476px tall; one screen under the nav is 900px
54. **screen-height** section section "Quy trìnhBốn bước để bắt đầu chă" — 476px, 0.53 screens; a section is exactly one or two (--h)
55. **neighbour** section section "Quy trìnhBốn bước để bắt đầu chă" — framed, 54px of section.tint section.tint "Chi phí dịch vụBảng giá chăm sóc" shows
56. **screen-short** section.tint section.tint "Chi phí dịch vụBảng giá chăm sóc" — 562px tall; one screen under the nav is 900px
57. **screen-height** section.tint section.tint "Chi phí dịch vụBảng giá chăm sóc" — 562px, 0.62 screens; a section is exactly one or two (--h)
58. **neighbour** section.tint section.tint "Chi phí dịch vụBảng giá chăm sóc" — framed, 54px of section section "Khu vực phục vụGia đình bạn ở đâ" shows
59. **screen-short** section section "Khu vực phục vụGia đình bạn ở đâ" — 651px tall; one screen under the nav is 900px
60. **screen-height** section section "Khu vực phục vụGia đình bạn ở đâ" — 651px, 0.72 screens; a section is exactly one or two (--h)
61. **neighbour** section section "Khu vực phục vụGia đình bạn ở đâ" — framed, 71px of section section "Giải đápCâu hỏi thường gặpBạn có" shows
62. **screen-short** section section "Giải đápCâu hỏi thường gặpBạn có" — 450px tall; one screen under the nav is 900px
63. **screen-height** section section "Giải đápCâu hỏi thường gặpBạn có" — 450px, 0.50 screens; a section is exactly one or two (--h)
64. **hero-fold** section.hero section.hero "Chăm sóc người cao tuổi tại nhàA" — starts at y 124, not under the nav
65. **hero-fold** #dich-vu section "Dịch vụ của Bảo ViệtGiải pháp ch" — shows on the first screen from y 780
66. **edge-left** section h3 "Tiếp nhận nhu cầu" — starts at x 75.5; the lines are 21.5 and the column starts
67. **edge-left** section p "Gia đình chia sẻ lịch sinh hoạt " — starts at x 75.5; the lines are 21.5 and the column starts
68. **edge-left** section h3 "Tư vấn và chọn người" — starts at x 75.5; the lines are 21.5 and the column starts
69. **edge-left** section p "Cùng xem hồ sơ và trao đổi trực " — starts at x 75.5; the lines are 21.5 and the column starts

## Cảnh báo bố cục

- 1440 px • copy-buttons • "Đăng ký tư vấn" does not start with a verb (book, buy, try, start, get, see...) (and 1 more like it: "Xem dịch vụ")
- 1440 px • copy-actions • 2 labels for one target /#tu-van: "Đăng ký tư vấn", "Nhận tư vấn chi phí"
- 1440 px • copy-actions • the main action "Đăng ký tư vấn" does not read word for word the same in the closing section
- 1440 px • one-screen • 3 sections are shorter than the screen, so the next one's heading or picture shows with them: "Khi ông bà cần thêm một người bên cạnh" is 562px of the 814px under the nav, and "Bốn bước để bắt đầu chăm sóc" shows below it ("Bốn bước để bắt đầu ", "Bảng giá chăm sóc tạ")
- 1440 px • hero-enter • the hero does not enter on load: no head line setting html.m-enter (motion.md, The hero's entrance)
- 1440 px • moment-none • a service page (--type) deals no moment: every kind carries one, two on a long page (moments.md)
- 1440 px • focus-visible • Tab stop 14, a "Đăng ký tư vấn": its focus ring fades in instead of showing at once
- 1440 px • focus-visible • Tab stop 15, a "Đăng ký tư vấn": its focus ring fades in instead of showing at once
- 1440 px • skip-link • the first Tab stop is "Đến nội dung chính", not a skip link: a keyboard user tabs through the whole nav on every visit
- 1440 px • action-repeat • "đăng ký tư vấn" shows 2 times on the first screen at 1440px (nav, hero): the nav's button and the hero's; nothing else on the screen may repeat it
- 1440 px • form-fields • the form has no status line (role="status"): sending, sent and errors are never read out
- 390 px • section-gaps • 50px between these sections, -50% against the median 100px
- 390 px • nav-family • the nav changes form as the page scrolls: header gives way to aside.floating.shown
- 390 px • section-tile • the section is 786px tall (0.93 screens at 390x844), shorter than the screen: its tile (the screen from its top) shows 786px of it and only 58px of the next section's ground ("Bốn bước để bắt đầu chăm sóc"), none of its content