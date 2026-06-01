"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const contactItems = [
  { icon: "✉", label: "E-posta", value: "macarcagatay@gmail.com", href: "mailto:macarcagatay@gmail.com" },
  { icon: "📱", label: "Telefon", value: "+90 (531) 405 15 84", href: "tel:+905314051584" },
  { icon: "🌐", label: "Web", value: "www.senninweb.com", href: "https://www.senninweb.com" },
]

const cardFrom = [
  { x: -100, opacity: 0 },
  { y: 50, scale: 0.9, opacity: 0 },
  { x: 100, opacity: 0 },
]

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null!)
  const headingRef = useRef<HTMLHeadingElement>(null!)
  const subtitleRef = useRef<HTMLParagraphElement>(null!)
  const cardsRef = useRef<HTMLElement[]>([])
  const ctaRef = useRef<HTMLAnchorElement>(null!)
  const footerRef = useRef<HTMLParagraphElement>(null!)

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

      gsap.fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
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
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "power4.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              once: true,
            },
          }
        )
      })

      gsap.fromTo(
        ctaRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      )

      gsap.fromTo(
        footerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative flex min-h-screen w-full items-center justify-center"
    >
      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center px-6 py-24 text-center">
        <h2
          ref={headingRef}
          className="mb-4 text-[clamp(32px,5vw,56px)] font-bold tracking-tight text-white"
        >
          Birlikte Çalışalım
        </h2>

        <p
          ref={subtitleRef}
          className="mb-12 text-base font-light tracking-wider text-white/60"
        >
          Projenizi konuşmak için ulaşın
        </p>

        <div className="mb-12 grid w-full max-w-lg gap-4">
          {contactItems.map((item, i) => (
            <a
              key={i}
              ref={(el) => {
                if (el) cardsRef.current[i] = el
              }}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 px-6 py-4 backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/20"
            >
              <span className="text-xl opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                {item.icon}
              </span>
              <div className="flex flex-col items-start">
                <span className="text-xs font-light tracking-wider text-white/40">
                  {item.label}
                </span>
                <span className="text-sm font-medium text-white/90 transition-colors duration-300 group-hover:text-white">
                  {item.value}
                </span>
              </div>
            </a>
          ))}
        </div>

        <a
          ref={ctaRef}
          href="mailto:macarcagatay@gmail.com?subject=Yürüyüşe%20Katılmak%20İstiyorum"
          className="inline-block rounded-full bg-white px-10 py-4 text-sm font-semibold tracking-wider text-black transition-all duration-300 hover:bg-amber-600 hover:text-white"
        >
          İlk Yürüyüşe Katıl
        </a>

        <p
          ref={footerRef}
          className="mt-20 text-xs font-light tracking-wider text-white/30"
        >
          &copy; 2025 Rota Dağcılık Kulübü
        </p>
      </div>
    </section>
  )
}
