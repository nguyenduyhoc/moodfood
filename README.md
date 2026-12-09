# MoodFood 1.0

Ứng dụng khám phá món ăn bằng React + Vite, giao diện tiếng Việt, responsive và hoạt động hoàn toàn trên trình duyệt.

Giao diện sử dụng tông xanh lam tươi (azure), nền xanh trời rất nhạt và minh họa Golden Retriever SVG tự tạo với khăn xanh lam ở `src/assets/golden-retriever.svg`. Chữ và nút chính giữ độ tương phản tối thiểu 4.5:1 trên các nền chính để dễ đọc. Ảnh được đóng gói cục bộ qua Vite, không tải từ dịch vụ bên ngoài. Dùng `npm run dev` để review thay đổi trên máy trước khi commit/push; push nhánh `main` sẽ tự động deploy lên GitHub Pages.

## Chạy ứng dụng

Cần Node.js 20.19+ hoặc 22.12+ và npm.

```powershell
npm install
npm run dev
```

Mở địa chỉ được Vite in trong terminal (mặc định http://localhost:5173).

```powershell
npm test
npm run build
npm run preview
```

Build tạo thư mục `dist`. Triển khai toàn bộ thư mục này lên hosting tĩnh. Đường dẫn tài nguyên tương đối hỗ trợ triển khai trong thư mục con. Preview mặc định tại http://localhost:4173. Cần phục vụ qua HTTP, không mở trực tiếp HTML bằng `file://`.

## GitHub Pages

Repository: https://github.com/nguyenduyhoc/moodfood.

Trong repository, chọn **Settings → Pages → Build and deployment → Source → GitHub Actions**. Workflow `.github/workflows/deploy-pages.yml` tự động cài dependency bằng `npm ci`, chạy test, build và triển khai `dist` mỗi khi push lên nhánh `main`. Có thể chạy lại từ **Actions → Deploy MoodFood to GitHub Pages → Run workflow**.

Theo dõi hai job `build` và `deploy` trong tab **Actions**. Sau khi cả hai thành công, mở https://nguyenduyhoc.github.io/moodfood/. Không cần domain riêng, nhánh `gh-pages` hoặc khóa API; workflow dùng token ngắn hạn do GitHub cấp.

## Làm việc với NexKit

Repository dùng [NexKit](https://github.com/phuongnse/nexkit) để AI lên kế hoạch, viết code, chạy kiểm tra và review từng issue. Cấu hình ở `.nexkit/config.json`, quy tắc cho agent ở `AGENTS.md`.

- Autopilot nhận mọi issue đang mở do người có quyền ghi tạo, làm lần lượt từng issue một, và tự merge khi `npm test`, `npm run build` cùng bước review đều đạt. Merge vào `main` sẽ deploy lên GitHub Pages.
- Mỗi issue nên mô tả một thay đổi, kèm tiêu chí nghiệm thu rõ ràng. Đánh dấu *blocked by* khi một issue phải chờ issue khác.
- Khi cần người quyết định, NexKit mention người trong `notify` và chờ trả lời.
- Lệnh bằng comment: `/nexkit plan`, `/nexkit go` trên issue; `/nexkit fix`, `/nexkit review` trên pull request.

## Cấu trúc

```text
MoodFood/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── assets/
    │   └── golden-retriever.svg
    ├── components/
    │   ├── Header.jsx
    │   ├── Hero.jsx
    │   ├── MoodSelector.jsx
    │   ├── PreferenceFilters.jsx
    │   ├── FoodCard.jsx
    │   └── RecommendationResults.jsx
    ├── data/
    │   ├── foods.js
    │   └── options.js
    ├── styles/
    │   └── main.css
    └── utils/
        ├── recommendation.js
        └── recommendation.test.js
```

Toàn bộ mã nguồn nằm trong các tệp trên. Không cần dịch vụ hay khóa API.

## Danh mục và giá

180 món có ID riêng: 40 miền Bắc, 35 miền Trung, 45 miền Nam, 30 Hàn Quốc và 30 Nhật Bản. Trong `src/data/foods.js`, mỗi dòng ghi ID, tên, nhóm món, giá thấp/cao **theo nghìn VND**, mức đói, tâm trạng và mô tả. Hàm `toFoods` chuyển giá sang VND và bổ sung cuisine/region; các món Hàn/Nhật có region là null. Tâm trạng `undecided` cho phép khám phá toàn bộ danh mục.

Giá là ước tính theo phần; giá lẩu theo nồi, không phải giá nhà hàng hoặc giá trực tiếp. Ngân sách là bộ lọc **giao khoảng giá**, không phải cam kết mọi mức giá của món đều nằm trong ngân sách:

- Dưới 30k: `priceMin < 30000`.
- 30k–50k: `priceMax >= 30000` và `priceMin < 50000`.
- 50k–100k: `priceMax >= 50000` và `priceMin <= 100000`.
- Trên 100k: `priceMax > 100000`.
- Tùy giá: bỏ qua lọc giá, chấp nhận mọi mức giá; các sở thích khác vẫn có hiệu lực.

Ví dụ món 40k–75k có thể xuất hiện ở cả ngân sách 30k–50k và 50k–100k. Giao diện luôn hiển thị toàn bộ khoảng giá, và giải thích quy tắc giao khoảng.

## Gợi ý

1. Lọc cứng theo ẩm thực và ngân sách (bỏ qua lọc giá nếu chọn **Tùy giá**), loại ID trùng.
2. Cộng 40 điểm cho tâm trạng khớp, 20 điểm cho mức đói khớp (hoặc không có sở thích).
3. Chọn lần lượt với 10 điểm thưởng cho nhóm món chưa xuất hiện, một điểm ngẫu nhiên để phá hòa và 4 điểm ưu tiên món chưa có trong lần trước. Không dùng điểm ngân sách vì đã lọc cứng.
4. Trả đúng 10 món nếu có ít nhất 10 món đủ điều kiện. Nếu có ít hơn, hiển thị số thật và nút mở rộng bộ lọc do người dùng chủ động chọn; không âm thầm trả món ngoài ngân sách/ẩm thực.
5. Tâm trạng và mức đói là ưu tiên mềm. Khi không khớp tất cả, giao diện ghi rõ số lượng khớp và nhãn khám phá. Đổi gợi ý đảm bảo ít nhất một món mới nếu có hơn 10 món đủ điều kiện; không thể đổi nếu đã hiển thị toàn bộ danh sách đủ điều kiện.

Kiểm thử kiểm tra toàn bộ 480 tổ hợp lựa chọn, số món, metadata, biên ngân sách, tùy giá, ảnh hưởng của xếp hạng, tính đa dạng, đổi gợi ý, danh sách ít/rỗng và kết quả lặp lại với random seed.

## Tìm quán bán món

Mỗi thẻ món có nút **Tìm quán bán món này**. Nút mở một khung nhỏ để nhập khu vực hoặc dùng vị trí hiện tại, rồi liên kết **Mở Google Maps** mở tab mới với tìm kiếm "tên món quán" gần nơi đã chọn. Không cần API key.

- Vị trí chỉ được hỏi khi bấm nút, chỉ giữ trong bộ nhớ của trang, không lưu và không gửi đi bởi MoodFood. Nếu bị từ chối, giao diện nhắc nhập khu vực.
- Tên quán, đánh giá và khoảng cách không hiển thị trong MoodFood mà chỉ có trên Google Maps. Tên món và khu vực hoặc tọa độ chỉ được gửi tới Google khi người dùng bấm liên kết.
- Logic tạo liên kết nằm ở `src/utils/stores.js`, có test ở `src/utils/stores.test.js`.

## Phạm vi và riêng tư

Không backend, database, đăng nhập, lưu lịch sử, yêu thích, localStorage, external API hoặc AI. Không tải ảnh, font hoặc nội dung bên ngoài; minh họa bằng SVG cục bộ và emoji. Gợi ý cảm xúc là biên tập để giải trí, không phải tuyên bố khoa học hoặc y tế. Sau khi tải ứng dụng, chọn món và đổi gợi ý không cần mạng.
