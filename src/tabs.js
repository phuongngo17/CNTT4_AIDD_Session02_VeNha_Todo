/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */

function renderTabs(tasks, current) {
  const status = typeof current === 'string'
      ? current.trim().toLowerCase()
      : 'all';

  const selected = ['all', 'active', 'done'].includes(status)
      ? status
      : 'all';

  const total = tasks.length;

  const activeCount = tasks.filter(
      task => task.done !== true
  ).length;

  const doneCount = tasks.filter(
      task => task.done === true
  ).length;

  const allTab = `Tất cả (${total})`;
  const activeTab = `Đang làm (${activeCount})`;
  const doneTab = `Đã xong (${doneCount})`;

  const formatTab = (label, isSelected) => {
    return isSelected ? `[${label}]` : label;
  };
  return [
    formatTab(allTab, selected === 'all'),
    formatTab(activeTab, selected === 'active'),
    formatTab(doneTab, selected === 'done')
  ].join(' · ');
}


module.exports = { renderTabs };
