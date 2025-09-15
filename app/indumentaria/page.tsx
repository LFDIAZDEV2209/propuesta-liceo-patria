"use client"
import Navbar from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Award, Users, Heart, Shield, Target, Star } from "lucide-react"
import Image from "next/image"

export default function Indumentaria() {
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
            Indumentaria
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed" style={{ color: "white" }}>
            Identidad, disciplina y orgullo liceísta reflejados en cada uniforme
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Estudiantes Destacados */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Estudiantes Destacados</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Reconocer a quienes sobresalen por su rendimiento académico, disciplina y valores liceístas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-square relative">
                <Image src="/images/estudiante-destacada-1.jpg" alt="Valentina Gómez" fill className="object-cover" />
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Valentina Gómez</h3>
                <p className="text-gray-600 mb-2">Grado: 10°</p>
                <Badge className="bg-[#E85A2B] hover:bg-[#d14820]">Excelencia Académica</Badge>
              </CardContent>
            </Card>

            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-square relative">
                <Image
                  src="/images/estudiante-destacado-2.jpg"
                  alt="Juan Camilo Torres"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Juan Camilo Torres</h3>
                <p className="text-gray-600 mb-2">Grado: 8°</p>
                <Badge className="bg-[#E85A2B] hover:bg-[#d14820]">Liderazgo Estudiantil</Badge>
              </CardContent>
            </Card>

            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-square relative">
                <Image src="/images/estudiante-destacada-3.jpg" alt="Mariana Rincón" fill className="object-cover" />
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Mariana Rincón</h3>
                <p className="text-gray-600 mb-2">Grado: 11°</p>
                <Badge className="bg-[#E85A2B] hover:bg-[#d14820]">Espíritu Liceísta</Badge>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Perfil Liceísta */}
        <section className="bg-white rounded-lg p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Perfil Liceísta</h2>

          <div className="text-center mb-8">
            <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
              "El estudiante liceísta es una persona comprometida con su formación integral, su proyecto de vida basado
              en valores humanos y el mejoramiento continuo de su entorno natural y social al que pertenece."
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#E85A2B] rounded-full flex items-center justify-center mx-auto mb-3">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800">Compromiso</h3>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#E85A2B] rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800">Liderazgo</h3>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#E85A2B] rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800">Respeto</h3>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#E85A2B] rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800">Disciplina</h3>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#E85A2B] rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800">Sentido de comunidad</h3>
            </div>
          </div>
        </section>

        {/* Uniformes */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Uniformes Institucionales</h2>
            <p className="text-lg text-gray-600">Cada uniforme refleja identidad, disciplina y orgullo liceísta.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Uniforme de Diario - Niñas */}
            <Card className="shadow-lg">
              <CardHeader className="bg-[#E85A2B] text-white">
                <CardTitle className="text-xl">Uniforme de Diario - Niñas</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Jardinera de cuadros azul y verde con pechera cruzada y escudo al lado izquierdo</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Camisa blanca manga corta</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Medias blancas</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Zapatos colegiales negros de cordón</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Chaqueta institucional negra (si se requiere abrigo)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Uniforme de Diario - Niños */}
            <Card className="shadow-lg">
              <CardHeader className="bg-[#1e3a8a] text-white">
                <CardTitle className="text-xl">Uniforme de Diario - Niños</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Pantalón jean azul clásico</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Camisa blanca manga corta con escudo en el bolsillo</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Camisilla blanca</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Medias azul oscuro</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Zapatos colegiales negros de cordón</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Correa negra</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Chaqueta institucional negra (si se requiere abrigo)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Uniforme de Educación Física */}
            <Card className="shadow-lg">
              <CardHeader className="bg-gray-800 text-white">
                <CardTitle className="text-xl">Uniforme de Educación Física</CardTitle>
                <CardDescription className="text-gray-200">Niños y niñas</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Sudadera negra con líneas amarilla y roja en costados</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Camiseta blanca con cuello y puño rojo, escudo en lado izquierdo</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Medias negras</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span>Zapatos tenis totalmente negros</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Uniforme de Gala */}
            <Card className="shadow-lg">
              <CardHeader className="bg-[#1e3a8a] text-white">
                <CardTitle className="text-xl">Uniforme de Gala</CardTitle>
                <CardDescription className="text-blue-100">Niños y niñas</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Niños:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        <span>Pantalón lino azul oscuro</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        <span>Camisa blanca manga larga con cuello corbata y escudo</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        <span>Corbata azul oscuro</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        <span>Medias azul oscuro</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        <span>Zapatos colegiales negros de cordón</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Niñas:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        <span>Jardinera de cuadros azul y verde</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        <span>Camisa blanca manga larga con cuello corbata</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        <span>Corbata azul oscuro</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        <span>Medias blancas hasta la rodilla</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        <span>Zapatos colegiales negros de cordón</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Presentación Personal */}
        <section className="bg-white rounded-lg p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Presentación Personal</h2>
          <p className="text-lg text-gray-600 text-center mb-8 max-w-3xl mx-auto">
            El uso del uniforme conlleva responsabilidad y coherencia con la identidad institucional.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-gray-700">Cabello con corte clásico, ordenado y limpio</span>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-gray-700">Camisa y camiseta dentro del pantalón o sudadera</span>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-gray-700">Zapatos bien lustrados y tenis limpios</span>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-gray-700">Pantalón a la cintura con correa</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-gray-700">Jean limpio y planchado</span>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-gray-700">Corbata durante toda la jornada</span>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-gray-700">Uniformes sin accesorios adicionales</span>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-gray-700">Falda a la altura de la rodilla</span>
              </div>
            </div>
          </div>

          {/* Imágenes de estudiantes en uniforme */}
          <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="aspect-[3/4] relative mb-4 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/images/estudiante-uniforme-nina.jpg"
                  alt="Estudiante en uniforme - Niña"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-sm text-gray-600">Uniforme de diario - Niñas</p>
            </div>

            <div className="text-center">
              <div className="aspect-[3/4] relative mb-4 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/images/estudiante-uniforme-nino.jpg"
                  alt="Estudiante en uniforme - Niño"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-sm text-gray-600">Uniforme de diario - Niños</p>
            </div>
          </div>
        </section>

        {/* Frase motivacional */}
        <section className="text-center bg-gradient-to-r from-[#E85A2B] to-[#d14820] text-white rounded-lg p-8">
          <Star className="h-12 w-12 mx-auto mb-4" />
          <p className="text-xl md:text-2xl font-medium max-w-4xl mx-auto leading-relaxed">
            "El uniforme no solo representa disciplina, también orgullo de pertenecer a una comunidad que construye
            futuro con valores y compromiso."
          </p>
        </section>
      </div>
    </div>
  )
}
