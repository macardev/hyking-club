"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const images = [
  { src: "/images/gallery/gallery-1.webp" },
  { src: "/images/gallery/gallery-2.webp" },
  { src: "/images/gallery/gallery-3.webp" },
  { src: "/images/gallery/gallery-4.webp" },
  { src: "/images/gallery/gallery-5.webp" },
]

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null!)
  const trackRef = useRef<HTMLDivElement>(null!)
  const headingRef = useRef<HTMLHeadingElement>(null!)

  useEffect(() => {
    const section = sectionRef.current
    gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      )
    })
  }, [])

  useEffect(() => {
    const isMobile = window.innerWidth < 768
    if (isMobile) return

    const section = sectionRef.current
    const track = trackRef.current
    const imgs = track.querySelectorAll<HTMLDivElement>(".gallery-item")

    const ctx = gsap.context(() => {
      const vw = window.innerWidth
      const startX = vw
      const endX = -(track.scrollWidth - vw * 0.25)

      const trackAnim = gsap.fromTo(
        track,
        { x: startX },
        {
          x: endX,
          ease: "none",
          paused: true,
        }
      )

      ScrollTrigger.create({
        trigger: section,
        pin: true,
        start: "top top",
        end: (startX - endX) * 2.5,
        scrub: 1,
        invalidateOnRefresh: true,
        animation: trackAnim,
      })

      imgs.forEach((img) => {
        gsap.fromTo(
          img,
          { rotate: 25, scale: 0.85 },
          {
            rotate: 0,
            scale: 1,
            scrollTrigger: {
              trigger: img,
              containerAnimation: trackAnim,
              start: "right right",
              end: "center center",
              scrub: 1,
            },
          }
        )
      })

      ScrollTrigger.refresh()
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative w-full overflow-hidden md:h-screen"
    >
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center">
        <h2
          ref={headingRef}
          className="w-full text-center text-[clamp(32px,5vw,56px)] font-bold tracking-tight text-white"
        >
          Anılarımız
        </h2>
      </div>

      <div
        ref={trackRef}
        className="hidden h-full items-center gap-8 px-8 md:flex"
        style={{ willChange: "transform" }}
      >
        {images.map((img, i) => (
          <div key={i} className="gallery-item shrink-0">
            <img
              src={img.src}
              alt=""
              draggable={false}
              loading={i > 1 ? "lazy" : undefined}
              className="h-[75vh] w-auto max-w-[80vw] rounded-2xl object-cover shadow-2xl"
              style={{ willChange: "transform" }}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-6 px-6 py-24 md:hidden">
        {images.map((img, i) => (
          <div key={i} className="w-full">
            <img
              src={img.src}
              alt=""
              draggable={false}
              loading={i > 0 ? "lazy" : undefined}
              className="w-full rounded-2xl object-cover shadow-2xl aspect-[3/4]"
            />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50" />
    </section>
  )
}
