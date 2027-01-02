# Nguyễn Quân – BĐS Cao Cấp

Website tĩnh của chuyên viên kinh doanh Nguyễn Ngọc Quân (hệ thống Newway Realty: Newway Realty, River Homes, Vision Realty), triển khai trên Netlify tại https://nguyenquanbdscaocap.com.

- `index.html`: trang chủ (giới thiệu, danh sách dự án, ký gửi, liên hệ)
- `central-park/`: dự án Gamuda Central Park (tòa Brighton)
- `iconia-lakeside/`: dự án Iconia LakeSide (Mipec Tố Hữu)
- `the-parkland/`, `the-cityon/`: dự án của MIK Group tại Ocean Park 2 và 3
- `the-fullton/`: dự án thấp tầng của CapitaLand Development tại Ocean Park 3
- `lumiere-springbay/`, `masteri-grand-coast/`: dự án của Masterise Homes tại Ocean Park 2
- `lumiere-hanoi-seasons-garden/` (HSG), `lumiere-essence-peak/` (LEP), `lumiere-prime-hills/` (LPH), `masteri-era-landmark/` (MEL), `masteri-trinity-square/` (MTS), `lumiere-ocean-crest/` (LOC), `lumiere-orient-pearl/` (LOP): dự án Masterise Homes, mỗi tên kèm mã viết tắt
- `masteri-waterfront/`, `masteri-lakeside/`, `the-senique/`, `the-sapphire/`, `the-zenpark/`, `the-pavilion/`, `the-zurich/`, `the-beverly/`, `the-london/`, `the-paris/`: các dự án căn hộ Vinhomes Ocean Park 1 đã bán hết, chỉ nhận chuyển nhượng và ký gửi. The Bayfront chưa mở bán nên chưa có trang
- `ban-do-ocean-park-1/`: bản đồ 3D 66 tòa căn hộ, 4 phân khu thấp tầng (nhà thật theo OpenStreetMap, trong `env.kn`, `env.nt`, `env.ranh`) và 5 nhà xe nổi. `ban-do-ocean-park-2/`: bản đồ 3D 33 tòa căn hộ và 9 phân khu thấp tầng. `ban-do-ocean-park-3/`: bản đồ 3D 14 tòa căn hộ và 10 phân khu thấp tầng, vị trí theo ảnh vệ tinh và OpenStreetMap. Ba bản đồ dùng chung bộ dựng `map.src.js`, `scene.js`, `noikhu.js`, `xungquanh.js` trong `ban-do-ocean-park-1/`; phần riêng từng khu (màu tòa, ranh, góc nhìn, chữ) ở `khu.js` của mỗi thư mục, `ban-do-ocean-park-2/nha.js` dựng nhà thấp tầng cho cả ba khu. Nhãn phân khu thấp tầng tách nhà ở (gộp `lk` và `bt`) với shophouse (`sh`); `nh` trong `data.json` đổi chữ "Nhà ở" khi phân khu chỉ có biệt thự thương mại. `ban-do-ocean-park-2/ocp3.js` và `ban-do-ocean-park-3/ocp2.js` là hình khối khu bên cạnh, sinh từ `data.json` của khu đó; hai khu cùng hệ tọa độ, x3 = x2 + 66, y3 = y2 + 322.
  - Dữ liệu ở `data.json`: giá trong `p` theo loại (`a` mọi loại, `0` Studio, `1`–`3` phòng ngủ, `lk` liền kề, `sh` shophouse, `bt` biệt thự), mỗi mục là [trung bình tỷ, nguồn, số tin, thấp nhất, cao nhất, triệu/m² hoặc ghi chú]. Đổi giá thì sửa cùng lúc bảng chữ, ngày cập nhật và mục "Giá này tính thế nào" trong `index.html`, rồi chụp lại `og.jpg` vì ảnh có in giá.
  - Link mở thẳng: `?toa=PR2` (một tòa hoặc phân khu), `?goc=ecopark` (một góc nhìn: Ocean Park 1 có `ho`, `bien`, `ecopark`; Ocean Park 2 có `song`, `ngoc`, `empire`, `kinhdo`, `venice`, `ecopark`; Ocean Park 3 có `song`, `dao`, `masteri`, `venice`, `fullton`, `ecopark`).
  - Đóng gói từ thư mục gốc, N là 1, 2 hoặc 3, sửa phần dùng chung thì đóng gói cả ba: `npm i three esbuild && npx esbuild ban-do-ocean-park-1/map.src.js --bundle --minify --format=iife --alias:khu=./ban-do-ocean-park-N/khu.js --outfile=ban-do-ocean-park-N/map.js`

Ảnh lấy từ tài liệu chủ đầu tư, xuất ở kích thước gốc, không phóng to.
Triển khai: Netlify, nhánh `main`, không cần lệnh build, thư mục publish là thư mục gốc.

