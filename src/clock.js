const zone = 'Asia/Dhaka'
export const format = (now, locale, options) => new Intl.DateTimeFormat(locale, { timeZone: zone, ...options }).format(now)
const bnMonths = ['বৈশাখ','জ্যৈষ্ঠ','আষাঢ়','শ্রাবণ','ভাদ্র','আশ্বিন','কার্তিক','অগ্রহায়ণ','পৌষ','মাঘ','ফাল্গুন','চৈত্র']
const enMonths = ['Boishakh','Joishtho','Asharh','Srabon','Bhadro','Ashwin','Kartik','Agrahayan','Poush','Magh','Falgun','Chaitra']
export function banglaDate(now, en) {
  const [y, m, d] = format(now, 'en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).split('-').map(Number)
  const today = Date.UTC(y, m - 1, d)
  const start = today >= Date.UTC(y, 3, 14) ? y : y - 1
  let day = Math.round((today - Date.UTC(start, 3, 14)) / 864e5)
  const next = start + 1
  const leap = (next % 4 === 0 && next % 100 !== 0) || next % 400 === 0
  const lengths = [31,31,31,31,31,31,30,30,30,30,leap ? 30 : 29,30]
  let i = 0
  while (day >= lengths[i]) day -= lengths[i++]
  const num = n => n.toLocaleString(en ? 'en-US' : 'bn-BD', { useGrouping: false })
  return `${num(day + 1)} ${(en ? enMonths : bnMonths)[i]} ${num(start - 593)}`
}
