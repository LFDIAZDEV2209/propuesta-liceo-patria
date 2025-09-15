import { Navbar } from "@/components/navbar"

export default function AdmisionesPage() {
  return (
    <div className="bg-gray-50">
      <Navbar />
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <div className="text-center p-8 bg-white rounded-lg shadow-lg max-w-md mx-4">
          <div className="text-6xl mb-4">🎓</div>
          <h1 className="text-2xl font-bold text-[#E85A2B] mb-4">Admisiones</h1>
          <p className="text-gray-600 text-lg">Aquí irá la vista de Admisiones</p>
          <div className="mt-6 text-sm text-gray-500">
            Próximamente: Formulario de inscripción, requisitos, fechas importantes y más información sobre el proceso
            de admisión.
          </div>
        </div>
      </div>
    </div>
  )
}
