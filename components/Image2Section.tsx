"use client"

import Image from "next/image"

export default function Image2Section() {
  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">
      <Image
        src="/images/image2.jpeg"
        alt="Secondary Section Image"
        fill
        className="object-cover"
        priority={false}
        sizes="100vw"
      />
    </section>
  )
} 