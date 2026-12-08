function isValidDueDate(due) {
  if (typeof due !== 'string') return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(due);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCFullYear(year);
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function formatLocalDate(now) {
  const y = String(now.getFullYear()).padStart(4, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const today = formatLocalDate(now);
  const result = {};
  for (const task of tasks) {
    if (task.done === true) continue;
    if (!isValidDueDate(task.due)) continue;
    if (task.due < today) {
      const name = typeof task.assignee === 'string' ? task.assignee.trim() : '';
      const key = name.length > 0 ? name : 'Chưa giao';
      result[key] = (result[key] || 0) + 1;
    }
  }
  return result;
}
module.exports = { countOverdueByAssignee };
