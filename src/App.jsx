import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const canvasRef = useRef(null)
  const imagesRef = useRef([])
  const lenisRef = useRef(null)
  const [slideIndex, setSlideIndex] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const frameCount = 75

  useEffect(() => {
    if (menuOpen) {
      lenisRef.current?.stop()
    } else {
      lenisRef.current?.start()
    }
  }, [menuOpen])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    canvas.width = 1920
    canvas.height = 1080

    const images = []
    let loaded = 0

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image()
      const num = String(i).padStart(3, '0')
      img.src = `/assets/frames/ezgif-frame-${num}.jpg`
      img.onload = () => {
        loaded++
        if (loaded === 1) drawFrame(1)
      }
      images.push(img)
    }
    imagesRef.current = images

    function drawFrame(index) {
      const img = imagesRef.current[index - 1]
      if (img) ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    }

    const lenis = new Lenis()
    lenisRef.current = lenis

    lenis.on('scroll', ({ progress: p }) => {
      ScrollTrigger.update()
      const frameIndex = Math.min(Math.floor(p * frameCount), frameCount - 1)
      drawFrame(frameIndex + 1)
    })

    function raf(time) {
      lenis.raf(time)
      ScrollTrigger.update()
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
    drawFrame(1)

    return () => lenis.destroy()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % 3)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-heading', {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out',
      })

      gsap.from('.fade-up', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.fade-up', start: 'top 85%' },
      })

      gsap.from('.card-stagger', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.card-stagger', start: 'top 85%' },
      })

      gsap.from('.card-stagger-4', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.card-stagger-4', start: 'top 85%' },
      })

      gsap.from('.step-card', {
        y: 50,
        opacity: 0,
        scale: 0.95,
        duration: 0.9,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.step-card', start: 'top 80%' },
      })

      gsap.from('.cert-card', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.cert-card', start: 'top 85%' },
      })

      gsap.from('.cta-image', {
        x: -80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-image', start: 'top 80%' },
      })

      gsap.from('.cta-text', {
        x: 80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-text', start: 'top 80%' },
      })

      gsap.from('.footer-link', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.04,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.footer-link', start: 'top 90%' },
      })
    })

    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [])

  return (
  <>
  <div id="main">
  <div id='hero' className="relative">
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-screen object-cover"
      />
      <div className="fixed bottom-0 left-0 w-full h-1/3 pointer-events-none z-10 bg-gradient-to-b from-transparent to-[#0D0D0D]/40" />
      <div className="fixed top-1/2 -translate-y-1/2 left-8 z-20 flex flex-col gap-4 text-[#0D0D0D] text-sm">
        <span className="tracking-widest rotate-180 [writing-mode:vertical-lr]">SCROLL</span>
        <span className="w-px h-20 bg-[#0D0D0D]/30 mx-auto" />
      </div>
      <div className="fixed top-1/2 -translate-y-1/2 right-12 z-20 text-[#0D0D0D] text-right max-w-[200px]">
        <p className="text-sm leading-relaxed">
          We deliver cinematic experiences with zero compromise on performance.
        </p>
      </div>
      <div className="fixed bottom-20 right-12 z-20 flex flex-col gap-3 items-end">
        <button className="bg-[#0D0D0D] text-white text-sm px-6 py-3 w-44 hover:bg-[#0D0D0D]/80 transition cursor-pointer text-center">
          Explore Projects
        </button>
        <button className="text-[#0D0D0D] text-sm px-6 py-3 w-44 border border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white transition text-center cursor-pointer">
          Request demo
        </button>
      </div>
      <nav className="fixed top-0 left-0 w-full z-20 flex items-center justify-between px-8 py-6">
        <button onClick={() => setMenuOpen(!menuOpen)} className="relative z-30 flex flex-col gap-1.5 cursor-pointer">
          <span className={`block w-6 h-0.5 bg-[#0D0D0D] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#0D0D0D] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#0D0D0D] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
        <span className="text-[#0D0D0D] text-xl font-semibold tracking-widest">NRAZ</span>
        <button className="text-[#0D0D0D] text-sm px-5 py-2 border border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white transition cursor-pointer">
          Request demo
        </button>
      </nav>

      <div className={`fixed inset-0 z-25 bg-[#0D0D0D] flex flex-col items-center justify-center transition-all duration-500 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <nav className="flex flex-col items-center gap-8">
          {['Home', 'Features', 'Products', 'About', 'Contact'].map((item, i) => (
            <a key={item} href="#" className={`text-white text-3xl font-bold tracking-tighter hover:text-[#E5E5E5] transition cursor-pointer ${menuOpen ? 'translate-y-0' : 'translate-y-4'}`}
               style={{ transitionDelay: `${i * 80}ms` }}>
              {item}
            </a>
          ))}
        </nav>
        <button className="mt-12 text-[#0D0D0D] text-sm px-8 py-3 rounded-full bg-white hover:bg-[#E5E5E5] transition cursor-pointer">
          Request demo
        </button>
      </div>

      <div className="fixed top-28 left-8 z-20 max-w-[260px]">
        <p className="text-[#0D0D0D] text-sm leading-relaxed">
          Turn any moment into an immersive viewing experience.
        </p>
        <button className="mt-4 text-[#0D0D0D] text-xs px-5 py-2 rounded-full border border-[#0D0D0D] backdrop-blur-md bg-white/20 hover:bg-white/40 transition cursor-pointer">
          True Growth
        </button>
      </div>

      <div className="fixed bottom-12 left-8 z-20">
        <div className="w-48 h-48 bg-[#E5E5E5] border border-[#0D0D0D]/20 overflow-hidden relative">
          <img
            src={`https://picsum.photos/seed/slide0/400/400`}
            alt="slide 1"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${slideIndex === 0 ? 'opacity-100' : 'opacity-0'}`}
          />
          <img
            src={`https://picsum.photos/seed/slide1/400/400`}
            alt="slide 2"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${slideIndex === 1 ? 'opacity-100' : 'opacity-0'}`}
          />
          <img
            src={`https://picsum.photos/seed/slide2/400/400`}
            alt="slide 3"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${slideIndex === 2 ? 'opacity-100' : 'opacity-0'}`}
          />
        </div>
        <div className="flex items-center gap-3 mt-3">
          <span className="text-[#0D0D0D] text-[10px] tracking-widest font-mono">
            {String(slideIndex + 1).padStart(2, '0')}
          </span>
          <input
            type="range"
            min="0"
            max="2"
            value={slideIndex}
            onInput={(e) => setSlideIndex(Number(e.target.value))}
            className="w-24 h-px appearance-none bg-[#0D0D0D]/30 cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-2.5 [&::-webkit-slider-thumb]:h-2.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#0D0D0D]"
          />
          <span className="text-[#0D0D0D] text-[10px] tracking-widest font-mono">03</span>
        </div>
      </div>

      <div className="relative z-10 h-[500vh]" />
      <div className="relative z-10 h-screen flex flex-col items-center justify-end pb-16">
        <h1 className="text-transparent bg-clip-text bg-gradient-to-b from-white to-[#E5E5E5] text-7xl md:text-8xl font-bold tracking-tighter leading-none hero-heading">
          BIG SCREEN
        </h1>
        <h2 className="text-transparent bg-clip-text bg-gradient-to-b from-white to-[#E5E5E5] text-7xl md:text-8xl font-bold tracking-tighter leading-none hero-heading">
          ZERO BULK
        </h2>
      </div>
    </div>

    <section className="relative z-30 min-h-screen bg-[#0D0D0D] flex flex-col items-center justify-center px-6">
      <span className="text-[#0D0D0D] text-xs tracking-widest px-4 py-1.5 rounded-full bg-white fade-up">
        SMART CLASS FEATURE
      </span>
      <h2 className="text-white text-5xl md:text-6xl font-bold tracking-tighter mt-6 text-center fade-up">
        Technology in Every Layer
      </h2>
      <p className="text-[#E5E5E5] text-base md:text-lg mt-4 max-w-xl text-center leading-relaxed fade-up">
        From the display to the processor, every component is engineered for an uncompromised visual experience.
      </p>
      <img
        src="/assets/product.png"
        alt="product"
        className="mt-12 w-full max-w-lg object-contain fade-up"
      />

      <div className="mt-24 w-full max-w-5xl mx-auto px-6 pb-24">
        <div className="flex flex-col items-start fade-up">
          <h3 className="text-white text-3xl md:text-4xl font-bold tracking-tighter">
            More Than Just Class
          </h3>
          <p className="text-[#E5E5E5] text-sm md:text-base mt-3 max-w-md">
            Engineered for those who demand the best in every detail.
          </p>
          <button className="mt-5 bg-white text-[#0D0D0D] text-sm font-medium px-6 py-2.5 rounded-full hover:bg-[#E5E5E5] transition cursor-pointer">
            Learn More
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 card-stagger-4">
          {[
            {
              title: "Crystal Display",
              desc: "Immersive OLED display with true-to-life colors and deep contrast.",
              icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              )
            },
            {
              title: "Spatial Audio",
              desc: "Cinematic soundscape with directional audio that moves with you.",
              icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 1a11 11 0 0 0-11 11c0 6 11 11 11 11s11-5 11-11A11 11 0 0 0 12 1z" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              )
            },
            {
              title: "All-Day Comfort",
              desc: "Ergonomic design with lightweight materials for extended wear.",
              icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 12h3l2-5 3 9 3-10 3 7 2-1h3" />
                </svg>
              )
            },
            {
              title: "Smart Connectivity",
              desc: "Seamless pairing across all your devices with ultra-low latency.",
              icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12.5a7.5 7.5 0 0 1 14 0" />
                  <path d="M8 12.5a4.5 4.5 0 0 1 8 0" />
                  <circle cx="12" cy="16" r="2" />
                </svg>
              )
            }
          ].map((card, i) => (
            <div key={i} className="bg-[#E5E5E5] rounded-lg p-6 hover:bg-white transition">
              <div className="text-[#0D0D0D] w-fit p-2.5 rounded-lg bg-white/80">
                {card.icon}
              </div>
              <h4 className="text-[#0D0D0D] text-base font-semibold mt-4">{card.title}</h4>
              <p className="text-[#0D0D0D]/70 text-sm mt-2 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="relative z-30 bg-[#0D0D0D] py-28 px-6 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center fade-up">
          <span className="text-[#0D0D0D] text-xs tracking-widest px-4 py-1.5 rounded-full bg-white">
            HOW IT WORKS
          </span>
          <h2 className="text-white text-4xl md:text-5xl font-bold tracking-tighter mt-5">
            Three Simple Steps
          </h2>
          <p className="text-[#E5E5E5] text-sm md:text-base mt-3 max-w-lg">
            From unboxing to experiencing — we made it effortless.
          </p>
        </div>

        <div className="relative mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 hidden md:block" />

          {[
            {
              step: "01",
              img: "https://picsum.photos/seed/how1/600/400",
              title: "Unbox & Connect",
              desc: "Pull it out, power on, and pair in seconds. No manuals needed."
            },
            {
              step: "02",
              img: "https://picsum.photos/seed/how2/600/400",
              title: "Customize Your View",
              desc: "Adjust fit, brightness, and audio profile to match your preference."
            },
            {
              step: "03",
              img: "https://picsum.photos/seed/how3/600/400",
              title: "Immerse Yourself",
              desc: "Dive into content that feels alive. Your personal cinema, anywhere."
            }
          ].map((item, i) => (
            <div key={i} className="relative flex flex-col items-center text-center step-card">
              <div className="absolute -top-3 z-10 w-8 h-8 rounded-full bg-white text-[#0D0D0D] text-xs font-bold flex items-center justify-center">
                {i + 1}
              </div>
              <div className="w-full aspect-[3/2] rounded-xl overflow-hidden border border-white/10 bg-white/5">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-white/20 text-5xl font-black tracking-tighter mt-4">
                {item.step}
              </span>
              <h3 className="text-white text-lg font-semibold -mt-3">{item.title}</h3>
              <p className="text-[#E5E5E5] text-sm mt-2 max-w-xs leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="relative z-30 bg-[#0D0D0D] py-28 px-6 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col items-center text-center fade-up">
          <span className="text-[#0D0D0D] text-xs tracking-widest px-4 py-1.5 rounded-full bg-white">
            TRUST & CERTIFICATION
          </span>
          <h2 className="text-white text-4xl md:text-5xl font-bold tracking-tighter mt-5">
            Built to the Highest Standards
          </h2>
          <p className="text-[#E5E5E5] text-sm md:text-base mt-3 max-w-lg">
            Certified for quality, security, and performance across global markets.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "ISO 9001", sub: "Quality Management" },
            { label: "CE", sub: "European Compliance" },
            { label: "FCC", sub: "US Standards" },
            { label: "RoHS", sub: "Environmental Safety" },
          ].map((cert, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 rounded-xl bg-white/5 border border-white/10 cert-card">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-white text-sm font-bold tracking-wider">
                {cert.label}
              </div>
              <span className="text-white text-sm font-semibold mt-3">{cert.label}</span>
              <span className="text-[#E5E5E5] text-xs mt-1">{cert.sub}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-20 h-20 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <div className="w-12 h-12 rounded-lg bg-white/10" />
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <button className="text-white text-sm px-8 py-3 border border-white/30 rounded-full hover:bg-white hover:text-[#0D0D0D] transition cursor-pointer">
            Download Performance
          </button>
        </div>
      </div>
    </section>


<div className='bg-black py-10 relative z-30'>
       <div className="max-w-5xl mx-auto bg-white rounded-4xl p-8 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 flex justify-center cta-image">
          <img
            src="/assets/product.png"
            alt="product"
            className="w-full max-w-sm object-contain"
          />
        </div>
        <div className="w-full md:w-1/2 flex flex-col items-start cta-text">
          <h2 className="text-[#0D0D0D] text-4xl md:text-5xl font-bold tracking-tighter leading-tight">
            Ready to Experience<br />the Future?
          </h2>
          <p className="text-[#0D0D0D]/60 text-sm md:text-base mt-4 max-w-md leading-relaxed">
            Join thousands who have already transformed their viewing experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <button className="bg-[#0D0D0D] text-white text-sm px-7 py-3 rounded-full hover:bg-[#0D0D0D]/80 transition cursor-pointer">
              Get Started
            </button>
            <button className="text-[#0D0D0D] text-sm px-7 py-3 rounded-full border border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white transition cursor-pointer">
              Schedule a Demo
            </button>
          </div>
        </div>
      </div>
    </div>

    <footer className="relative z-30 bg-[#0D0D0D] pt-20 pb-8 px-6 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <span className="text-white text-xl font-bold tracking-widest">NRAZ</span>
            <p className="text-[#E5E5E5]/50 text-sm mt-3 leading-relaxed max-w-xs">
              Redefining how you experience content — one frame at a time.
            </p>
          </div>
          <div>
            <h4 className="text-white text-xs font-semibold tracking-widest uppercase mb-4">Product</h4>
            <ul className="space-y-2.5">
              {['Overview', 'Features', 'Pricing', 'FAQ'].map((item) => (
                <li key={item} className="footer-link">
                  <a href="#" className="text-[#E5E5E5]/60 text-sm hover:text-white transition cursor-pointer">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white text-xs font-semibold tracking-widest uppercase mb-4">Company</h4>
            <ul className="space-y-2.5">
              {['About', 'Blog', 'Careers', 'Contact'].map((item) => (
                <li key={item} className="footer-link">
                  <a href="#" className="text-[#E5E5E5]/60 text-sm hover:text-white transition cursor-pointer">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white text-xs font-semibold tracking-widest uppercase mb-4">Connect</h4>
            <div className="flex gap-3">
              {['X', 'in', 'Ig', 'Yt'].map((item) => (
                <a key={item} href="#" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 text-xs hover:bg-white hover:text-[#0D0D0D] hover:border-white transition cursor-pointer footer-link">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#E5E5E5]/40 text-xs">
            &copy; 2026 NRAZ. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <a key={item} href="#" className="text-[#E5E5E5]/40 text-xs hover:text-white/60 transition cursor-pointer footer-link">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>

  </div>
  </>
  )
}

export default App
