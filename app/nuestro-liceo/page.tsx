import { Navbar } from "@/components/navbar"
import { PQRButton } from "@/components/pqr-button"

export default function NuestroLiceoPage() {
  return (
    <div className="bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section
        className="py-16 text-white"
        style={{
          background: "linear-gradient(135deg, #E85A2B 0%, #d14820 100%)",
          backgroundColor: "#E85A2B",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#ffffff" }}>
            Nuestro Liceo
          </h1>
          <p className="text-xl md:text-2xl font-semibold" style={{ color: "#ffffff" }}>
            PATRIA • CIENCIA • VIRTUD
          </p>
          <p className="text-lg mt-2" style={{ color: "#ffffff", opacity: 0.95 }}>
            Un lema que marca la diferencia
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Nuestra Bandera */}
        <section className="mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-[#E85A2B] mb-6 flex items-center">
                  <div className="w-2 h-8 bg-[#E85A2B] mr-4"></div>
                  Nuestra Bandera
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-4 h-4 bg-white border-2 border-gray-300 rounded-full mt-1 flex-shrink-0"></div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Blanco:</h3>
                      <p className="text-gray-600">
                        Paz interior y con los demás, que se refleja en la familia, el colegio y el entorno.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-4 h-4 bg-[#E85A2B] rounded-full mt-1 flex-shrink-0"></div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Rojo:</h3>
                      <p className="text-gray-600">
                        Coraje propio de la región y amor, como sentimiento que mueve la existencia de los seres
                        humanos.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <img
                  src="/images/bandera-liceo.png"
                  alt="Bandera del Liceo Patria"
                  className="w-48 h-48 object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Nuestro Escudo */}
        <section className="mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="flex justify-center md:order-2">
                <img
                  src="/images/logo-liceo-patria.png"
                  alt="Escudo del Liceo Patria"
                  className="w-48 h-48 object-contain"
                />
              </div>
              <div className="md:order-1">
                <h2 className="text-3xl font-bold text-[#E85A2B] mb-6 flex items-center">
                  <div className="w-2 h-8 bg-[#E85A2B] mr-4"></div>
                  Nuestro Escudo
                </h2>
                <div className="space-y-4">
                  <p className="text-gray-600 mb-4">
                    Marco en forma de pentágono, símbolo de pertenencia a la Quinta Brigada del Ejército Nacional.
                    Colores blanco y rojo como base.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-[#E85A2B] rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-600">
                        <span className="font-semibold">Una antorcha:</span> fuente de luz y símbolo de la fe cristiana
                        que guía la vida y acción de la comunidad educativa.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-[#E85A2B] rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-600">
                        <span className="font-semibold">Un libro abierto:</span> representa la sabiduría y la invitación
                        a entrar al mundo del conocimiento, fundamento del desarrollo humano, la ciencia, la virtud y el
                        patriotismo.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Horizonte Institucional */}
        <section className="mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-[#E85A2B] mb-8 flex items-center">
              <div className="w-2 h-8 bg-[#E85A2B] mr-4"></div>
              Horizonte Institucional
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Misión</h3>
                <p className="text-gray-600 leading-relaxed">
                  El Liceo Patria de Bucaramanga, institución oficial con énfasis en Ciencias Naturales y Educación
                  Ambiental, ofrece educación de calidad a hijos del personal militar de la Quinta Brigada y familias
                  civiles, formando integralmente personas comprometidas con su mejoramiento y el de su entorno natural,
                  cultural y social.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Visión</h3>
                <p className="text-gray-600 leading-relaxed">
                  Para el 2028, el Liceo Patria de Bucaramanga fortalecerá sus procesos educativos, formando estudiantes
                  éticos, con conciencia ambiental, competencias en TIC y habilidades comunicativas en inglés.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Filosofía</h3>
                <p className="text-gray-600 leading-relaxed">
                  Se fundamenta en principios humanos, respeto por las ideas y diferencias, trabajo mutuo para alcanzar
                  objetivos institucionales, y desarrollo integral de los estudiantes como razón de ser del Liceo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Políticas Institucionales */}
        <section className="mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-[#E85A2B] mb-8 flex items-center">
              <div className="w-2 h-8 bg-[#E85A2B] mr-4"></div>
              Políticas Institucionales
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="border-l-4 border-[#E85A2B] pl-6">
                <h3 className="text-lg font-bold text-gray-800 mb-3">Convivencia Escolar</h3>
                <p className="text-gray-600">
                  Promueve la convivencia inclusiva, solidaria, pacífica y respetuosa, basada en comunicación asertiva y
                  participación democrática.
                </p>
              </div>
              <div className="border-l-4 border-[#E85A2B] pl-6">
                <h3 className="text-lg font-bold text-gray-800 mb-3">Gestión de la Calidad</h3>
                <p className="text-gray-600">
                  Compromiso con el mejoramiento continuo de los procesos formativos, mediante trabajo en equipo para
                  satisfacer las expectativas de la comunidad educativa.
                </p>
              </div>
              <div className="border-l-4 border-[#E85A2B] pl-6">
                <h3 className="text-lg font-bold text-gray-800 mb-3">Inclusión</h3>
                <p className="text-gray-600">
                  Garantiza acceso y permanencia de estudiantes con necesidades educativas especiales o talentos
                  excepcionales, brindando formación integral pertinente bajo un enfoque inclusivo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Principios y Valores */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Principios Institucionales */}
          <section>
            <div className="bg-white rounded-lg shadow-lg p-8 h-full">
              <h2 className="text-2xl font-bold text-[#E85A2B] mb-6 flex items-center">
                <div className="w-2 h-6 bg-[#E85A2B] mr-4"></div>
                Principios Institucionales
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {[
                  "Respeto a la dignidad humana",
                  "Libertad",
                  "Autonomía",
                  "Cuidado del entorno",
                  "Participación democrática",
                  "Disciplina",
                  "Mejoramiento continuo",
                  "Amor a la patria",
                ].map((principio, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-[#E85A2B] rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700 font-medium">{principio}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Valores Institucionales */}
          <section>
            <div className="bg-white rounded-lg shadow-lg p-8 h-full">
              <h2 className="text-2xl font-bold text-[#E85A2B] mb-6 flex items-center">
                <div className="w-2 h-6 bg-[#E85A2B] mr-4"></div>
                Valores Institucionales
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {["Fe", "Justicia", "Compromiso", "Respeto", "Fraternidad", "Servicio", "Honestidad"].map(
                  (valor, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 bg-[#E85A2B] rounded-full flex-shrink-0"></div>
                      <span className="text-gray-700 font-medium">{valor}</span>
                    </div>
                  ),
                )}
              </div>
            </div>
          </section>
        </div>
      </div>

      <PQRButton />
    </div>
  )
}
