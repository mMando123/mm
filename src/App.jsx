import { useState, useEffect, useRef } from 'react'
import { Star, Phone, MapPin, ChevronLeft, ChevronRight, Menu, X, Clock, Calendar, Users, ArrowLeft, Activity } from 'lucide-react'

/* ==========================================================
   DATA
========================================================== */
const services = [
  { icon: '🩺', title: 'الطب العام', desc: 'فحوصات شاملة وتشخيص دقيق مع أحدث التقنيات الطبية لرعاية صحتك اليومية', link: '#' },
  { icon: '🧴', title: 'الجلدية والتجميل', desc: 'علاجات متقدمة للبشرة والشعر مع أفضل تقنيات التجميل غير الجراحية', link: '#' },
  { icon: '🦷', title: 'طب الأسنان', desc: 'عناية متكاملة بصحة الفم والأسنان من التنظيف حتى التجميل', link: '#' },
  { icon: '💆', title: 'الصحة النفسية', desc: 'جلسات استشارية مع أخصائيين معتمدين في بيئة آمنة وسرية', link: '#' },
  { icon: '🍎', title: 'التغذية العلاجية', desc: 'برامج غذائية مخصصة لاحتياجاتك مع متابعة دورية من خبراء التغذية', link: '#' },
  { icon: '🤰', title: 'صحة المرأة', desc: 'رعاية متخصصة للمرأة في جميع المراحل من الحمل إلى ما بعد الولادة', link: '#' },
]

