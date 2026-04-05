'use client'

import Logo from '../Logo'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'

function AnimatedLogo() {
  const logoRef = useRef<THREE.Group>(null!)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    if (!logoRef.current) return

    // Float
    gsap.to(logoRef.current.position, {
      y: 2,
      yoyo: true,
      repeat: -1,
      duration: 2,
      ease: 'power1.inOut',
    })

    // Rotation
    gsap.to(logoRef.current.rotation, {
      y: Math.PI * 2,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        pin: true,
        scrub: true,
      },
    })
    gsap.to(logoRef.current.scale, {
      y: Math.PI * 0.02,
      x: Math.PI * 0.02,
      z: Math.PI * 0.02,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        pin: true,
        scrub: true,
      },
    })
  }, [])

  return (
    <group ref={logoRef} rotation={[0.2, 0.4, 0]}>
      <Logo scale={[-40, 40, 40]} />
    </group>
  )
}

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center">
      {/* Assuming w-full h-[500px] or similar was intended for the canvas container.
          w-2000vh is likely an invalid Tailwind class.
          Using w-full h-[80vh] for a prominent logo display. */}
      <div className="w-full h-[80vh]">
        <Canvas camera={{ position: [0, 0, 30] }}>
          {/* Lighting */}
          <ambientLight intensity={1} />
          <directionalLight position={[2, 2, 5]} intensity={2} />

          {/* Logo */}
          <AnimatedLogo />
        </Canvas>
      </div>
    </section>
  )
}
