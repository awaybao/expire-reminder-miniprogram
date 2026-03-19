// 日期工具函数
const getDaysLeft = (expireDate) => {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const expire = new Date(expireDate)
  expire.setHours(0, 0, 0, 0)
  return Math.ceil((expire - now) / (1000 * 60 * 60 * 24))
}

const getStatus = (daysLeft) => {
  if (daysLeft < 0) return 'expired'
  if (daysLeft <= 7) return 'warning'
  return 'normal'
}

const getStatusText = (daysLeft) => {
  if (daysLeft < 0) return '已过期'
  if (daysLeft === 0) return '今天到期'
  if (daysLeft <= 7) return `还剩 ${daysLeft} 天`
  return `还剩 ${daysLeft} 天`
}

const formatDate = (dateStr) => {
  const d = new Date(dateStr)
  return `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`
}

module.exports = { getDaysLeft, getStatus, getStatusText, formatDate }
