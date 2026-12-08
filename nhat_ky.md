# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `c68e2d4` | Antigravity Agent | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` trong `src/filters.js`; 3/3 test phần A và 4 test cũ pass; kiểm tra edge case (`' Done '`, `' ACTIVE '`, `'  AlL  '`, `null`, `undefined`, `123`, `done: 'false'/1/undefined`, trả mảng mới, không đổi mảng gốc) trả về `ALL_PART_A_EDGE_CASES_PASSED`. |
| 2 | B | `5cf8096` | Antigravity Agent | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm `isValidDueDate`, `formatLocalDate` và thân hàm `countOverdueByAssignee` trong `src/report.js`; 2/2 test phần B (`report.test.js`), 3/3 test phần A và 4 test cũ pass (9 pass, 5 fail thuộc C, D); kiểm tra edge case (hạn hôm nay/tương lai, `done: 'false'/1/undefined`, thiếu/null/rỗng/`2026-02-29`/`2026-04-31`, trim/thiếu assignee, `now` không hợp lệ, `TZ=UTC` và `TZ=America/Los_Angeles`) đều đạt (`ALL_PART_B_EDGE_CASES_PASSED`, `TZ_UTC_OK`, `TZ_LA_OK`). |
| 3 | C | `e9c2e89` | Antigravity Agent | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm `renameTask` trong `src/tasks.js`; 3/3 test phần C (`rename.test.js`), phần A, phần B và 4 test cũ đều pass (12 pass, chỉ còn 2 fail thuộc Phần D); kiểm tra 15 trường hợp edge case (trim, rỗng/khoảng trắng, `null`/`undefined`/số/object/array, đúng 60 ký tự, >60 ký tự, ID không tồn tại, thứ tự validate khi đồng thời sai ID và tiêu đề, bất biến mảng và task gốc) đều đạt (`ALL_PART_C_EDGE_CASES_PASSED`). |
| 4 | D | `d306a27` | Không dùng agent (code); Antigravity Agent (nhật ký) | `src/tabs.js` (commit `98d07f7`), `nhat_ky.md` (bổ sung sau) | tests 14, pass 14, fail 0 | Keep | Hàm `renderTabs(tasks, current)` trong `src/tabs.js` hiển thị 3 tab `Tất cả`, `Đang làm`, `Đã xong` ngăn cách bởi ` · `; đếm số lượng công việc (`total`, `task.done !== true`, `task.done === true`); chuẩn hóa `current` (`trim().toLowerCase()`, mặc định `'all'` nếu không hợp lệ); đánh dấu tab được chọn bằng ngoặc vuông `[...]`. Kết quả `npm test` thực tế đạt 14/14 pass (gồm 2/2 test Phần D). |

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

### Lượt 3

