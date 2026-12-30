import React, { createContext, useContext, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter, Routes, Route, Link, NavLink, useParams, useLocation } from 'react-router-dom'
import '@fontsource/hind-siliguri/400.css'
import '@fontsource/hind-siliguri/600.css'
import '@fontsource/hind-siliguri/700.css'
import { FaWhatsapp, FaFacebookF, FaYoutube, FaTiktok, FaMagnifyingGlass, FaPhone, FaEnvelope, FaBolt } from 'react-icons/fa6'
import { categories, contact, social, news, lead } from './data'
import { format, banglaDate } from './clock'
import logo from './assets/logo.png'
import './style.css'

const Lang = createContext()
const useLang = () => {
  const [en, setEn] = useContext(Lang)
  return { en, setEn, t: (bn, eng) => en ? eng : bn }
}
const icons = { whatsapp: FaWhatsapp, facebook: FaFacebookF, youtube: FaYoutube, tiktok: FaTiktok }

function Social({ round }) {
  const { t } = useLang()
  return <div className={round ? 'social round' : 'social'}>{social.map(([key, bn, eng, url]) => {
    const Icon = icons[key]
    return <a key={key} className={key} href={url} target="_blank" rel="noreferrer" aria-label={t(bn, eng)}><Icon />{!round && t(bn, eng)}</a>
  })}</div>
}

function TopBar() {
  const { en, setEn, t } = useLang()
  const [now, setNow] = useState(new Date())
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(id) }, [])
  const full = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
  return <div className="topbar"><div className="wrap">
    <div className="when">
      <b>{format(now, en ? 'en-US' : 'bn-BD', { hour: 'numeric', minute: '2-digit', second: '2-digit' })}</b>
      <span>{format(now, en ? 'en-GB' : 'bn-BD', full)} · {banglaDate(now, en)}</span>
      <span className="other">{format(now, en ? 'bn-BD' : 'en-GB', full)}</span>
    </div>
    <div className="tools"><Social round />
      <button className="lang" onClick={() => setEn(!en)} aria-label={t('ইংরেজিতে দেখুন', 'View in Bangla')}><span className={en ? '' : 'on'}>বাংলা</span><span className={en ? 'on' : ''}>English</span></button>
    </div>
  </div></div>
}

const Photo = ({ n, big }) => {
  const { t } = useLang()
  return <div className={big ? 'photo big' : 'photo'}>{n.video ? <i className="play" /> : big ? t('প্রধান খবরের ছবি', 'Main news photo') : t('ছবি', 'Photo')}</div>
}
const Ad = ({ slot, size = '' }) => {
  const { t } = useLang()
  return <a className={'ad ' + size} href={'tel:' + contact.phones[0]}>{t(`${['১','২','৩','৪'][slot - 1]} নম্বর স্পন্সর`, `Sponsor ${slot}`)}</a>
}
function List({ items, two }) {
  const { t } = useLang()
  if (!items.length) return <div className="empty">{t('এখনো কোনো খবর আপলোড করা হয়নি', 'No news has been uploaded yet')}</div>
  return <div className={two ? 'list two' : 'list'}>{items.map(n =>
    <Link className="item" key={n.id} to={'/news/' + n.id}><Photo n={n} /><div><h3>{t(n.title, n.titleEn)}</h3><small>{t('১০ মিনিট আগে', '10 minutes ago')}</small></div></Link>)}</div>
}
function Office() {
  const { t } = useLang()
  return <div className="office">
    <p><span>{t('সম্পাদক ও প্রকাশক', 'Editor & Publisher')}</span><b>{t('মোঃ মাহফুজ পাটওয়ারী', 'Md. Mahfuj Patwary')}</b></p>
    <p><span>{t('সিনিয়র সহ সম্পাদক', 'Senior Assistant Editor')}</span><b>{t('স্বপ্নীল চৌধুরী জাবেদ', 'Shopnil Chowdhury Javed')}</b></p>
    <p><span>{t('অফিস', 'Office')}</span><b>{t('পাট বাজার, রামগঞ্জ, লক্ষ্মীপুর', 'Pat Bazar, Ramganj, Lakshmipur')}</b></p>
  </div>
}
const youtubeId = url => url?.match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/)?.[1]
const catName = (slug, en) => categories.find(c => c[0] === slug)?.[en ? 2 : 1]
const Title = ({ children }) => <h2>{children}</h2>

