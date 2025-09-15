"use client"

import type React from "react"
import Navbar from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, Users, GraduationCap, UserCheck, Shield, Heart, Scale, Building } from "lucide-react"
import { useState } from "react"

export default function LeyesGobierno() {
  return (
    <div className="bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div
        className="relative bg-gradient-to-r from-[#E85A2B] to-[#d14820] text-white py-16"
        style={{
          background: "linear-gradient(135deg, #E85A2B 0%, #d14820 100%)",
          backgroundColor: "#E85A2B",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "white" }}>
            Leyes y Gobierno Escolar
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed" style={{ color: "white" }}>
            Este apartado reúne los órganos colegiados, consejos y comités que garantizan la participación democrática y
            la organización del Liceo Patria.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8">
          {/* Consejo Directivo */}
          <GovernanceCard
            icon={<Users className="h-6 w-6" />}
            title="Consejo Directivo"
            description="Es la instancia de participación de la comunidad educativa y de orientación académica y administrativa."
            members={[
              "Rector(a)",
              "Dos representantes docentes",
              "Dos representantes de padres de familia",
              "Un representante de los estudiantes (grado 11°)",
              "Un representante de egresados",
              "Un representante de los sectores productivos (militar de enlace de la Quinta Brigada)",
            ]}
          />

          {/* Consejo Académico */}
          <GovernanceCard
            icon={<GraduationCap className="h-6 w-6" />}
            title="Consejo Académico"
            description="Instancia superior para la orientación pedagógica."
            members={[
              "Rector(a) o delegado",
              "Coordinadores",
              "Un docente jefe de área por cada asignatura del plan de estudios",
              "Un docente por grados 1° a 3° de Primaria",
              "Un docente por grados 4° y 5° de Primaria",
              "Un docente de Preescolar",
            ]}
          />

          {/* Consejo de Estudiantes */}
          <GovernanceCard
            icon={<UserCheck className="h-6 w-6" />}
            title="Consejo de Estudiantes"
            description="Órgano colegiado que garantiza la participación estudiantil."
            members={[
              "Representante de Preescolar y grados 1° a 3°",
              "Representantes de aula de 4° de Primaria a 11°",
              "Representante de los estudiantes ante el Consejo Directivo (preside el Consejo)",
            ]}
            subsections={[
              {
                title: "Representantes de Aula",
                description:
                  "Estudiantes elegidos democráticamente por cada curso para representar los intereses de sus compañeros.",
              },
              {
                title: "Comités de Apoyo de Aula",
                items: [
                  "Comité de Aseo y Embellecimiento",
                  "Comité Académico y Cultural",
                  "Comité de Convivencia",
                  "Comité de Deportes",
                ],
              },
            ]}
          />

          {/* Comité Escolar de Convivencia */}
          <GovernanceCard
            icon={<Shield className="h-6 w-6" />}
            title="Comité Escolar de Convivencia"
            description="Encargado de velar por la convivencia escolar."
            members={[
              "Rector(a) (preside el Comité)",
              "Personero Estudiantil",
              "Docente con función de orientación",
              "Coordinador de cada jornada",
              "Presidente del Consejo de Padres (o suplente)",
              "Presidente del Consejo de Estudiantes (o suplente)",
              "Dos docentes representantes de cada jornada",
            ]}
          />

          {/* Consejo de Padres */}
          <GovernanceCard
            icon={<Heart className="h-6 w-6" />}
            title="Consejo de Padres"
            description="Órgano de participación de los padres en el proceso educativo."
            members={["Un padre de familia por curso, con suplentes"]}
            note="El presidente es miembro del Comité Escolar de Convivencia."
          />

          {/* Personero Escolar */}
          <GovernanceCard
            icon={<Scale className="h-6 w-6" />}
            title="Personero Escolar"
            description="Estudiante de grado 11° elegido democráticamente para representar los derechos y deberes de los estudiantes."
          />

          {/* Contralor Escolar */}
          <GovernanceCard
            icon={<UserCheck className="h-6 w-6" />}
            title="Contralor Escolar"
            description="Estudiante elegido para promover la transparencia, control social y buen uso de los recursos públicos."
          />

          {/* ASOPATRIA */}
          <GovernanceCard
            icon={<Building className="h-6 w-6" />}
            title="ASOPATRIA (Asociación de Padres de Familia)"
            description="Asociación de derecho privado, sin ánimo de lucro, conformada por padres de familia."
            finalidades={[
              "Apoyar la ejecución del PEI y Plan de Mejoramiento",
              "Promover confianza, tolerancia y respeto",
              "Impulsar formación y actualización de padres",
              "Apoyar a estudiantes y familias en el aprendizaje",
              "Promover convivencia y solución pacífica de conflictos",
              "Facilitar solución de problemas y mejorar la formación integral (art. 315 del Decreto 2737 de 1989)",
            ]}
          />
        </div>
      </div>
    </div>
  )
}

function GovernanceCard({
  icon,
  title,
  description,
  members,
  subsections,
  note,
  finalidades,
}: {
  icon: React.ReactNode
  title: string
  description: string
  members?: string[]
  subsections?: Array<{ title: string; description?: string; items?: string[] }>
  note?: string
  finalidades?: string[]
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-[#E85A2B] text-white rounded-lg">{icon}</div>
                <div>
                  <CardTitle className="text-xl text-gray-800">{title}</CardTitle>
                  <CardDescription className="text-gray-600 mt-1">{description}</CardDescription>
                </div>
              </div>
              <ChevronDown className={`h-5 w-5 text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </div>
          </CardHeader>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <CardContent className="pt-0">
            {members && (
              <div className="mb-4">
                <h4 className="font-semibold text-gray-800 mb-3">Integración:</h4>
                <ul className="space-y-2">
                  {members.map((member, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-[#E85A2B] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-gray-700">{member}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {finalidades && (
              <div className="mb-4">
                <h4 className="font-semibold text-gray-800 mb-3">Finalidades:</h4>
                <ol className="space-y-2">
                  {finalidades.map((finalidad, index) => (
                    <li key={index} className="flex items-start">
                      <span className="bg-[#E85A2B] text-white text-sm rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-gray-700">{finalidad}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {subsections && (
              <div className="space-y-4">
                {subsections.map((subsection, index) => (
                  <div key={index} className="border-l-4 border-[#E85A2B] pl-4">
                    <h5 className="font-medium text-gray-800 mb-2">{subsection.title}</h5>
                    {subsection.description && <p className="text-gray-600 mb-2">{subsection.description}</p>}
                    {subsection.items && (
                      <ul className="space-y-1">
                        {subsection.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start">
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            <span className="text-gray-600 text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}

            {note && (
              <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400 rounded-r">
                <p className="text-blue-800 text-sm">
                  <strong>Nota:</strong> {note}
                </p>
              </div>
            )}
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  )
}
