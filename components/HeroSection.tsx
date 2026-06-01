"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import ScrollIndicator from "./ScrollIndicator"

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null!)
  const subtitleRef = useRef<HTMLParagraphElement>(null!)
  const indicatorRef = useRef<HTMLDivElement>(null!)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = titleRef.current.querySelectorAll(".char")

      gsap.fromTo(
        chars,
        { y: -120, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.06,
          ease: "power4.out",
        }
      )

      gsap.fromTo(
        subtitleRef.current,
        { x: 120, rotate: -2, opacity: 0 },
        {
          x: 0,
          rotate: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.8,
          ease: "power3.out",
        }
      )

      gsap.fromTo(
        indicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, delay: 1.6, ease: "power2.out" }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      className="relative flex h-screen w-full items-center justify-center overflow-hidden"
    >
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <h1
          ref={titleRef}
          className="font-inter select-none text-[clamp(48px,8vw,96px)] font-bold leading-none tracking-tighter text-white"
        >
          {"ROTA".split("").map((char, i) => (
            <span key={i} className="char inline-block">
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>
        <p
          ref={subtitleRef}
          className="mt-4 text-[clamp(16px,2.5vw,24px)] font-light tracking-widest text-white/70"
        >
          Doğayı Keşfet &middot; İzini Bırak
        </p>
      </div>

      <div ref={indicatorRef}>
        <ScrollIndicator />
      </div>
    </section>
  )
}
