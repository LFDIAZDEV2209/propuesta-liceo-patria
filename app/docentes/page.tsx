"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Docente {
  id: number
  nombre: string
  materia: string
  nivel: "Primaria" | "Secundaria"
  jornada: "Mañana" | "Tarde"
  foto: string
  alt: string
}

const docentes: Docente[] = [
  // Primaria - Mañana
  {
    id: 1,
    nombre: "María Elena Vargas",
    materia: "Lenguaje",
    nivel: "Primaria",
    jornada: "Mañana",
    foto: "/professional-teacher-portrait-woman-white-polo-shi.jpg",
    alt: "Retrato de María Elena Vargas, docente de Lenguaje",
  },
  {
    id: 2,
    nombre: "Carlos Alberto Ruiz",
    materia: "Matemáticas",
    nivel: "Primaria",
    jornada: "Mañana",
    foto: "/professional-teacher-portrait-man-white-shirt-neut.jpg",
    alt: "Retrato de Carlos Alberto Ruiz, docente de Matemáticas",
  },
  {
    id: 3,
    nombre: "Andrea Sofía López",
    materia: "Ciencias Naturales",
    nivel: "Primaria",
    jornada: "Mañana",
    foto: "/professional-teacher-portrait-woman-light-blue-blo.jpg",
    alt: "Retrato de Andrea Sofía López, docente de Ciencias Naturales",
  },

  // Primaria - Tarde
  {
    id: 4,
    nombre: "Patricia Moreno",
    materia: "Inglés",
    nivel: "Primaria",
    jornada: "Tarde",
    foto: "/professional-teacher-portrait-woman-white-shirt-ne.jpg",
    alt: "Retrato de Patricia Moreno, docente de Inglés",
  },
  {
    id: 5,
    nombre: "Andrés Felipe Castro",
    materia: "Educación Física",
    nivel: "Primaria",
    jornada: "Tarde",
    foto: "/professional-teacher-portrait-man-polo-shirt-neutr.jpg",
    alt: "Retrato de Andrés Felipe Castro, docente de Educación Física",
  },
  {
    id: 6,
    nombre: "Claudia Marcela Torres",
    materia: "Artística",
    nivel: "Primaria",
    jornada: "Tarde",
    foto: "/professional-teacher-portrait-woman-light-shirt-ne.jpg",
    alt: "Retrato de Claudia Marcela Torres, docente de Artística",
  },

  // Secundaria - Mañana
  {
    id: 7,
    nombre: "Roberto Jiménez",
    materia: "Física",
    nivel: "Secundaria",
    jornada: "Mañana",
    foto: "/professional-teacher-portrait-man-white-shirt-glas.jpg",
    alt: "Retrato de Roberto Jiménez, docente de Física",
  },
  {
    id: 8,
    nombre: "Isabella Ramírez",
    materia: "Lengua Castellana",
    nivel: "Secundaria",
    jornada: "Mañana",
    foto: "/professional-teacher-portrait-woman-white-blouse-n.jpg",
    alt: "Retrato de Isabella Ramírez, docente de Lengua Castellana",
  },
  {
    id: 9,
    nombre: "Miguel Ángel Herrera",
    materia: "Química",
    nivel: "Secundaria",
    jornada: "Mañana",
    foto: "/professional-teacher-portrait-man-light-blue-shirt.jpg",
    alt: "Retrato de Miguel Ángel Herrera, docente de Química",
  },

  // Secundaria - Tarde
  {
    id: 10,
    nombre: "Alejandra Gómez",
    materia: "Biología",
    nivel: "Secundaria",
    jornada: "Tarde",
    foto: "/professional-teacher-portrait-woman-white-polo-shi.jpg",
    alt: "Retrato de Alejandra Gómez, docente de Biología",
  },
  {
    id: 11,
    nombre: "Fernando Ospina",
    materia: "Matemáticas",
    nivel: "Secundaria",
    jornada: "Tarde",
    foto: "/professional-teacher-portrait-man-white-polo-shirt.jpg",
    alt: "Retrato de Fernando Ospina, docente de Matemáticas",
  },
  {
    id: 12,
    nombre: "Daniela Quintero",
    materia: "Tecnología",
    nivel: "Secundaria",
    jornada: "Tarde",
    foto: "/professional-teacher-portrait-woman-light-blue-blo.jpg",
    alt: "Retrato de Daniela Quintero, docente de Tecnología",
  },
]

export default function DocentesPage() {
  const [filtroNivel, setFiltroNivel] = useState<string>("Todos")
  const [filtroJornada, setFiltroJornada] = useState<string>("Todas")
  const [busqueda, setBusqueda] = useState("")

  const docentesFiltrados = docentes.filter((docente) => {
    const cumpleNivel = filtroNivel === "Todos" || docente.nivel === filtroNivel
    const cumpleJornada = filtroJornada === "Todas" || docente.jornada === filtroJornada
    const cumpleBusqueda =
      docente.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      docente.materia.toLowerCase().includes(busqueda.toLowerCase())

    return cumpleNivel && cumpleJornada && cumpleBusqueda
  })

  return (
    <>
      <Navbar />

      <main className="pt-20">
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Nuestro Equipo Docente</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Profesionales comprometidos con la excelencia académica y la formación integral de nuestros estudiantes.
            </p>
          </div>

          {/* Filtros */}
          <div className="flex flex-col md:flex-row gap-4 mb-8 max-w-4xl mx-auto">
            <Select value={filtroNivel} onValueChange={setFiltroNivel}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Seleccionar nivel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Todos">Todos los niveles</SelectItem>
                <SelectItem value="Primaria">Primaria</SelectItem>
                <SelectItem value="Secundaria">Secundaria</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filtroJornada} onValueChange={setFiltroJornada}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Seleccionar jornada" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Todas">Todas las jornadas</SelectItem>
                <SelectItem value="Mañana">Mañana</SelectItem>
                <SelectItem value="Tarde">Tarde</SelectItem>
              </SelectContent>
            </Select>

            <Input
              placeholder="Buscar por nombre o materia..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="flex-1"
            />
          </div>

          {/* Grid de docentes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {docentesFiltrados.map((docente) => (
              <div
                key={docente.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-100"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={docente.foto || "/placeholder.svg"}
                    alt={docente.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 text-lg mb-1 truncate">{docente.nombre}</h3>
                  <p className="text-gray-600 text-sm">
                    {docente.materia} · {docente.nivel} · {docente.jornada}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Mensaje si no hay resultados */}
          {docentesFiltrados.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No se encontraron docentes con los filtros seleccionados.</p>
            </div>
          )}

          {/* Texto de apoyo */}
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-gray-600 leading-relaxed">
              Nuestro equipo docente está comprometido con la formación integral de cada estudiante, promoviendo los
              valores institucionales de Patria, Ciencia y Virtud. Cada profesional aporta su experiencia y dedicación
              para acompañar el crecimiento académico y personal de nuestras familias liceístas.
            </p>
          </div>
        </div>
      </main>
    </>
  )
}