const doctors = [
  { name: 'د. أحمد الفيصل', specialty: 'الطب العام', years: '١٥ سنة خبرة', rating: 4.9, img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&q=80' },
  { name: 'د. نورة الشمري', specialty: 'الجلدية والتجميل', years: '١٢ سنة خبرة', rating: 4.8, img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&q=80' },
  { name: 'د. خالد العبدالله', specialty: 'طب الأسنان', years: '١٠ سنوات خبرة', rating: 4.9, img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&q=80' },
  { name: 'د. ريم الحسن', specialty: 'التغذية العلاجية', years: '٨ سنوات خبرة', rating: 4.7, img: 'https://images.unsplash.com/photo-1594824476967-48c8b964f137?w=400&h=400&fit=crop&q=80' },
]

const testimonialData = [
  { name: 'أم فهد', stars: 5, text: 'تجربة ممتازة مع د. أحمد! اهتمام حقيقي بالمريض وتشخيص دقيق. أنصح الجميع بزيارة مركز نبض.', date: 'مارس ٢٠٢٥' },
  { name: 'سعود الدوسري', stars: 5, text: 'أفضل عيادة أسنان زرتها. د. خالد محترف جداً والفريق كله ودود. شكراً نبض!', date: 'فبراير ٢٠٢٥' },
  { name: 'هدى العمري', stars: 4, text: 'برنامج التغذية مع د. ريم غيّر حياتي. نتائج ملموسة خلال شهرين فقط. بيئة مريحة ومحفزة.', date: 'يناير ٢٠٢٥' },
]

const blogPosts = [
  { title: '١٠ نصائح لتقوية مناعتك في الشتاء', excerpt: 'تعرّف على أهم العادات الصحية التي تساعدك في تقوية جهازك المناعي والحفاظ على صحتك خلال فصل الشتاء.', category: 'صحة عامة', img: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=600&q=80' },
  { title: 'أحدث تقنيات العناية بالبشرة', excerpt: 'اكتشف أحدث العلاجات والتقنيات المتطورة في عالم العناية بالبشرة وكيف يمكن أن تحسّن من مظهرك.', category: 'جلدية', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80' },
  { title: 'صحة الفم: دليلك الشامل', excerpt: 'كل ما تحتاج معرفته عن العناية بصحة الفم والأسنان، من العادات اليومية إلى العلاجات المتقدمة.', category: 'أسنان', img: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80' },
]

const specialties = ['الطب العام', 'الجلدية والتجميل', 'طب الأسنان', 'الصحة النفسية', 'التغذية العلاجية', 'صحة المرأة']

/* ==========================================================
   SCROLL REVEAL HOOK
========================================================== */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('revealed')
      }),
      { threshold: 0.12 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

/* ==========================================================
   ANIMATED COUNTER HOOK
========================================================== */
function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    let start = 0
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [started, target, duration])

  return { count, ref }
}

/* ==========================================================
   NAVBAR
========================================================== */
function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { href: '#hero', label: 'الرئيسية' },
    { href: '#services', label: 'خدماتنا' },
    { href: '#doctors', label: 'أطباؤنا' },
    { href: '#blog', label: 'المدوّنة' },
    { href: '#booking', label: 'تواصل' },
  ]

  return (
    <nav
      id="navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-[72px]">
        {/* Logo (right in RTL) */}
        <div className="flex items-center gap-2 select-none">
          <div className="relative">
            <span className="text-coral text-2xl heartbeat inline-block">❤️</span>
            {/* Heartbeat line SVG */}
            <svg className="absolute -bottom-1 -left-3 w-10 h-3" viewBox="0 0 40 12">
              <path d="M0 6 L10 6 L15 2 L20 10 L25 2 L30 10 L35 6 L40 6" fill="none" stroke="#0B7E7E" strokeWidth="1.5" />
            </svg>
          </div>
          <h1 className="font-tajawal text-2xl font-bold text-teal-dark mr-1">نبض</h1>
        </div>

        {/* Center Nav */}
        <div className="hidden lg:flex items-center gap-7 font-tajawal font-medium text-[15px]">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-ink hover:text-teal transition-colors duration-300">
              {link.label}
            </a>
          ))}
        </div>

        {/* Left: Phone + CTA */}
        <div className="hidden lg:flex items-center gap-5">
          <a href="tel:920000000" className="flex items-center gap-2 text-subtle font-tajawal text-sm hover:text-teal transition-colors">
            <Phone size={16} />
            <span className="font-dm font-semibold">920-0000</span>
          </a>
          <a
            href="#booking"
            className="btn-coral bg-coral text-white px-6 py-2.5 rounded-full font-tajawal font-bold text-[14px] shadow-md"
          >
            احجز موعداً
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="lg:hidden text-ink" onClick={() => setOpen(!open)} aria-label="toggle menu">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-white ${
          open ? 'max-h-96 border-t border-border' : 'max-h-0'
        }`}
      >
        <div className="px-6 py-5 space-y-4 font-tajawal">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block text-ink hover:text-teal transition-colors">
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="block text-center btn-coral bg-coral text-white px-6 py-3 rounded-full font-bold"
          >
            احجز موعداً
          </a>
        </div>
      </div>
    </nav>
  )
}

/* ==========================================================
   HERO
========================================================== */
function Hero() {
  return (
    <section id="hero" className="min-h-screen pt-[72px] bg-ice relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center min-h-[calc(100vh-72px)]">
        {/* Text content (right in RTL = first child) */}
        <div className="w-full lg:w-1/2 px-6 lg:px-12 py-12 lg:py-0 relative z-10">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 bg-teal-light text-teal px-4 py-2 rounded-full font-tajawal text-sm font-bold mb-6">
              <span className="text-success">✅</span>
              معتمد من وزارة الصحة
            </span>
          </div>

          <div className="reveal reveal-delay-1">
            <h2 className="font-tajawal text-4xl sm:text-5xl lg:text-[58px] xl:text-[68px] leading-[1.15] text-teal-dark font-[800] mb-6">
              صحتك أمانة،
              <br />
              <span className="text-teal">ونحن نرعاها</span>
              <br />
              بكل احترافية
            </h2>
          </div>

          <div className="reveal reveal-delay-2">
            <p className="text-subtle text-lg lg:text-xl leading-relaxed mb-8 font-tajawal max-w-lg">
              أطباء متخصصون، تقنيات حديثة، ورعاية إنسانية في قلب الخدمة
            </p>
          </div>

          <div className="reveal reveal-delay-3 flex flex-wrap items-center gap-4 mb-8">
            <a
              href="#booking"
              className="btn-coral bg-coral text-white px-8 py-3.5 rounded-full font-tajawal font-bold text-base shadow-lg"
            >
              احجز موعدك الآن
            </a>
            <a
              href="#doctors"
              className="border-2 border-teal text-teal px-8 py-3 rounded-full font-tajawal font-bold text-base hover:bg-teal hover:text-white transition-all duration-300"
            >
              تعرف على أطبائنا
            </a>
          </div>

          <div className="reveal reveal-delay-4">
            <div className="flex items-center gap-2 text-subtle font-tajawal text-sm">
              <span className="relative flex h-3 w-3">
                <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-success"></span>
              </span>
              ⏰ مواعيد متاحة اليوم
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-[calc(100vh-72px)] relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1200&q=80)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-ice/30 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   SERVICES
========================================================== */
function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-ice">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="text-teal font-dm italic text-sm font-semibold tracking-wider uppercase">Our Services</span>
          <h2 className="font-tajawal text-4xl lg:text-[44px] text-teal-dark font-[800] mt-2">خدماتنا الطبية</h2>
          <div className="w-16 h-1 bg-teal rounded-full mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${(i % 3) + 1} service-card bg-white rounded-2xl p-7 border border-border cursor-pointer`}
            >
              <span className="text-4xl mb-4 block">{s.icon}</span>
              <h3 className="font-tajawal text-xl font-bold text-ink mb-2">{s.title}</h3>
              <p className="text-subtle font-tajawal text-[15px] leading-relaxed mb-4">{s.desc}</p>
              <a href={s.link} className="inline-flex items-center gap-1 text-teal font-tajawal font-bold text-sm hover:gap-2 transition-all duration-300">
                اعرف أكثر
                <ArrowLeft size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   DOCTORS
