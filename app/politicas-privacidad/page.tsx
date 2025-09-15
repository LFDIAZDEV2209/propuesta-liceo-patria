import { Navbar } from "@/components/navbar"

export default function PoliticasPrivacidadPage() {
  return (
    <div className="bg-gray-50">
      <Navbar />
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <div className="text-center p-8 bg-white rounded-lg shadow-lg max-w-md mx-4">
          <div className="text-6xl mb-4">🔒</div>
          <h1 className="text-2xl font-bold text-[#E85A2B] mb-4">Políticas y Privacidad</h1>
          <p className="text-gray-600 text-lg">Aquí irá la vista de Políticas y Privacidad</p>
        </div>
      </div>
    </div>
  )
}
