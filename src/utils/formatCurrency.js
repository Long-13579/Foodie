export const formatCurrency = (num = 0) => {
  return num.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })
}