```markdown
# ANTIGRAVITY – TODO SPRINT – PHẦN C: RENAME TASK

Bạn tiếp tục thực hiện Phần C của dự án Todo Sprint.

Mục tiêu: Triển khai chức năng đổi tên công việc theo đúng yêu cầu đề bài, bảo đảm tính bất biến dữ liệu, xử lý lỗi chính xác và tuân thủ Git workflow.

## 1. KIỂM TRA TRƯỚC KHI THỰC HIỆN

Chạy các lệnh:

- `git status --short`
- `git log --oneline -5`
- `git remote -v`

Xác nhận:
- Phần A và B đã có commit riêng.
- Các commit đã được push lên `origin/main`.
- Working tree không có thay đổi chưa commit.

Nếu phát hiện thay đổi chưa commit hoặc Phần B chưa hoàn thành, hãy dừng và báo cáo. Không tự ý commit thay người học.

## 2. PHẠM VI CHỈNH SỬA

Chỉ được chỉnh sửa:

- `src/tasks.js`
- `nhat_ky.md`

Tuyệt đối không chỉnh sửa:
- `src/filters.js`
- `src/report.js`
- `src/tabs.js`
- `src/render.js`
- `src/app.js`
- `package.json`
- Thư mục `test/`
- Các file khác ngoài phạm vi.

Không cài thêm npm package.

## 3. YÊU CẦU CHỨC NĂNG

Triển khai hàm:

`renameTask(list, id, newTitle)`

Hàm phải trả về một mảng mới.

Nếu tìm thấy task có ID tương ứng:

- Tạo một bản sao của mảng.
- Tạo một bản sao của task cần đổi tên.
- Cập nhật `title` bằng `newTitle` sau khi trim.
- Giữ nguyên tất cả thuộc tính khác của task.
- Không thay đổi các task không liên quan.
- Không thay đổi mảng đầu vào.
- Không thay đổi bất kỳ task nào trong mảng đầu vào.

Không được sử dụng cách triển khai làm thay đổi trực tiếp dữ liệu ban đầu.

## 4. THỨ TỰ VALIDATE VÀ THÔNG BÁO LỖI

Đây là yêu cầu bắt buộc. Phải kiểm tra theo đúng thứ tự dưới đây.

### Trường hợp 1 – Tiêu đề không hợp lệ

Nếu `newTitle` không phải chuỗi hoặc sau khi trim là chuỗi rỗng, ném:

`Error('Tiêu đề phải là chuỗi khác rỗng')`

### Trường hợp 2 – Tiêu đề vượt quá 60 ký tự

Sau khi trim, nếu độ dài tiêu đề lớn hơn 60 ký tự, ném:

`Error('Tiêu đề tối đa 60 ký tự')`

Tiêu đề đúng 60 ký tự vẫn hợp lệ.

### Trường hợp 3 – Không tìm thấy task

Nếu không tìm thấy task có ID tương ứng, ném:

`Error('Không có việc T9')`

Trong đó `T9` phải được thay bằng ID thực tế được truyền vào.

### Lưu ý

Thứ tự bắt buộc:

1. Kiểm tra kiểu dữ liệu và tiêu đề rỗng.
2. Kiểm tra độ dài.
3. Kiểm tra task tồn tại.
4. Thực hiện đổi tên.

Nếu nhiều điều kiện cùng không hợp lệ, phải trả về lỗi tương ứng với điều kiện được kiểm tra trước.

Không tự ý thay đổi nội dung thông báo lỗi.

## 5. KIỂM THỬ

Đọc test hiện có trước khi triển khai.

Sau khi hoàn thành, chạy:

`npm test`

Kiểm tra bổ sung các trường hợp:

1. Đổi tên task thành công.
2. Tiêu đề có khoảng trắng đầu và cuối.
3. Tiêu đề rỗng.
4. Tiêu đề chỉ chứa khoảng trắng.
5. `newTitle` là null.
6. `newTitle` là undefined.
7. `newTitle` là số hoặc kiểu dữ liệu không phải chuỗi.
8. Tiêu đề đúng 60 ký tự.
9. Tiêu đề dài hơn 60 ký tự.
10. ID không tồn tại.
11. ID không tồn tại đồng thời tiêu đề không hợp lệ để kiểm tra thứ tự validate.
12. Các thuộc tính khác của task được giữ nguyên.
13. Các task không liên quan không bị thay đổi.
14. Mảng ban đầu không bị thay đổi.
15. Kết quả trả về là mảng mới.

Không sửa test để làm cho test pass.

## 6. KIỂM TRA DIFF VÀ NHẬT KÝ

Sau khi triển khai:

- Chạy `git diff`.
- Kiểm tra danh sách file bị thay đổi.
- Xác nhận chỉ có `src/tasks.js` và `nhat_ky.md`.
- Đối chiếu từng yêu cầu với code.
- Chạy toàn bộ test.
- Ghi nhật ký thực tế vào `nhat_ky.md`.

Nhật ký phải có:

- Lượt thực hiện.
- Phần C.
- Commit trước khi giao việc.
- Chế độ agent.
- Prompt nguyên văn đã gửi.
- Các file agent thực sự thay đổi.
- Kết quả test thực tế.
- Quyết định Keep / Modify / Revert.
- Lý do và bằng chứng.

Không ghi kết quả test hoặc commit hash giả định.

## 7. GIT COMMIT VÀ PUSH

Chỉ khi chức năng đạt yêu cầu và đã kiểm tra diff, test:

Stage đúng file:

`git add src/tasks.js nhat_ky.md`

Kiểm tra:

`git diff --cached`

Tạo commit:

`git commit -m "Phần C: Bổ sung chức năng đổi tên công việc"`

Sau đó:

`git status --short`

Nếu commit thành công và không có thay đổi ngoài phạm vi, push:

`git push origin main`

Không force push.

## 8. BÁO CÁO VÀ DỪNG

Báo cáo:

1. Logic đã triển khai.
2. File đã thay đổi.
3. Thứ tự validate đã được bảo đảm.
4. Kết quả npm test thực tế.
5. Edge case đã kiểm tra.
6. Kết quả kiểm tra tính bất biến dữ liệu.
7. Commit hash.
8. Kết quả push GitHub.
9. Git status cuối cùng.

Sau đó DỪNG LẠI.

Không tự động triển khai Phần D. Phần D là AI-0 và người học phải tự thực hiện, không được sử dụng AI hoặc agent.
```
