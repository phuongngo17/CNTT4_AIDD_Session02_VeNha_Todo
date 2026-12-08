# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `c68e2d4` | Antigravity Agent | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` trong `src/filters.js`; 3/3 test phần A và 4 test cũ pass; kiểm tra edge case (`' Done '`, `' ACTIVE '`, `'  AlL  '`, `null`, `undefined`, `123`, `done: 'false'/1/undefined`, trả mảng mới, không đổi mảng gốc) trả về `ALL_PART_A_EDGE_CASES_PASSED`. |
| 2 | B | `5cf8096` | Antigravity Agent | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm `isValidDueDate`, `formatLocalDate` và thân hàm `countOverdueByAssignee` trong `src/report.js`; 2/2 test phần B (`report.test.js`), 3/3 test phần A và 4 test cũ pass (9 pass, 5 fail thuộc C, D); kiểm tra edge case (hạn hôm nay/tương lai, `done: 'false'/1/undefined`, thiếu/null/rỗng/`2026-02-29`/`2026-04-31`, trim/thiếu assignee, `now` không hợp lệ, `TZ=UTC` và `TZ=America/Los_Angeles`) đều đạt (`ALL_PART_B_EDGE_CASES_PASSED`, `TZ_UTC_OK`, `TZ_LA_OK`). |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

```markdown
# ANTIGRAVITY – TODO SPRINT – PHẦN A

Bạn bắt đầu thực hiện Phần A của bài Todo Sprint.

## 1. Bối cảnh

Repository đã được khởi tạo và source ban đầu đã được push lên GitHub.

Trước khi làm, hãy kiểm tra:
- `git status --short`
- `git log --oneline -3`
- `git remote -v`

Không được làm nếu đang có thay đổi chưa commit. Hãy báo cáo để tôi xử lý trước.

## 2. Phạm vi chỉnh sửa

Chỉ được chỉnh sửa:
- `src/filters.js`
- `nhat_ky.md`

Không được sửa bất kỳ file nào khác.

Không chỉnh sửa:
- `test/`
- `package.json`
- `src/report.js`
- `src/tasks.js`
- `src/tabs.js`
- `src/render.js`
- `src/app.js`

## 3. Yêu cầu chức năng

Triển khai:

`filterByStatus(tasks, status)`

Quy tắc:

- `all`: trả về tất cả task.
- `active`: trả về task chưa hoàn thành.
- `done`: trả về task đã hoàn thành.
- Status không phân biệt chữ hoa/chữ thường.
- Trim khoảng trắng đầu và cuối.
- Status không hợp lệ, null, undefined, số hoặc không phải chuỗi: mặc định trả về tất cả task.

Một task chỉ được xem là hoàn thành khi:

`task.done === true`

Mọi giá trị khác đều được xem là chưa hoàn thành.

Yêu cầu:
- Luôn trả về mảng mới.
- Không thay đổi mảng đầu vào.
- Giữ nguyên thứ tự.
- Không thay đổi dữ liệu task.

## 4. Quy trình thực hiện

1. Đọc code hiện tại và test liên quan.
2. Phân tích cách triển khai.
3. Chỉ sửa `src/filters.js`.
4. Kiểm tra diff.
5. Chạy `npm test`.
6. Kiểm tra thêm các edge case.
7. Xác nhận không có file ngoài phạm vi bị thay đổi.
8. Cập nhật `nhat_ky.md`.

Trong nhật ký phải ghi:
- Lượt thực hiện.
- Phần A.
- Commit trước khi giao việc.
- Chế độ agent.
- Prompt nguyên văn.
- File agent đã thay đổi.
- Kết quả test thực tế.
- Quyết định Keep / Modify / Revert.
- Lý do và bằng chứng.

## 5. Git commit

Nếu chức năng đạt yêu cầu và test thành công:

Stage đúng file:

`git add src/filters.js nhat_ky.md`

Kiểm tra staged diff rồi commit:

`git commit -m "Phần A: Hoàn thiện lọc công việc theo trạng thái"`

Sau đó kiểm tra:

`git status --short`

## 6. Push GitHub

Chỉ sau khi commit thành công và kiểm tra đúng phạm vi, thực hiện:

`git push origin main`

Không force push.

## 7. Báo cáo và dừng

Báo cáo:
- File đã thay đổi.
- Logic đã triển khai.
- Kết quả test.
- Edge case đã kiểm tra.
- Commit hash.
- Kết quả push.
- Git status.

Sau đó DỪNG LẠI. Không thực hiện Phần B, C hoặc D cho đến khi tôi xác nhận.
```

### Lượt 2

