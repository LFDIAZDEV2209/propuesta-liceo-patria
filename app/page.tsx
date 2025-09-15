import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { WelcomeSection } from "@/components/welcome-section"
import { EventsSection } from "@/components/events-section"
import { ScheduleSection } from "@/components/schedule-section"
import { ContactSection } from "@/components/contact-section"
import { PQRButton } from "@/components/pqr-button"

export default function HomePage() {
  return (
    <div className="bg-white">
      <Navbar />
      <HeroSection />
      <WelcomeSection />
      <EventsSection />
      <ScheduleSection />
      <ContactSection />
      <PQRButton />
    </div>
  )
}
