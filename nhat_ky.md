# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `c68e2d4` | Antigravity Agent | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` trong `src/filters.js`; 3/3 test phần A và 4 test cũ pass; kiểm tra edge case (`' Done '`, `' ACTIVE '`, `'  AlL  '`, `null`, `undefined`, `123`, `done: 'false'/1/undefined`, trả mảng mới, không đổi mảng gốc) trả về `ALL_PART_A_EDGE_CASES_PASSED`. |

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
