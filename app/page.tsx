import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import BookingForm from '@/components/BookingForm'
import Vehicles from '@/components/Vehicles'
import Routes from '@/components/Routes'
import Reviews from '@/components/Reviews'
import JsonLd from '@/components/JsonLd'
import { HowItWorks, Features, Footer, WhatsAppButton } from '@/components/Misc'
import { homeMetadata } from '@/lib/metadata'

export const metadata = homeMetadata

export default function Home() {
  return (
    <>
      <JsonLd />
      <main>
        <Navbar />
        <Hero />
        <Vehicles />
        <Routes />
        <HowItWorks />
        <Features />
        <Reviews />
        <BookingForm />
        <Footer />
        <WhatsAppButton />
      </main>
    </>
  )
}
