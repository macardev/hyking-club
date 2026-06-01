"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { label: "Yürüyüşçü", value: 500, suffix: "+" },
  { label: "Rota", value: 7, suffix: "" },
  { label: "Yıl", value: 5, suffix: "" },
]

const statFrom = [
  { x: -80, opacity: 0 },
  { y: 40, scale: 0.85, opacity: 0 },
  { x: 80, opacity: 0 },
]

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null!)
  const headingRef = useRef<HTMLHeadingElement>(null!)
  const quoteRef = useRef<HTMLQuoteElement>(null!)
  const textRef = useRef<HTMLParagraphElement>(null!)
  const statsRef = useRef<HTMLDivElement[]>([])
  const statValuesRef = useRef<HTMLSpanElement[]>([])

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
        quoteRef.current,
        { x: -80, rotateY: 5, opacity: 0 },
        {
          x: 0,
          rotateY: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      )

      gsap.fromTo(
        textRef.current,
        { x: 80, rotateY: -3, opacity: 0 },
        {
          x: 0,
          rotateY: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      )

      statsRef.current.forEach((stat, i) => {
        gsap.fromTo(
          stat,
          statFrom[i],
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: "power4.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              once: true,
            },
          }
        )
      })

      statValuesRef.current.forEach((el) => {
        const target = parseInt(el.dataset.target || "0", 10)
        gsap.fromTo(
          el,
          { textContent: 0 },
          {
            textContent: target,
            duration: 2,
            ease: "power2.out",
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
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
      id="about"
      className="relative flex min-h-screen w-full items-center justify-center"
    >
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center px-6 py-24 text-center">
        <h2
          ref={headingRef}
          className="mb-10 text-[clamp(32px,5vw,56px)] font-bold tracking-tight text-white"
        >
          Hakkımızda
        </h2>

        <blockquote
          ref={quoteRef}
          className="mb-8 font-serif text-[clamp(20px,3vw,36px)] font-light italic leading-snug text-white/90"
          style={{ perspective: "1000px" }}
        >
          &ldquo;Dağlar çağırır —<br />
          <span className="text-white">ve gitmeliyiz.</span>&rdquo;
        </blockquote>

        <p
          ref={textRef}
          className="mb-16 max-w-lg text-base leading-relaxed text-white/60"
          style={{ perspective: "1000px" }}
        >
          Rota, doğaseverleri bir araya getiren, güvenli ve unutulmaz dağ
          deneyimleri sunan bir topluluktur. Her seviyeden yürüyüşçüyle
          keşfe çıkıyoruz.
        </p>

        <div className="flex w-full max-w-lg justify-center gap-8 md:gap-16">
          {stats.map((stat, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) statsRef.current[i] = el
              }}
              className="flex flex-col items-center"
            >
              <span className="text-[clamp(28px,4vw,48px)] font-bold text-white">
                <span
                  ref={(el) => {
                    if (el) statValuesRef.current[i] = el
                  }}
                  data-target={stat.value}
                >
                  0
                </span>
                {stat.suffix}
              </span>
              <span className="mt-1 text-sm font-light tracking-wider text-white/50">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
