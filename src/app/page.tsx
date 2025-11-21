import Hero from '@/components/sections/home/Hero'
import Cta from '@/components/sections/home/Cta'
import Newsletter from '@/components/sections/home/Newsletter'
import Cookiebanner from '@/components/sections/home/Cookiebanner'

export default function HomePage() {
  return (
    <>
      <section id="announcement-bar">
        <Hero />
      </section>
      <section id="hero">
        <Cta />
      </section>
      <section id="car-fleet">
        <Newsletter />
      </section>
      <section id="cta">
        <Cookiebanner />
      </section>
    </>
  )
}