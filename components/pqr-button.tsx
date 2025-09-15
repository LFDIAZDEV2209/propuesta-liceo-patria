"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { X, Copy, CheckCircle, AlertCircle, Clock, ArrowLeft } from "lucide-react"
import { Dialog, DialogContent } from "@/components/ui/dialog"

type PQRStep = "selection" | "create" | "check" | "confirmation" | "status"

interface TicketStatus {
  id: string
  status: "received" | "in-progress" | "resolved" | "closed"
  createdAt: string
  updatedAt: string
  description: string
  timeline: Array<{
    status: string
    date: string
    description: string
  }>
}

export function PQRButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentStep, setCurrentStep] = useState<PQRStep>("selection")
  const [ticketNumber, setTicketNumber] = useState("")
  const [searchTicket, setSearchTicket] = useState("")
  const [ticketStatus, setTicketStatus] = useState<TicketStatus | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    mobile: "",
    studentId: "",
    type: "",
    subject: "",
    comments: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const resetModal = () => {
    setCurrentStep("selection")
    setTicketNumber("")
    setSearchTicket("")
    setTicketStatus(null)
    setFormData({
      name: "",
      email: "",
      phone: "",
      mobile: "",
      studentId: "",
      type: "",
      subject: "",
      comments: "",
    })
    setErrors({})
  }

  const handleClose = () => {
    setIsOpen(false)
    setTimeout(resetModal, 300) // Reset after animation
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = "El nombre es obligatorio"
    if (!formData.email.trim()) newErrors.email = "El email es obligatorio"
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email inválido"
    if (!formData.subject.trim()) newErrors.subject = "El asunto es obligatorio"
    if (!formData.comments.trim()) newErrors.comments = "Los comentarios son obligatorios"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmitPQR = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      const newTicketNumber = `PQR-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 999999) + 1).padStart(6, "0")}`
      setTicketNumber(newTicketNumber)
      setCurrentStep("confirmation")
      setIsLoading(false)
    }, 2000)
  }

  const handleCheckTicket = async () => {
    if (!searchTicket.trim()) return

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      // Mock response - in real app, this would be an API call
      if (searchTicket.includes("PQR-")) {
        setTicketStatus({
          id: searchTicket,
          status: "in-progress",
          createdAt: "2024-01-15",
          updatedAt: "2024-01-16",
          description: "Su solicitud está siendo revisada por nuestro equipo",
          timeline: [
            { status: "Recibido", date: "2024-01-15", description: "PQR registrado en el sistema" },
            { status: "En proceso", date: "2024-01-16", description: "Asignado al departamento correspondiente" },
          ],
        })
        setCurrentStep("status")
      } else {
        setErrors({ ticket: "No encontramos este ticket. Verifica el código e inténtalo nuevamente." })
      }
      setIsLoading(false)
    }, 1500)
  }

  const copyTicketNumber = () => {
    navigator.clipboard.writeText(ticketNumber)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "received":
        return "text-blue-600"
      case "in-progress":
        return "text-yellow-600"
      case "resolved":
        return "text-green-600"
      case "closed":
        return "text-gray-600"
      default:
        return "text-gray-600"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "received":
        return <Clock className="h-4 w-4" />
      case "in-progress":
        return <AlertCircle className="h-4 w-4" />
      case "resolved":
        return <CheckCircle className="h-4 w-4" />
      case "closed":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-[#E85A2B] hover:bg-[#d14d20] text-white rounded-full px-6 py-3 shadow-lg transition-all duration-200 z-50 active:scale-95 font-semibold text-sm"
      >
        PQR
      </button>

      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="bg-white max-w-2xl w-[95vw] max-h-[90vh] overflow-y-auto mx-auto p-0 border-0">
          <div className="p-6">
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1 z-10"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Selection Step */}
            {currentStep === "selection" && (
              <div>
                <h2 className="text-2xl font-bold text-[#E85A2B] mb-6">Peticiones, Quejas y Reclamos</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={() => setCurrentStep("create")}
                    className="p-6 border-2 border-[#E85A2B] rounded-lg hover:bg-[#E85A2B]/5 transition-colors text-left group"
                  >
                    <div className="text-lg font-semibold text-[#E85A2B] mb-2">Realizar PQR</div>
                    <p className="text-gray-600 text-sm">Diligencia el formulario para generar un nuevo ticket PQR</p>
                  </button>

                  <button
                    onClick={() => setCurrentStep("check")}
                    className="p-6 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left group"
                  >
                    <div className="text-lg font-semibold text-gray-700 mb-2">Ya tengo un ticket</div>
                    <p className="text-gray-600 text-sm">Consulta el estado de tu PQR existente</p>
                  </button>
                </div>
              </div>
            )}

            {/* Create PQR Step */}
            {currentStep === "create" && (
              <div>
                <div className="flex items-center mb-6">
                  <button onClick={() => setCurrentStep("selection")} className="mr-3 p-1 hover:bg-gray-100 rounded">
                    <ArrowLeft className="h-5 w-5 text-gray-600" />
                  </button>
                  <h2 className="text-2xl font-bold text-[#E85A2B]">Realizar PQR</h2>
                </div>

                <p className="text-gray-600 mb-6">
                  Completa el formulario para generar tu ticket PQR. Nos pondremos en contacto contigo lo antes posible.
                </p>

                <form onSubmit={handleSubmitPQR} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nombre Completo *</label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ingresa tu nombre completo"
                      className="border-[#E85A2B] border-[1.5px] bg-black/[0.03] focus:ring-[#E85A2B]/20 focus:border-[#E85A2B]"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">E-mail *</label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="tu@email.com"
                      className="border-[#E85A2B] border-[1.5px] bg-black/[0.03] focus:ring-[#E85A2B]/20 focus:border-[#E85A2B]"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Número de teléfono fijo"
                        className="border-[#E85A2B] border-[1.5px] bg-black/[0.03] focus:ring-[#E85A2B]/20 focus:border-[#E85A2B]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Celular</label>
                      <Input
                        type="tel"
                        value={formData.mobile}
                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                        placeholder="Número de celular"
                        className="border-[#E85A2B] border-[1.5px] bg-black/[0.03] focus:ring-[#E85A2B]/20 focus:border-[#E85A2B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">No. Documento Estudiante</label>
                    <Input
                      value={formData.studentId}
                      onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                      placeholder="Número de documento del estudiante"
                      className="border-[#E85A2B] border-[1.5px] bg-black/[0.03] focus:ring-[#E85A2B]/20 focus:border-[#E85A2B]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Solicitud</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-3 py-2 border-[#E85A2B] border-[1.5px] bg-black/[0.03] rounded-md focus:ring-2 focus:ring-[#E85A2B]/20 focus:border-[#E85A2B] focus:outline-none"
                    >
                      <option value="">Selecciona el tipo</option>
                      <option value="peticion">Petición</option>
                      <option value="queja">Queja</option>
                      <option value="reclamo">Reclamo</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asunto *</label>
                    <Input
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Describe brevemente el asunto"
                      className="border-[#E85A2B] border-[1.5px] bg-black/[0.03] focus:ring-[#E85A2B]/20 focus:border-[#E85A2B]"
                    />
                    {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Comentarios *</label>
                    <Textarea
                      value={formData.comments}
                      onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                      placeholder="Describe detalladamente tu petición, queja o reclamo..."
                      rows={4}
                      className="border-[#E85A2B] border-[1.5px] bg-black/[0.03] focus:ring-[#E85A2B]/20 focus:border-[#E85A2B] resize-none"
                    />
                    {errors.comments && <p className="text-red-500 text-xs mt-1">{errors.comments}</p>}
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep("selection")}
                      className="flex-1"
                    >
                      Cancelar
                    </Button>
                    <Button type="submit" disabled={isLoading} className="flex-1 bg-[#E85A2B] hover:bg-[#d14d20]">
                      {isLoading ? "Enviando..." : "Enviar PQR"}
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* Check Ticket Step */}
            {currentStep === "check" && (
              <div>
                <div className="flex items-center mb-6">
                  <button onClick={() => setCurrentStep("selection")} className="mr-3 p-1 hover:bg-gray-100 rounded">
                    <ArrowLeft className="h-5 w-5 text-gray-600" />
                  </button>
                  <h2 className="text-2xl font-bold text-[#E85A2B]">Consultar Ticket</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Número de Ticket</label>
                    <Input
                      value={searchTicket}
                      onChange={(e) => setSearchTicket(e.target.value)}
                      placeholder="PQR-2024-000123"
                      className="border-[#E85A2B] border-[1.5px] bg-black/[0.03] focus:ring-[#E85A2B]/20 focus:border-[#E85A2B]"
                    />
                    {errors.ticket && <p className="text-red-500 text-xs mt-1">{errors.ticket}</p>}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep("selection")}
                      className="flex-1"
                    >
                      Volver
                    </Button>
                    <Button
                      onClick={handleCheckTicket}
                      disabled={isLoading || !searchTicket.trim()}
                      className="flex-1 bg-[#E85A2B] hover:bg-[#d14d20]"
                    >
                      {isLoading ? "Consultando..." : "Consultar Estado"}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Confirmation Step */}
            {currentStep === "confirmation" && (
              <div className="text-center">
                <div className="mb-6">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-[#E85A2B] mb-2">¡Tu PQR ha sido registrado!</h2>
                </div>

                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <p className="text-sm text-gray-600 mb-3">Número de Ticket:</p>
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <code className="text-lg font-mono bg-white px-4 py-2 rounded border">{ticketNumber}</code>
                    <Button
                      onClick={copyTicketNumber}
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-2 bg-transparent"
                    >
                      <Copy className="h-4 w-4" />
                      Copiar
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500">
                    Conserva tu número de ticket. Con este código podrás consultar el estado en la opción "Ya tengo un
                    ticket".
                  </p>
                </div>

                <Button onClick={handleClose} className="w-full bg-[#E85A2B] hover:bg-[#d14d20]">
                  Cerrar
                </Button>
              </div>
            )}

            {/* Status Step */}
            {currentStep === "status" && ticketStatus && (
              <div>
                <div className="flex items-center mb-6">
                  <button onClick={() => setCurrentStep("check")} className="mr-3 p-1 hover:bg-gray-100 rounded">
                    <ArrowLeft className="h-5 w-5 text-gray-600" />
                  </button>
                  <h2 className="text-2xl font-bold text-[#E85A2B]">Estado del Ticket</h2>
                </div>

                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <code className="text-lg font-mono">{ticketStatus.id}</code>
                    <div className={`flex items-center gap-2 ${getStatusColor(ticketStatus.status)}`}>
                      {getStatusIcon(ticketStatus.status)}
                      <span className="font-medium capitalize">{ticketStatus.status.replace("-", " ")}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{ticketStatus.description}</p>

                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900">Línea de tiempo:</h4>
                    {ticketStatus.timeline.map((item, index) => (
                      <div key={index} className="flex gap-3">
                        <div className="flex-shrink-0 w-2 h-2 bg-[#E85A2B] rounded-full mt-2"></div>
                        <div>
                          <div className="flex items-center gap-2 text-sm">
                            <span className="font-medium">{item.status}</span>
                            <span className="text-gray-500">{item.date}</span>
                          </div>
                          <p className="text-xs text-gray-600">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button onClick={() => setCurrentStep("check")} variant="outline" className="flex-1">
                    Volver
                  </Button>
                  <Button onClick={handleClose} className="flex-1 bg-[#E85A2B] hover:bg-[#d14d20]">
                    Cerrar
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
