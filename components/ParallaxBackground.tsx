"use client"

import { useEffect, useMemo, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const LEAF_IMAGES = Array.from({ length: 10 }, (_, i) => `/images/leaves/leaf-${i + 1}.webp`)

interface LeafConfig {
  src: string
  x: number
  y: number
  scale: number
  rot: number
  speed: number
  wobbleAmp: number
  wobbleSpeed: number
  opacity: number
}

function generateLeaves(): LeafConfig[] {
  const leaves: LeafConfig[] = []
  const count = 28
  for (let i = 0; i < count; i++) {
    const speed = 0.25 + Math.random() * 0.95
    leaves.push({
      src: LEAF_IMAGES[i % LEAF_IMAGES.length],
      x: 2 + Math.random() * 94,
      y: -20 + Math.random() * 120,
      scale: 0.2 + Math.random() * 1.0,
      rot: Math.random() * 360,
      speed,
      wobbleAmp: 15 + Math.random() * 50,
      wobbleSpeed: 0.3 + Math.random() * 0.8,
      opacity: 0.2 + speed * 0.6,
    })
  }
  return leaves
}

export default function ParallaxBackground() {
  const containerRef = useRef<HTMLDivElement>(null!)
  const leaves = useMemo(() => generateLeaves(), [])
  const resizeTimer = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    const isMobile = window.innerWidth < 768
    if (isMobile) return

    const ctx = gsap.context(() => {
      const els = containerRef.current.querySelectorAll<HTMLImageElement>(".leaf")
      const bg = containerRef.current.querySelector<HTMLDivElement>(".bg-parallax")

      if (bg) {
        gsap.to(bg, {
          y: -(bg.offsetHeight - window.innerHeight),
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        })
      }

      els.forEach((el) => {
        const speed = parseFloat(el.dataset.speed || "0.5")
        const wobbleAmp = parseFloat(el.dataset.wobbleAmp || "30")
        const wobbleSpd = parseFloat(el.dataset.wobbleSpd || "0.5")

        const scrollDist = 30 + speed * 80

        gsap.to(el, {
          y: `+=${scrollDist}`,
          rotation: 360 * speed,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6 * (1 - speed * 0.5),
            invalidateOnRefresh: true,
          },
        })

        gsap.to(el, {
          x: wobbleAmp,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          duration: 2.5 / wobbleSpd,
        })
      })

      ScrollTrigger.refresh()
    })

    const debouncedRefresh = () => {
      clearTimeout(resizeTimer.current)
      resizeTimer.current = setTimeout(() => ScrollTrigger.refresh(), 100)
    }
    window.addEventListener("resize", debouncedRefresh)

    return () => {
      ctx.revert()
      clearTimeout(resizeTimer.current)
      window.removeEventListener("resize", debouncedRefresh)
    }
  }, [])

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10 h-screen w-full overflow-hidden">
      <div
        className="bg-parallax absolute left-0 top-0 w-full"
        style={{ willChange: "transform" }}
      >
        <img
          src="/images/parallax-bg.jpg"
          alt=""
          fetchPriority="high"
          className="block w-full aspect-[736/1312]"
          draggable={false}
        />
      </div>

      {leaves.map((leaf, i) => (
        <img
          key={i}
          src={leaf.src}
          alt=""
          draggable={false}
          data-speed={leaf.speed}
          data-wobble-amp={leaf.wobbleAmp}
          data-wobble-spd={leaf.wobbleSpeed}
          data-base-y={leaf.y}
          className="leaf pointer-events-none absolute"
          style={{
            left: `${leaf.x}vw`,
            top: `${leaf.y}vh`,
            width: `${leaf.scale * 130}px`,
            height: "auto",
            opacity: leaf.opacity,
            transform: `rotate(${leaf.rot}deg)`,
            willChange: "transform",
          }}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 to-black/30" />
    </div>
  )
}
