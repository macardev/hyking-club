"use client"

import SmoothScroll from "@/components/SmoothScroll"
import ParallaxBackground from "@/components/ParallaxBackground"
import Navbar from "@/components/Navbar"
import HeroSection from "@/components/HeroSection"
import ServicesSection from "@/components/ServicesSection"
import AboutSection from "@/components/AboutSection"
import GallerySection from "@/components/GallerySection"
import ContactSection from "@/components/ContactSection"

export default function Home() {
  return (
    <main className="relative">
      <SmoothScroll />
      <ParallaxBackground />
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <GallerySection />
      <ContactSection />
    </main>
  )
}
