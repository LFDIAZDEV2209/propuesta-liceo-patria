import { Button } from "@/components/ui/button"
import { Clock, Users } from "lucide-react"

export function ScheduleSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-balance">Horarios Académicos</h2>
          <p className="text-lg text-gray-700 text-balance">
            Consulta los horarios de clases por nivel educativo y jornada académica
          </p>
        </div>

        {/* Academic Schedule Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button className="px-6 py-2 bg-[#E85A2B] text-white rounded-md font-medium">Jornada Mañana</button>
            <button className="px-6 py-2 text-gray-600 hover:text-gray-900 rounded-md font-medium">
              Jornada Tarde
            </button>
          </div>
        </div>

        {/* Schedule Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-[#E85A2B]">PREESCOLAR</h3>
              <span className="bg-[#E85A2B] text-white text-xs px-2 py-1 rounded">Mañana</span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="h-5 w-5 text-gray-500" />
              <span className="text-lg font-semibold">6:45 A 11:15 AM</span>
            </div>
            <p className="text-gray-600 text-sm">Actividades lúdicas y pedagógicas</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-[#E85A2B]">PRIMARIA</h3>
              <span className="bg-[#E85A2B] text-white text-xs px-2 py-1 rounded">Mañana</span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="h-5 w-5 text-gray-500" />
              <span className="text-lg font-semibold">7:30 A 11:30 AM</span>
            </div>
            <p className="text-gray-600 text-sm">
              Para inglés e informática de 3°, 4° y 5° según horario establecido para cada curso
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-[#E85A2B]">SECUNDARIA</h3>
              <span className="bg-[#E85A2B] text-white text-xs px-2 py-1 rounded">Mañana</span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="h-5 w-5 text-gray-500" />
              <span className="text-lg font-semibold">6:00 A 12:30 PM</span>
            </div>
            <p className="text-gray-600 text-sm">
              Los jueves ENTRAN los estudiantes a las 7:00 AM y los viernes SALEN a las 12:00 M
            </p>
          </div>
        </div>

        {/* Parent Attention Hours */}
        <div className="bg-gray-50 rounded-xl p-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="h-6 w-6 text-[#E85A2B]" />
              <h3 className="text-2xl font-bold text-gray-900">Horarios de Atención a Padres de Familia</h3>
            </div>
            <p className="text-gray-600">Horarios disponibles para consultas y reuniones con padres de familia</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-16 h-16 bg-[#E85A2B]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-[#E85A2B]" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Jornada Mañana</h4>
              <p className="text-2xl font-bold text-[#E85A2B] mb-2">8:00 AM - 11:00 AM</p>
              <p className="text-gray-600 mb-4">Lunes a Viernes</p>
              <Button className="bg-[#E85A2B] hover:bg-[#d14d20] text-white w-full">Ver Más</Button>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-16 h-16 bg-[#E85A2B]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-[#E85A2B]" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Jornada Tarde</h4>
              <p className="text-2xl font-bold text-[#E85A2B] mb-2">2:00 PM - 5:00 PM</p>
              <p className="text-gray-600 mb-4">Lunes a Viernes</p>
              <Button className="bg-[#E85A2B] hover:bg-[#d14d20] text-white w-full">Ver Más</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
