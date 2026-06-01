"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20V10" />
        <path d="M12 20V4" />
        <path d="M6 20v-6" />
        <path d="M2 20h20" />
        <path d="M6 8l3-4 3 4" />
        <path d="M12 4l3 4" />
      </svg>
    ),
    title: "Rehberli Turlar",
    desc: "Profesyonel rehberler eşliğinde güvenli dağ yürüyüşleri ve kamp organizasyonları. Her seviyeye uygun rotalar.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="22" x2="4" y2="15" />
      </svg>
    ),
    title: "Ekipman Kiralama",
    desc: "Kaliteli çadır, uyku tulumu, baton, krampon ve kamp ekipmanlarını uygun fiyata kiralama imkanı.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: "Eğitim & Atölye",
    desc: "Harita okuma, doğada ilk yardım, kampçılık ve hayatta kalma eğitimleri. Doğayı bilerek keşfedin.",
  },
]

const cardFrom = [
  { x: -120, y: 30, rotate: -3, opacity: 0 },
  { y: 80, scale: 0.9, opacity: 0 },
  { x: 120, y: 30, rotate: 3, opacity: 0 },
]

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null!)
  const headingRef = useRef<HTMLHeadingElement>(null!)
  const cardsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      )

      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          cardFrom[i],
          {
            x: 0,
            y: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "power4.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              once: true,
            },
          }
        )
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative flex min-h-screen w-full items-center justify-center"
    >
      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center px-6 py-24">
        <h2
          ref={headingRef}
          className="mb-16 text-[clamp(32px,5vw,56px)] font-bold tracking-tight text-white"
        >
          Faaliyetlerimiz
        </h2>

        <div className="grid w-full gap-6 md:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) cardsRef.current[i] = el
              }}
              className="group flex flex-col items-center rounded-2xl border border-white/20 bg-white/10 p-8 text-center backdrop-blur-md transition-all duration-500 hover:border-white/40 hover:bg-white/20"
            >
              <div className="mb-6 opacity-80 transition-opacity duration-300 group-hover:opacity-100">
                {service.icon}
              </div>
              <h3 className="mb-3 text-xl font-semibold text-white">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/60">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