========================================================== */
function Doctors() {
  return (
    <section id="doctors" className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="text-teal font-dm italic text-sm font-semibold tracking-wider uppercase">Our Team</span>
          <h2 className="font-tajawal text-4xl lg:text-[44px] text-teal-dark font-[800] mt-2">فريق أطبائنا المتخصص</h2>
          <div className="w-16 h-1 bg-teal rounded-full mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((d, i) => (
            <div key={i} className={`reveal reveal-delay-${(i % 4) + 1} doctor-card bg-white rounded-2xl border border-border overflow-hidden text-center p-6`}>
              {/* Photo */}
              <div className="w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-teal/20">
                <img src={d.img} alt={d.name} className="w-full h-full object-cover" loading="lazy" />
              </div>

              <h3 className="font-tajawal text-lg font-bold text-ink">{d.name}</h3>
              <p className="text-teal font-tajawal font-medium text-sm mt-1">{d.specialty}</p>
              <p className="text-subtle font-tajawal text-xs mt-1">{d.years}</p>

              {/* Rating */}
              <div className="flex items-center justify-center gap-1 mt-3">
                <Star size={16} className="text-saffron" fill="#F4C430" />
                <span className="font-dm font-semibold text-ink text-sm">{d.rating}</span>
              </div>

              <a
                href="#booking"
                className="mt-4 inline-flex items-center gap-1 text-teal font-tajawal font-bold text-sm hover:text-teal-dark transition-colors"
              >
                احجز معه
                <ArrowLeft size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   STATS STRIP
========================================================== */
function StatsStrip() {
  const stats = [
    { target: 15000, label: 'مريض سعيد', suffix: '+' },
    { target: 20, label: 'طبيب متخصص', suffix: '' },
    { target: 8, label: 'تخصصات طبية', suffix: '' },
    { target: 97, label: 'معدل الرضا', suffix: '٪' },
  ]

  return (
    <section className="bg-teal py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {stats.map((s, i) => {
          const { count, ref } = useCountUp(s.target, 2500)
          const arabicNum = count.toLocaleString('ar-EG')
          return (
            <div key={i} ref={ref} className="reveal reveal-delay-1">
              <span className="font-dm text-4xl lg:text-5xl font-bold text-white italic">
                {arabicNum}{s.suffix}
              </span>
              <p className="text-white/80 font-tajawal font-medium text-base mt-2">{s.label}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* ==========================================================
   BOOKING
========================================================== */
function Booking() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '', phone: '', specialty: '', date: '', time: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setStep(1)
      setFormData({ name: '', phone: '', specialty: '', date: '', time: '' })
    }, 3000)
  }

  const times = ['٩:٠٠ ص', '٩:٣٠ ص', '١٠:٠٠ ص', '١٠:٣٠ ص', '١١:٠٠ ص', '١١:٣٠ ص', '١:٠٠ م', '١:٣٠ م', '٢:٠٠ م', '٣:٠٠ م', '٤:٠٠ م']
  const steps = [
    { num: 1, label: 'البيانات' },
    { num: 2, label: 'الموعد' },
    { num: 3, label: 'التأكيد' },
  ]

  return (
    <section id="booking" className="py-20 lg:py-28 bg-ice">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-12 reveal">
          <span className="text-teal font-dm italic text-sm font-semibold tracking-wider uppercase">Book Now</span>
          <h2 className="font-tajawal text-4xl lg:text-[44px] text-teal-dark font-[800] mt-2">احجز موعدك في ٣٠ ثانية</h2>
          <div className="w-16 h-1 bg-teal rounded-full mx-auto mt-4" />
        </div>

        {/* Steps indicator */}
        <div className="reveal reveal-delay-1 flex items-center justify-center gap-0 mb-10">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`step-circle w-10 h-10 rounded-full flex items-center justify-center font-dm font-bold text-sm border-2 ${
                  step >= s.num ? 'active border-teal' : 'border-border text-subtle bg-white'
                }`}>
                  {submitted && s.num === 3 ? '✓' : s.num}
                </div>
                <span className="text-xs font-tajawal mt-1.5 text-subtle">{s.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`step-line w-16 lg:w-24 h-0.5 mx-2 -mt-5 ${step > s.num ? 'active' : 'bg-border'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Form card */}
        <div className="reveal reveal-delay-2 bg-white rounded-3xl shadow-xl border-t-4 border-teal p-8 lg:p-10">
          {submitted ? (
            <div className="text-center py-10 slide-right">
              <span className="text-6xl mb-4 block">🎉</span>
              <h3 className="font-tajawal text-2xl font-bold text-teal mb-2">تم تأكيد الحجز!</h3>
              <p className="text-subtle font-tajawal">سنتواصل معك قريباً لتأكيد موعدك</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="space-y-5 slide-right">
                  <div>
                    <label className="block text-ink font-tajawal font-bold text-sm mb-2">الاسم الكامل</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="form-input w-full border-2 border-border rounded-xl px-4 py-3 font-tajawal text-ink placeholder:text-subtle/50"
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>
                  <div>
                    <label className="block text-ink font-tajawal font-bold text-sm mb-2">رقم الجوال</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="form-input w-full border-2 border-border rounded-xl px-4 py-3 font-tajawal text-ink placeholder:text-subtle/50"
                      placeholder="05XXXXXXXX"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="block text-ink font-tajawal font-bold text-sm mb-2">التخصص المطلوب</label>
                    <select
                      required
                      value={formData.specialty}
                      onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                      className="form-input w-full border-2 border-border rounded-xl px-4 py-3 font-tajawal text-ink appearance-none cursor-pointer"
                    >
                      <option value="">اختر التخصص</option>
                      {specialties.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (formData.name && formData.phone && formData.specialty) setStep(2)
                    }}
                    className="w-full bg-teal text-white py-3.5 rounded-xl font-tajawal font-bold text-base hover:bg-teal-dark transition-colors cursor-pointer"
                  >
                    التالي ←
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5 slide-right">
                  <div>
                    <label className="block text-ink font-tajawal font-bold text-sm mb-2">التاريخ</label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="form-input w-full border-2 border-border rounded-xl px-4 py-3 font-tajawal text-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-ink font-tajawal font-bold text-sm mb-2">الوقت المفضّل</label>
                    <select
                      required
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="form-input w-full border-2 border-border rounded-xl px-4 py-3 font-tajawal text-ink appearance-none cursor-pointer"
                    >
                      <option value="">اختر الوقت</option>
                      {times.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 border-2 border-border text-subtle py-3.5 rounded-xl font-tajawal font-bold hover:border-teal hover:text-teal transition-colors cursor-pointer"
                    >
                      → السابق
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (formData.date && formData.time) setStep(3)
                      }}
                      className="flex-1 bg-teal text-white py-3.5 rounded-xl font-tajawal font-bold hover:bg-teal-dark transition-colors cursor-pointer"
                    >
                      التالي ←
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5 slide-right">
                  <div className="bg-teal-light rounded-xl p-5 space-y-3 font-tajawal">
                    <h4 className="font-bold text-teal-dark text-lg mb-3">ملخص الحجز</h4>
                    <div className="flex justify-between text-sm">
                      <span className="text-subtle">الاسم:</span>
                      <span className="text-ink font-medium">{formData.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-subtle">الجوال:</span>
                      <span className="text-ink font-medium font-dm" dir="ltr">{formData.phone}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-subtle">التخصص:</span>
                      <span className="text-ink font-medium">{formData.specialty}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-subtle">التاريخ:</span>
                      <span className="text-ink font-medium font-dm">{formData.date}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-subtle">الوقت:</span>
                      <span className="text-ink font-medium">{formData.time}</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex-1 border-2 border-border text-subtle py-3.5 rounded-xl font-tajawal font-bold hover:border-teal hover:text-teal transition-colors cursor-pointer"
                    >
                      → تعديل
                    </button>
                    <button
                      type="submit"
                      className="flex-1 btn-coral bg-coral text-white py-3.5 rounded-xl font-tajawal font-bold text-base shadow-lg cursor-pointer"
                    >
                      تأكيد الحجز ✓
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   TESTIMONIALS
========================================================== */
function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-teal-light">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <span className="text-teal font-dm italic text-sm font-semibold tracking-wider uppercase">Reviews</span>
          <h2 className="font-tajawal text-4xl lg:text-[44px] text-teal-dark font-[800] mt-2">ماذا يقول مرضانا</h2>
          <div className="w-16 h-1 bg-teal rounded-full mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialData.map((t, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl p-7 border border-border shadow-sm hover:shadow-md transition-shadow duration-300`}>
              {/* Avatar */}
              <div className="w-14 h-14 rounded-full bg-teal/10 flex items-center justify-center mb-4">
                <span className="font-tajawal font-bold text-teal text-lg">{t.name.charAt(0)}</span>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={16} className={j < t.stars ? 'text-yellow-400' : 'text-border'} fill={j < t.stars ? '#facc15' : 'transparent'} />
                ))}
              </div>

              <p className="text-ink font-tajawal text-[15px] leading-relaxed italic mb-4">"{t.text}"</p>

              <div>
                <h4 className="font-tajawal font-bold text-ink text-sm">{t.name}</h4>
                <p className="text-subtle font-tajawal text-xs">{t.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   BLOG
========================================================== */
function Blog() {
  return (
    <section id="blog" className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <span className="text-teal font-dm italic text-sm font-semibold tracking-wider uppercase">Blog</span>
          <h2 className="font-tajawal text-4xl lg:text-[44px] text-teal-dark font-[800] mt-2">مقالات صحية</h2>
          <div className="w-16 h-1 bg-teal rounded-full mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1} blog-card bg-white rounded-2xl border border-border overflow-hidden cursor-pointer`}>
              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={post.img}
                  alt={post.title}
                  className="blog-img w-full h-full object-cover transition-all duration-500"
                  loading="lazy"
                />
              </div>

              <div className="p-6">
                <span className="inline-block bg-teal-light text-teal px-3 py-1 rounded-full font-tajawal text-xs font-bold mb-3">
                  {post.category}
                </span>
                <h3 className="font-tajawal text-lg font-bold text-ink mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-subtle font-tajawal text-sm leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                <a href="#" className="inline-flex items-center gap-1 text-teal font-tajawal font-bold text-sm hover:gap-2 transition-all duration-300">
                  اقرأ المزيد
                  <ArrowLeft size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================
   FOOTER
========================================================== */
function Footer() {
  return (
    <footer className="bg-teal-dark text-white/80 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-coral text-xl">❤️</span>
              <h3 className="font-tajawal text-xl text-white font-bold">نبض</h3>
            </div>
            <p className="font-tajawal text-white/50 text-sm leading-relaxed">
              مركز الرعاية الصحية المتكاملة. نهتم بصحتك وصحة عائلتك بأعلى معايير الجودة والاحترافية.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-tajawal text-white font-bold text-base mb-4">خدماتنا</h4>
            <div className="space-y-2 font-tajawal text-sm">
              <a href="#services" className="block text-white/50 hover:text-mint transition-colors">الطب العام</a>
              <a href="#services" className="block text-white/50 hover:text-mint transition-colors">الجلدية والتجميل</a>
              <a href="#services" className="block text-white/50 hover:text-mint transition-colors">طب الأسنان</a>
              <a href="#services" className="block text-white/50 hover:text-mint transition-colors">الصحة النفسية</a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-tajawal text-white font-bold text-base mb-4">روابط مفيدة</h4>
            <div className="space-y-2 font-tajawal text-sm">
              <a href="#doctors" className="block text-white/50 hover:text-mint transition-colors">أطباؤنا</a>
              <a href="#blog" className="block text-white/50 hover:text-mint transition-colors">المدوّنة</a>
              <a href="#booking" className="block text-white/50 hover:text-mint transition-colors">حجز موعد</a>
              <a href="#testimonials" className="block text-white/50 hover:text-mint transition-colors">آراء المرضى</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-tajawal text-white font-bold text-base mb-4">تواصل معنا</h4>
            <div className="space-y-3 font-tajawal text-sm">
              <a href="tel:920000000" className="flex items-center gap-2 bg-coral/20 text-coral px-4 py-2.5 rounded-xl font-bold hover:bg-coral/30 transition-colors">
                <Phone size={16} />
                <span className="font-dm">٩٢٠٠-XXXX</span>
              </a>
              <p className="text-white/50 flex items-center gap-2">
                <MapPin size={14} className="text-mint shrink-0" />
                الرياض، حي العليا
              </p>
              <p className="text-white/50 flex items-center gap-2">
                <Clock size={14} className="text-mint shrink-0" />
                الأحد - الخميس: ٩ص - ١٠م
              </p>
            </div>
            <div className="flex items-center gap-3 mt-4">
              {['𝕏', 'in', 'IG'].map((icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-mint text-xs font-bold hover:bg-mint/20 transition-colors">
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-tajawal text-white/30 text-sm">
            الترخيص رقم: XXXX | جميع الحقوق محفوظة © ٢٠٢٥ مركز نبض الطبي
          </p>
          <div className="flex items-center gap-3">
            <span className="bg-teal/40 text-mint text-xs font-tajawal px-3 py-1 rounded-full">🏥 معتمد</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ==========================================================
   MAIN APP
========================================================== */
export default function App() {
  useScrollReveal()

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Doctors />
      <StatsStrip />
      <Booking />
      <TestimonialsSection />
      <Blog />
      <Footer />
    </div>
  )
}
