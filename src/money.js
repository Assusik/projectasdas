// Цены и бюджет храним в копейках.
export function toKopecks(value) {
  const text = value.trim().replace(',', '.')
  if (!/^\d{1,8}(\.\d{1,2})?$/.test(text)) return null
  return Math.round(Number(text) * 100)
}

export function money(value) {
  return (value / 100).toLocaleString('ru-RU', {
    minimumFractionDigits: value % 100 ? 2 : 0,
    maximumFractionDigits: 2
  }) + ' ₽'
}

export function totals(items) {
  let total = 0
  let spent = 0
  for (const item of items) {
    const cost = item.price * item.quantity
    total += cost
    if (item.bought) spent += cost
  }
  return { total, spent, pending: total - spent }
}
