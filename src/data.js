export const categories = [
  ['lakshmipur','লক্ষ্মীপুর','Lakshmipur'],['ramganj','রামগঞ্জ','Ramganj'],['raipur','রায়পুর','Raipur'],['ramgati','রামগতি','Ramgati'],
  ['kamalnagar','কমলনগর','Kamalnagar'],['country','সারাদেশ','Country'],['politics','রাজনীতি','Politics'],['sports','খেলা','Sports']
]
export const contact = { email: 'shottoshomachar@gmail.com', phones: ['01873765728','01999957274'] }
export const social = [
  ['whatsapp','হোয়াটসঅ্যাপ','WhatsApp','https://wa.me/8801873765728'],
  ['facebook','ফেসবুক','Facebook','https://www.facebook.com/shottoshomachar'],
  ['youtube','ইউটিউব','YouTube','https://www.youtube.com/@shottoshomachar'],
  ['tiktok','টিকটক','TikTok','https://www.tiktok.com/@shotto.shomachar']
]
const of = { ramganj:'রামগঞ্জের', lakshmipur:'লক্ষ্মীপুরের', country:'সারাদেশের', politics:'রাজনীতির', sports:'খেলার', raipur:'রায়পুরের', ramgati:'রামগতির', kamalnagar:'কমলনগরের' }
// ব্যাক এন্ড যুক্ত হলে এই তালিকা সার্ভার থেকে আসবে
export const news = [0, 1].flatMap(r => categories.map(([slug, , en], i) => {
  const video = r === 1 && i < 3
  return { id: `${slug}-${r + 1}`, category: slug, video,
    title: `${video ? 'ভিডিও' : of[slug]} খবরের শিরোনাম এখানে থাকবে`,
    titleEn: `${video ? 'Video' : en} news headline will appear here` }
}))
export const lead = { id: 'lead', category: 'ramganj', title: 'আজকের সবচেয়ে বড় খবরের শিরোনাম এখানে বড় অক্ষরে থাকবে', titleEn: "Today's biggest headline will appear here in large letters" }