## Phần dùng chung
- `site.css`: cụm nút liên hệ nổi `.qc` (Facebook, Zalo, Gọi; trên điện thoại thêm nút "Nhận tư vấn miễn phí" tới `#lien-he`), né biểu tượng Netlify, menu cuộn ngang có mờ mép phải, kiểu form liên hệ.
- `lead.js`: gửi form "Nhận bảng giá" tới Netlify Forms không rời trang (tắt JavaScript thì chuyển sang `/cam-on/`); điều khiển menu "Gọi điện / Nhắn tin SMS" của nút Gọi nổi, tin SMS soạn sẵn kèm tên dự án.
- Form tên `lien-he` có ở cả 3 trang; ô ẩn `trang` cho biết khách gửi từ trang nào. Cần bật **Forms → Form detection** trong Netlify và cài email thông báo.
- `sitemap.xml`, `robots.txt`, `favicon.svg`: khi thêm dự án mới, thêm URL vào `sitemap.xml`.
- `pay.css`, `pay.js`: khối "Tiến độ thanh toán" dùng chung. Dữ liệu nằm ở các `.tl-step` trong từng `.pc-plan` (`data-p`, `data-n`, `data-fixed`, `data-less`, `data-kpbt`, `data-cash="0"`, `data-dep` = tiền cọc đảm bảo HĐMB (không tính lũy kế), `data-back` = tỷ lệ cấn trừ từ cọc ở đợt cuối, `data-na` = mốc chưa có tỷ lệ, `data-m`/`data-every` = tháng sau ký HĐMB). Cách trình bày chọn bằng `data-layout` trên `.paycalc`:
  - `masteri` (hiện chưa trang nào dùng): thẻ xanh ngọc, dòng thời gian ngang.
  - `lumiere` (HSG, LEP, LOC): thẻ ngà viền vàng, bảng hạn đóng – số tiền – lũy kế, chọn từng phương án.
  - `year` (Central Park, cần `data-start`): bảng so sánh các phương án theo năm + bảng chi tiết. Giá Gamuda là giá **chưa VAT**: thêm `data-vat`, `data-land` (giá trị đất đ/m² thông thủy), ô diện tích `.pc-area`, ưu đãi `.pc-promo` (`data-off`, `data-to` = ngày hết hạn, quá hạn tự khóa); `data-list` trên `.pc-plan` là phần cộng vào giá niêm yết (khách nước ngoài +5%). Công thức khớp phiếu tính giá của Gamuda Land.
  - `phase` (Iconia LakeSide): bảng so sánh theo mốc ký / trước bàn giao / bàn giao / nhận sổ + bảng chi tiết.
  - `mik` (The CityOn, The ParkLand, The Fullton): các phương án đặt cạnh nhau.
  `pay.js` tự dựng ô tổng kết `.pc-sum` (giá sau chiết khấu + VAT + phí bảo trì = tổng phải trả), chỉ lấy lại nhãn dòng đầu trong HTML.
  Mọi phương án có ô giá đều hiện thanh "Đóng bao nhiêu, vào lúc nào".
- `layout.js`: nút chọn tòa/tầng (`.mbt`) và chọn loại căn (`.ut`), dùng ở LEP, HSG, LOC, LOP, LSB, MGC; kiểu dáng ở cuối `site.css`. Khi đổi `src` của ảnh có `srcset` phải bỏ `srcset`, nếu không ảnh không đổi.
- Dự án đã bán hết (LPH, MTS, LOP, SpringBay, MGC, MEL): bỏ khối chính sách, thay bằng mục `#chuyen-nhuong`; trang chủ gắn nhãn `.sold`.
- Danh sách dự án ở trang chủ: mỗi thẻ `.pcard` có `data-tt` (`ban` đang bán, `sap` sắp mở bán, `cn` đã bán hết) và nằm đúng nhóm; dự án vừa bán hết thì đổi `data-tt="cn"`, thêm nhãn `.sold` và chuyển thẻ xuống `.cards.nho`. Số đếm trên nút tự tính. Link lọc sẵn: `/?tinh-trang=ban#du-an`.
- Bộ ảnh `.gal`: phối cảnh tự cắt cùng tỷ lệ; bản vẽ, layout phải thêm lớp `bv` (cả bộ hoặc từng `figure`) để không bị cắt. Trên điện thoại từ 3 ảnh trở lên thành hàng vuốt ngang.
- Ảnh chuyên viên: `quan-chan-dung.webp` (đầu trang chủ), `quan-vinh-danh.webp` (mục Về tôi), `quan-avatar.webp` (thẻ liên hệ mọi trang).
- Ảnh rộng có thêm bản `-960.webp` cho điện thoại, khai báo trong `srcset` (`sizes` cho điện thoại cố ý để nhỏ hơn thật để máy nét cao vẫn lấy bản 960). Khi thay ảnh gốc phải tạo lại bản này; ảnh `.webp` được trình duyệt giữ 7 ngày nên thay ảnh thì đặt tên file mới.
- Dữ liệu cấu trúc (`application/ld+json`) nằm trong `<head>` từng trang; sửa mục Hỏi đáp thì sửa cả ở đó.
- `404.html`: trang báo link sai. `quyen-rieng-tu/`: trang quyền riêng tư, có link ở form và chân trang.