```markdown
# ANTIGRAVITY – TODO SPRINT – PHẦN B: OVERDUE REPORT

Bạn tiếp tục thực hiện Phần B của dự án Todo Sprint.

Phần A đã được thực hiện trước đó. Nhiệm vụ hiện tại chỉ là triển khai Phần B theo đúng đề bài.

## 1. KIỂM TRA TRƯỚC KHI THỰC HIỆN

Chạy:

- `git status --short`
- `git log --oneline -5`
- `git remote -v`

Xác nhận:
- Phần A đã có commit riêng.
- Working tree không có thay đổi chưa commit.
- Remote đúng repository hiện tại.

Nếu phát hiện thay đổi chưa commit hoặc Phần A chưa được commit, hãy dừng và báo cáo. Không tự ý commit thay người học.

## 2. PHẠM VI ĐƯỢC PHÉP

Chỉ được chỉnh sửa:

- `src/report.js`
- `nhat_ky.md`

Không chỉnh sửa:
- `src/filters.js`
- `src/tasks.js`
- `src/tabs.js`
- `src/render.js`
- `src/app.js`
- `package.json`
- Thư mục `test/`
- Bất kỳ file nào khác.

Không cài thêm package.

## 3. YÊU CẦU CHỨC NĂNG

Triển khai hàm:

`countOverdueByAssignee(tasks, now)`

Kết quả trả về là object dạng:

`{ assigneeName: count }`

Chỉ đưa vào object những người có ít nhất một công việc quá hạn.

### Quy tắc xác định công việc quá hạn

Một task được tính là quá hạn khi:

1. Task chưa hoàn thành, tức `task.done !== true`.
2. `due` là ngày hợp lệ theo định dạng `YYYY-MM-DD`.
3. Ngày `due` nhỏ hơn ngày hiện tại lấy từ tham số `now`.

Ngày đến hạn bằng ngày hiện tại không được tính là quá hạn.

### Quy tắc assignee

- Trim khoảng trắng ở đầu và cuối tên.
- Nếu assignee thiếu, null, rỗng hoặc chỉ có khoảng trắng thì sử dụng `Chưa giao`.
- Những task cùng người phụ trách phải được cộng dồn số lượng.
- Không đưa người có số lượng quá hạn bằng 0 vào kết quả.

### Quy tắc due

- Không tính task có `due` null.
- Không tính task thiếu `due`.
- Không tính chuỗi rỗng.
- Không tính ngày không hợp lệ.
- Phải kiểm tra ngày thực tế, không chỉ kiểm tra hình thức chuỗi.

### Quy tắc hoàn thành

Chỉ `done === true` mới được xem là hoàn thành.

Các giá trị khác như `false`, `undefined`, `'false'`, `1` đều được xem là chưa hoàn thành.

### Quy tắc thời gian

- Sử dụng chính xác tham số `now`.
- Không thay thế bằng thời gian hệ thống hiện tại.
- Lấy ngày lịch địa phương từ `now` theo yêu cầu đề bài.
- Việc so sánh ngày phải chính xác trong các múi giờ khác nhau.
- Tránh lỗi lệch ngày do chuyển đổi UTC không phù hợp.
- Nếu `now` không hợp lệ, ném đúng lỗi:

`Error('Thời điểm không hợp lệ')`

Hãy đọc code và test hiện tại để xác định kiểu dữ liệu `now` mà đề bài sử dụng. Không tự suy đoán.

## 4. KIỂM THỬ

Sau khi triển khai, chạy:

`npm test`

Kiểm tra thêm các trường hợp:

1. Công việc quá hạn.
2. Công việc đến hạn hôm nay.
3. Công việc có hạn trong tương lai.
4. Công việc đã hoàn thành.
5. Task thiếu `due`.
6. `due` null hoặc rỗng.
7. Ngày không hợp lệ.
8. Assignee thiếu hoặc chỉ có khoảng trắng.
9. Nhiều task cùng người phụ trách.
10. `now` không hợp lệ.
11. Không thay đổi mảng và task đầu vào.
12. Các trường hợp ngày ở những múi giờ khác nhau.

Không sửa test để làm cho test pass.

## 5. REVIEW VÀ NHẬT KÝ

Sau khi hoàn thành:

- Chạy `git diff`.
- Kiểm tra danh sách file thay đổi.
- Xác nhận chỉ có `src/report.js` và `nhat_ky.md`.
- Ghi nhật ký đầy đủ vào `nhat_ky.md`.

Nhật ký cần có:
- Lượt thực hiện.
- Phần B.
- Commit trước khi giao việc.
- Chế độ agent.
- Prompt nguyên văn.
- File thực tế được agent chỉnh sửa.
- Kết quả test thực tế.
- Quyết định Keep / Modify / Revert.
- Lý do và bằng chứng.

Không ghi số test hoặc kết quả giả định.

## 6. COMMIT VÀ PUSH

Chỉ khi code đạt yêu cầu, test đã được kiểm tra và diff đúng phạm vi:

Stage:

`git add src/report.js nhat_ky.md`

Kiểm tra staged diff:

`git diff --cached`

Tạo commit:

`git commit -m "Phần B: Thống kê công việc quá hạn theo người phụ trách"`

Sau đó kiểm tra:

`git status --short`

Nếu commit thành công và không có thay đổi ngoài phạm vi, push:

`git push origin main`

Không force push.

## 7. BÁO CÁO VÀ DỪNG

Báo cáo:
- Logic đã triển khai.
- File đã thay đổi.
- Kết quả npm test thực tế.
- Edge case đã kiểm tra.
- Commit hash.
- Kết quả push GitHub.
- Git status cuối cùng.

Sau đó DỪNG LẠI.

Không tự động thực hiện Phần C hoặc Phần D.
```
