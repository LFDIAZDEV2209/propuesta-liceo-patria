"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Calendar, MapPin } from "lucide-react"

const events = [
  {
    id: 1,
    title: "Feria de Ciencias 2024",
    description:
      "Los estudiantes presentarán sus proyectos científicos más innovadores en una jornada llena de descubrimientos y aprendizaje.",
    date: "15 de Octubre, 2024",
    location: "Auditorio Principal",
    image: "/science-fair-students-presenting-projects.jpg",
  },
  {
    id: 2,
    title: "Ceremonia de Graduación",
    description: "Celebramos el logro académico de nuestros estudiantes que culminan su formación en el Liceo Patria.",
    date: "20 de Noviembre, 2024",
    location: "Patio Central",
    image: "/graduation-ceremony-students-in-caps-and-gowns.jpg",
  },
  {
    id: 3,
    title: "Festival Cultural",
    description:
      "Una muestra de la diversidad cultural de nuestra comunidad educativa con presentaciones artísticas y gastronómicas.",
    date: "5 de Diciembre, 2024",
    location: "Instalaciones del Colegio",
    image: "/cultural-festival-students-performing-traditional-.jpg",
  },
]

export function EventsSection() {
  const [currentEvent, setCurrentEvent] = useState(0)

  const nextEvent = () => {
    setCurrentEvent((prev) => (prev + 1) % events.length)
  }

  const prevEvent = () => {
    setCurrentEvent((prev) => (prev - 1 + events.length) % events.length)
  }

  return (
    <section id="eventos" className="py-16 bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-balance">Eventos</h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto text-balance">
            Mantente informado sobre las actividades y eventos más importantes de nuestra comunidad educativa
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-xl shadow-2xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentEvent * 100}%)` }}
            >
              {events.map((event) => (
                <div key={event.id} className="w-full flex-shrink-0">
                  <div className="relative h-96 md:h-80">
                    <img
                      src={event.image || "/placeholder.svg"}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                      <h3 className="text-2xl md:text-3xl font-bold mb-3 text-balance">{event.title}</h3>
                      <p className="text-lg mb-4 leading-relaxed text-balance">{event.description}</p>
                      <div className="flex flex-col sm:flex-row gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation buttons */}
          <button
            onClick={prevEvent}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-colors"
          >
            <ChevronLeft className="h-6 w-6 text-gray-800" />
          </button>
          <button
            onClick={nextEvent}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-colors"
          >
            <ChevronRight className="h-6 w-6 text-gray-800" />
          </button>

          {/* Event indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {events.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentEvent(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentEvent ? "bg-[#E85A2B]" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
