const pad = (value) => String(value).padStart(2, '0')

export const toDateValue = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const getToday = () => toDateValue(new Date())

export const getMonthStart = () => `${getToday().slice(0, 7)}-01`

export const daysAgoInThisMonth = (days) => {
  const now = new Date()
  const day = Math.max(1, now.getDate() - days)
  return toDateValue(new Date(now.getFullYear(), now.getMonth(), day))
}

export const isThisMonth = (dateValue) => dateValue.slice(0, 7) === getToday().slice(0, 7)

export const formatDate = (dateValue) =>
  new Date(`${dateValue}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

export const formatMoney = (amount) =>
  `${amount.toLocaleString('uk-UA', { maximumFractionDigits: 2 })} ₴`

export const formatCountdown = (milliseconds) => {
  const seconds = Math.max(0, Math.ceil(milliseconds / 1000))
  return `${Math.floor(seconds / 60)}:${pad(seconds % 60)}`
}