function Home() {
  const { t, en } = useLang()
  return <>
    <div className="cols">
      <section>
        <Link to="/news/lead" className="lead"><Photo n={lead} big /><h1>{t(lead.title, lead.titleEn)}</h1><small>{catName(lead.category, en)}</small></Link>
        <Title>{t('সর্বশেষ খবর', 'Latest News')}</Title><List two items={news.slice(0, 6)} />
      </section>
      <aside><Ad slot={2} size="tall" /><Title>{t('ভিডিও', 'Videos')}</Title><List items={news.filter(n => n.video)} /><Ad slot={3} /></aside>
    </div>
    <Ad slot={4} />
    <div className="blocks">{categories.slice(0, 5).map(([slug, bn, eng]) => <section key={slug}>
      <Title><Link to={'/category/' + slug}>{t(bn, eng)}</Link></Title><List items={news.filter(n => n.category === slug)} />
    </section>)}</div>
  </>
}
function Category() {
  const { slug } = useParams()
  const { en } = useLang()
  if (!catName(slug)) return <NotFound />
  return <><Title>{catName(slug, en)}</Title><List two items={news.filter(n => n.category === slug)} /></>
}
function Article() {
  const { id } = useParams()
  const { t, en } = useLang()
  const [copied, setCopied] = useState(false)
  useEffect(() => { setCopied(false) }, [id])
  const n = id === 'lead' ? lead : news.find(x => x.id === id)
  if (!n) return <NotFound />
  const copy = () => navigator.clipboard?.writeText(location.href).then(() => setCopied(true))
  return <article><small>{catName(n.category, en)}</small><h1>{t(n.title, n.titleEn)}</h1>{youtubeId(n.youtube) ? <iframe src={'https://www.youtube.com/embed/' + youtubeId(n.youtube)} title={n.title} allowFullScreen /> : <Photo n={n} big />}
    <p>{t('খবরের বিস্তারিত এখানে থাকবে।', 'The full story will appear here.')}</p>
    <button className="btn" onClick={copy}>{copied ? t('লিংক কপি হয়েছে', 'Link copied') : t('লিংক কপি করুন', 'Copy link')}</button>
    <a className="btn" href={'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(location.href)} target="_blank" rel="noreferrer">{t('ফেসবুকে শেয়ার', 'Share on Facebook')}</a>
    <Title>{t('আরও খবর', 'More News')}</Title><List two items={news.filter(x => x.category === n.category && x.id !== n.id)} />
  </article>
}
function Videos() { const { t } = useLang(); return <><Title>{t('ভিডিও', 'Videos')}</Title><List two items={news.filter(n => n.video)} /></> }
function Categories() {
  const { t } = useLang()
  return <><Title>{t('সব বিভাগ', 'All Categories')}</Title><div className="grid">{categories.map(([s, bn, eng]) => <Link key={s} to={'/category/' + s}>{t(bn, eng)}</Link>)}</div></>
}
function Search() {
  const { t } = useLang()
  const [q, setQ] = useState('')
  const found = news.filter(n => t(n.title, n.titleEn).toLowerCase().includes(q.trim().toLowerCase()))
  return <><Title>{t('খবর খুঁজুন', 'Search News')}</Title><input type="search" placeholder={t('এখানে লিখুন', 'Type here')} value={q} onChange={e => setQ(e.target.value)} />
    {q.trim() && <List two items={found} />}</>
}
function Contact() {
  const { t } = useLang()
  return <><Title>{t('যোগাযোগ', 'Contact')}</Title>
    <p>{t('ইমেইল', 'Email')}: <a href={'mailto:' + contact.email}>{contact.email}</a></p>
    {contact.phones.map(p => <p key={p}>{t('মোবাইল', 'Mobile')}: <a href={'tel:' + p}>{p}</a></p>)}<Office /><Social /></>
}
function About() {
  const { t } = useLang()
  return <><Title>{t('আমাদের সম্পর্কে', 'About Us')}</Title><p>{t('সত্য সমাচার রামগঞ্জ ও লক্ষ্মীপুরের একটি স্থানীয় সংবাদমাধ্যম।', 'Shotto Shomachar is a local news outlet of Ramganj and Lakshmipur.')}</p></>
}
function Privacy() {
  const { t } = useLang()
  return <><Title>{t('গোপনীয়তা নীতি', 'Privacy Policy')}</Title><p>{t('খবর পড়তে কোনো অ্যাকাউন্ট বা ব্যক্তিগত তথ্য দিতে হয় না।', 'No account or personal information is needed to read the news.')}</p></>
}
function NotFound() {
  const { t } = useLang()
  return <><div className="empty">{t('পাতাটি পাওয়া যায়নি', 'Page not found')}</div><Link className="btn" to="/">{t('প্রথম পাতায় যান', 'Go to home')}</Link></>
}

function Footer() {
  const { t } = useLang()
  return <footer>
    <div className="follow"><div className="wrap"><h4>{t('আমাদের সাথে যুক্ত থাকুন', 'Stay connected with us')}</h4><Social /></div></div>
    <div className="wrap">
      <div className="foot">
        <div><Link to="/" className="brand plate"><img src={logo} alt="" /><span><b>{t('সত্য', 'Shotto')}</b> {t('সমাচার', 'Shomachar')}</span></Link>
          <p>{t('রামগঞ্জ ও লক্ষ্মীপুরের স্থানীয় সংবাদমাধ্যম। এলাকার খবরের পাশাপাশি সারা দেশের খবর।', 'Local news of Ramganj and Lakshmipur, along with news from across the country.')}</p></div>
        <div><h4>{t('বিভাগ', 'Categories')}</h4><div className="two-links">{categories.map(([s, bn, eng]) => <Link key={s} to={'/category/' + s}>{t(bn, eng)}</Link>)}</div></div>
        <div><h4>{t('প্রয়োজনীয় লিংক', 'Useful Links')}</h4><Link to="/about">{t('আমাদের সম্পর্কে', 'About Us')}</Link><Link to="/contact">{t('যোগাযোগ করুন', 'Contact Us')}</Link><Link to="/privacy">{t('গোপনীয়তা নীতি', 'Privacy Policy')}</Link></div>
        <div><h4>{t('যোগাযোগ', 'Contact')}</h4>{contact.phones.map(p => <a key={p} href={'tel:' + p}><FaPhone /> {p}</a>)}<a href={'mailto:' + contact.email}><FaEnvelope /> {contact.email}</a></div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {t('সত্য সমাচার। সর্বস্বত্ব সংরক্ষিত।', 'Shotto Shomachar. All rights reserved.')}</p>
      <Office />
    </div>
  </footer>
}

function App() {
  const { pathname } = useLocation()
  const { t, en } = useLang()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useEffect(() => { document.documentElement.lang = en ? 'en' : 'bn'; document.title = t('সত্য সমাচার', 'Shotto Shomachar') }, [en])
  return <>
    <TopBar />
    <header className="wrap"><Link to="/" className="brand"><img src={logo} alt="" /><span><b>{t('সত্য', 'Shotto')}</b> {t('সমাচার', 'Shomachar')}</span></Link></header>
    <nav className="cats"><div className="wrap"><NavLink to="/" end>{t('সর্বশেষ', 'Latest')}</NavLink>{categories.map(([s, bn, eng]) => <NavLink key={s} to={'/category/' + s}>{t(bn, eng)}</NavLink>)}<NavLink to="/videos">{t('ভিডিও', 'Videos')}</NavLink><NavLink to="/search" aria-label={t('খুঁজুন', 'Search')}><FaMagnifyingGlass /></NavLink></div></nav>
    <main className="wrap"><Ad slot={1} size="top" />
      <Routes>
        <Route path="/" element={<Home />} /><Route path="/category/:slug" element={<Category />} />
        <Route path="/news/:id" element={<Article />} /><Route path="/videos" element={<Videos />} />
        <Route path="/categories" element={<Categories />} /><Route path="/search" element={<Search />} />
        <Route path="/contact" element={<Contact />} /><Route path="/about" element={<About />} />
        <Route path="/privacy" element={<Privacy />} /><Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
    <div className="ticker"><strong><FaBolt /> {t('শিরোনাম', 'Headlines')}</strong><div><p>{news.slice(0, 5).map(n => <Link key={n.id} to={'/news/' + n.id}>● {t(n.title, n.titleEn)}</Link>)}</p></div></div>
    <nav className="bottom"><NavLink to="/" end>{t('হোম', 'Home')}</NavLink><NavLink to="/categories">{t('বিভাগ', 'Categories')}</NavLink><NavLink to="/videos">{t('ভিডিও', 'Videos')}</NavLink><NavLink to="/search">{t('খুঁজুন', 'Search')}</NavLink></nav>
  </>
}

function Root() {
  const [en, setEn] = useState(() => { try { return localStorage.getItem('lang') === 'en' } catch { return false } })
  useEffect(() => { try { localStorage.setItem('lang', en ? 'en' : 'bn') } catch {} }, [en])
  const Router = location.protocol === 'file:' ? HashRouter : BrowserRouter
  return <Lang.Provider value={[en, setEn]}><Router><App /></Router></Lang.Provider>
}
createRoot(document.getElementById('root')).render(<Root />)
