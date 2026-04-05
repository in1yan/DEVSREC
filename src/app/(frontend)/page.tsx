'use client'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Hero from './components/sections/Hero'
import { Scroll } from 'lucide-react'
import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const lenis = new Lenis({
      duration: 1.2,
    })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis.raf(1000 * time))
    gsap.ticker.lagSmoothing(0)
  }, [])
  return (
    <div className="bg-[#0c0c0b] text-white px-6 md:px-16 py-10 min-h-screen">
      <Hero />
      <div className="h-[500vh]"> </div>
    </div>
  )
}
