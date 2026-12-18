import { useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, ChevronLeft, ChevronRight, Gauge, Zap, Fuel, CarFront, MapPin, Phone, CalendarDays, Check, Play, SlidersHorizontal } from 'lucide-react'

const cars = [
  { name:'ONIX', type:'SEDAN', price:'199 900 000', power:'132 hp', engine:'1.2 Turbo', image:'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85', tag:'ENG OMMABOP' },
  { name:'TRACKER', type:'SUV', price:'224 қә900 000', power:'132 hp', engine:'1.2 Turbo', image:'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85', tag:'YANGI AVLOD' },
  { name:'MALIBU XL', type:'SEDAN', price:'375 000 000', power:'236 hp', engine:'2.0 Turbo', image:'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85', tag:'PREMIUM' },
  { name:'TAHOE', type:'FULL-SIZE SUV', price:'1 050 000 000', power:'355 hp', engine:'5.3 V8', image:'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85', tag:'FLAGMAN' }
]
const nav = ['MODELLAR','IMKONIYATLAR','AVTOSALON','ALOQA']

function App() {
  const [active, setActive] = useState(0)
  const [menu, setMenu] = useState(false)
  const [color, setColor] = useState('#d71920')
  const [modal, setModal] = useState(false)
  const [sent, setSent] = useState(false)
  const selected = cars[active]
  const colors = ['#d71920','#101010','#e8e8e8','#52636b','#163d32']

  const next = () => setActive(v => (v + 1) % cars.length)
  const prev = () => setActive(v => (v - 1 + cars.length) % cars.length)
  const submit = e => { e.preventDefault(); setSent(true) }

  return <main>
    <div className="topline"><span>CHEVROLET OFFICIAL STYLE EXPERIENCE</span><span>O‘ZBEKISTON <i>●</i> 2026</span></div>
    <header className="header">
      <a className="brand" href="#"><span className="bowtie">✦</span><span>CHEVROLET<small>FIND NEW ROADS</small></span></a>
      <nav>{nav.map((n,i)=><a key={n} href={['#models','#experience','#showroom','#contact'][i]}>{n}</a>)}</nav>
      <button className="header-cta" onClick={()=>setModal(true)}>TEST DRIVE <ArrowUpRight size={15}/></button>
      <button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X/>:<Menu/>}</button>
    </header>
    {menu && <div className="mobile-nav">{nav.map((n,i)=><a onClick={()=>setMenu(false)} href={['#models','#experience','#showroom','#contact'][i]}>{n}</a>)}</div>}

    <section className="hero" id="showroom">
      <div className="hero-bg"></div><div className="hero-grid"></div>
      <div className="hero-copy">
        <div className="eyebrow"><span></span> HARAKAT — BU YANGI BOSQICH</div>
        <h1>YO‘LNI<br/><em>HIS QIL.</em></h1>
        <p>Har bir burilishda yangi imkoniyat. O‘zingizga mos Chevrolet avtomobilini kashf eting.</p>
        <div className="hero-actions"><a className="primary-btn" href="#models">MODELLARNI KO‘RISH <ArrowRight size={17}/></a><button className="play-btn" onClick={()=>document.querySelector('#experience').scrollIntoView({behavior:'smooth'})}><span><Play size={14} fill="currentColor"/></span> TAJRIBANI BOSHLASH</button></div>
      </div>
      <div className="hero-car-wrap">
        <div className="hero-orbit"></div>
        <img className="hero-car" src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1800&q=90" alt="Sport uslubidagi avtomobil"/>
        <div className="car-caption"><span>01 / 04</span><b>THE NEXT<br/>GENERATION</b></div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE <ArrowDown size={14}/></span><span>DESIGNED FOR YOUR DRIVE</span><span>01 — 04</span></div>
      <div className="hero-vertical">CHEVROLET • MOVE FORWARD • CHEVROLET •</div>
    </section>

    <section className="ticker"><div>DISCOVER MORE <b>✳</b> DRIVE YOUR FUTURE <b>✳</b> FIND NEW ROADS <b>✳</b> DISCOVER MORE <b>✳</b> DRIVE YOUR FUTURE</div></section>

    <section className="models section" id="models">
      <div className="section-head"><div><div className="eyebrow"><span/> MODEL LINEUP / 2026</div><h2>O‘ZINGIZNIKINI<br/><em>TANLANG.</em></h2></div><p>Har bir xarakter uchun o‘ziga xos avtomobil. Modellar bilan tanishing va keyingi manzilingizni belgilang.</p></div>
      <div className="model-stage">
        <div className="model-image"><img src={selected.image} alt={selected.name}/><span className="model-index">0{active+1} / 04</span><span className="model-tag">{selected.tag}</span></div>
        <div className="model-info"><span className="eyebrow">CHEVROLET / {selected.type}</span><h3>{selected.name}</h3><div className="specs"><div><Gauge/><b>{selected.power}</b><small>QUVVAT</small></div><div><Zap/><b>{selected.engine}</b><small>Dvigatel</small></div><div><Fuel/><b>AVTO</b><small>UZATMA</small></div></div><div className="price-label">BOSHLANG‘ICH NARX</div><div className="price">{selected.price} <small>SO‘M*</small></div><div className="model-actions"><button className="primary-btn" onClick={()=>setModal(true)}>TEST DRIVE <ArrowUpRight size={16}/></button><button className="round-btn" onClick={prev}><ChevronLeft/></button><button className="round-btn" onClick={next}><ChevronRight/></button></div><div className="model-dots">{cars.map((c,i)=><button aria-label={c.name} className={active===i?'active':''} onClick={()=>setActive(i)} />)}</div></div>
      </div>
      <div className="model-foot"><span>*Narxlar ma’lumot uchun keltirilgan. Rasmiy dilerda aniqlashtiring.</span><a href="#contact">BARCHA MODELLAR <ArrowUpRight size={14}/></a></div>
    </section>

    <section className="experience" id="experience">
      <div className="experience-image"><img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1800&q=85" alt="Avtomobil dizayni"/><div className="image-stamp">DESIGN<br/>IN MOTION</div></div>
      <div className="experience-copy"><div className="eyebrow"><span/> THE CHEVROLET EXPERIENCE</div><h2>BU FAQAT<br/>AVTOMOBIL<br/><em>EMAS.</em></h2><p>Bu — erkinlik, ishonch va har kuni yangi yo‘llarni kashf etish imkoniyati. Texnologiya va dizayn uyg‘unligi har bir safarni unutilmas qiladi.</p><a className="text-link" href="#contact">BATAFSIL MA’LUMOT <ArrowRight size={16}/></a></div>
    </section>

    <section className="config section">
      <div className="section-head"><div><div className="eyebrow"><span/> MAKE IT YOURS</div><h2>O‘Z USLUBINGIZNI<br/><em>YARATING.</em></h2></div><p>Rang tanlang. O‘zingizga mos ko‘rinishni tasavvur qiling. Sizning avtomobilingiz — sizning qoidalaringiz.</p></div>
      <div className="config-panel"><div className="config-visual"><div className="config-glow" style={{background:color}}/><img src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1400&q=85" alt="Avtomobil konfiguratsiyasi" style={{filter:'saturate(0.8)'}}/><span>VISUAL COLOR PREVIEW</span></div><div className="config-controls"><span className="eyebrow">01 / EXTERIOR</span><h3>RANGNI<br/>TANLANG.</h3><p>Avtomobilingiz uchun o‘zingiz yoqtirgan rangni belgilang.</p><div className="swatches">{colors.map(c=><button aria-label={'Rang '+c} onClick={()=>setColor(c)} className={color===c?'chosen':''} style={{background:c}}/>)}</div><div className="selected-color"><span style={{background:color}}/> CUSTOM COLOR <b>{color.toUpperCase()}</b></div><button className="primary-btn" onClick={()=>setModal(true)}>MASLAHAT OLISH <ArrowRight size={16}/></button><small className="disclaimer">*Bu rang tanlash demo interfeysi. Yakuniy ranglar model va komplektatsiyaga bog‘liq.</small></div></div>
    </section>

    <section className="stats"><div><b>100%</b><span>SIZNING TANLOVINGIZ</span></div><div><b>360°</b><span>YANGI QARASH</span></div><div><b>01</b><span>YANGI SAYOHAT</span></div><div className="stats-cta"><span>KEYINGI MANZILGA TAYYORMISIZ?</span><a href="#contact">BOSHLASH <ArrowUpRight/></a></div></section>

    <section className="contact section" id="contact"><div className="contact-copy"><div className="eyebrow"><span/> YOUR NEXT CHAPTER</div><h2>YO‘LINGIZ<br/><em>SHU YERDAN.</em></h2><p>Chevrolet avtomobillari haqida ma’lumot oling yoki test-drive uchun ariza qoldiring.</p><div className="contact-details"><span><Phone/> +998 XX XXX XX XX</span><span><MapPin/> O‘zbekiston</span><span><CalendarDays/> Dushanba — Shanba</span></div></div><div className="contact-card"><span className="eyebrow">GET IN TOUCH / 01</span><h3>BOG‘LANISH</h3><p>Mutaxassislarimiz siz bilan bog‘lanadi.</p><button className="primary-btn wide" onClick={()=>setModal(true)}>ARIZA QOLDIRISH <ArrowRight/></button><small>Hozircha demo: haqiqiy buyurtmalar serverga yuborilmaydi.</small></div></section>
    <footer><a className="brand" href="#"><span className="bowtie">✦</span><span>CHEVROLET<small>FIND NEW ROADS</small></span></a><span>© 2026 CHEVROLET SHOWROOM CONCEPT</span><a href="#showroom">YUQORIGA ↑</a></footer>

    {modal && <div className="modal-backdrop" onClick={()=>{setModal(false);setSent(false)}}><form className="modal" onSubmit={submit} onClick={e=>e.stopPropagation()}><button type="button" className="modal-close" onClick={()=>{setModal(false);setSent(false)}}><X/></button>{sent?<><div className="success-icon"><Check/></div><h3>RAHMAT!</h3><p>Demo arizangiz qabul qilindi. Haqiqiy yuborish uchun backend ulanishi kerak.</p><button type="button" className="primary-btn wide" onClick={()=>{setModal(false);setSent(false)}}>YOPISH</button></>:<><span className="eyebrow">TEST DRIVE / REQUEST</span><h3>TEST-DRIVE<br/>UCHUN ARIZA.</h3><input required placeholder="Ismingiz"/><input required type="tel" placeholder="Telefon raqamingiz"/><select defaultValue=""><option value="" disabled>Modelni tanlang</option>{cars.map(c=><option>{c.name}</option>)}</select><button className="primary-btn wide">YUBORISH <ArrowRight/></button><small>Demo forma. Hozircha ma’lumotlar saqlanmaydi.</small></>}</form></div>}
  </main>
}
export default App
