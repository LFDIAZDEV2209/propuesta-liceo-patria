"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { AlertCircle, FileText, GraduationCap, Clock, MapPin } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { toast } from "sonner"

export default function CertificadosPage() {
  const [formData, setFormData] = useState({
    tipoCertificado: "",
    nombreSolicitante: "",
    parentesco: "",
    correo: "",
    telefono: "",
    nombreEstudiante: "",
    tipoDocumento: "",
    numeroDocumento: "",
    lugarExpedicion: "",
    gradoCursa: "",
    destinoConstancia: "",
    gradosCertificar: [] as string[],
    anosCursados: [] as string[],
    consentimiento: false,
    consignacionAceptada: false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: string, value: string | boolean | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    // Validaciones comunes
    if (!formData.tipoCertificado) newErrors.tipoCertificado = "Selecciona el tipo de certificado"
    if (!formData.nombreSolicitante) newErrors.nombreSolicitante = "Nombre completo es requerido"
    if (!formData.parentesco) newErrors.parentesco = "Parentesco/Rol es requerido"
    if (!formData.correo) newErrors.correo = "Correo electrónico es requerido"
    if (!formData.telefono) newErrors.telefono = "Teléfono es requerido"
    if (!formData.nombreEstudiante) newErrors.nombreEstudiante = "Nombre del estudiante es requerido"
    if (!formData.tipoDocumento) newErrors.tipoDocumento = "Tipo de documento es requerido"
    if (!formData.numeroDocumento) newErrors.numeroDocumento = "Número de documento es requerido"
    if (!formData.lugarExpedicion) newErrors.lugarExpedicion = "Lugar de expedición es requerido"
    if (!formData.consentimiento) newErrors.consentimiento = "Debes autorizar el tratamiento de datos"

    // Validaciones específicas por tipo
    if (formData.tipoCertificado === "constancia" && !formData.gradoCursa) {
      newErrors.gradoCursa = "Grado que cursa es requerido"
    }

    if (formData.tipoCertificado === "certificacion") {
      if (formData.gradosCertificar.length === 0) newErrors.gradosCertificar = "Selecciona al menos un grado"
      if (formData.anosCursados.length === 0) newErrors.anosCursados = "Selecciona al menos un año"
      if (!formData.consignacionAceptada) newErrors.consignacionAceptada = "Debes aceptar realizar la consignación"
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (formData.correo && !emailRegex.test(formData.correo)) {
      newErrors.correo = "Formato de correo inválido"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error("Por favor corrige los errores en el formulario")
      return
    }

    setIsSubmitting(true)

    // Simular envío
    setTimeout(() => {
      const numeroSolicitud = Math.random().toString(36).substr(2, 9).toUpperCase()
      setIsSubmitting(false)

      toast.success("¡Solicitud registrada exitosamente!", {
        description: `Número de solicitud: ${numeroSolicitud}. Entrega en 3 días hábiles. Debes acercarte al colegio con tus soportes para retirar el documento.`,
      })

      // Limpiar formulario
      setFormData({
        tipoCertificado: "",
        nombreSolicitante: "",
        parentesco: "",
        correo: "",
        telefono: "",
        nombreEstudiante: "",
        tipoDocumento: "",
        numeroDocumento: "",
        lugarExpedicion: "",
        gradoCursa: "",
        destinoConstancia: "",
        gradosCertificar: [],
        anosCursados: [],
        consentimiento: false,
        consignacionAceptada: false,
      })
    }, 2000)
  }

  const handleGradosCertificarChange = (grado: string, checked: boolean) => {
    const newGrados = checked
      ? [...formData.gradosCertificar, grado]
      : formData.gradosCertificar.filter((g) => g !== grado)
    handleInputChange("gradosCertificar", newGrados)
  }

  const handleAnosCursadosChange = (ano: string, checked: boolean) => {
    const newAnos = checked ? [...formData.anosCursados, ano] : formData.anosCursados.filter((a) => a !== ano)
    handleInputChange("anosCursados", newAnos)
  }

  return (
    <div className="bg-gray-50">
      <Navbar />

      {/* Aviso fijo */}
      <div className="bg-[#E85A2B] text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center text-center">
            <Clock className="h-5 w-5 mr-2 flex-shrink-0" />
            <p className="text-sm font-medium">
              Tiempo de entrega: 3 días hábiles desde la solicitud. Entrega y pagos únicamente de forma presencial en el
              colegio.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Encabezado */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Solicitud de Certificados</h1>
          <p className="text-lg text-gray-600 mb-6">Gestiona Constancias de estudio y Certificaciones de notas.</p>

          <Alert className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-left">
              <strong>Nota operativa:</strong> Este trámite no requiere subir archivos ni descargar PDF. Tras enviar el
              formulario, debes acercarte al colegio para completar el proceso y retirar tu documento.
            </AlertDescription>
          </Alert>
        </div>

        {/* Formulario */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Formulario de Solicitud
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Selector de tipo */}
              <div>
                <Label htmlFor="tipoCertificado">Tipo de Certificado *</Label>
                <Select
                  value={formData.tipoCertificado}
                  onValueChange={(value) => handleInputChange("tipoCertificado", value)}
                >
                  <SelectTrigger className={errors.tipoCertificado ? "border-red-500" : ""}>
                    <SelectValue placeholder="Selecciona el tipo de certificado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="constancia">Constancia de estudio</SelectItem>
                    <SelectItem value="certificacion">Certificación de notas</SelectItem>
                  </SelectContent>
                </Select>
                {errors.tipoCertificado && <p className="text-red-500 text-sm mt-1">{errors.tipoCertificado}</p>}
              </div>

              {/* Datos del solicitante */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Datos del Solicitante</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nombreSolicitante">Nombre Completo *</Label>
                    <Input
                      id="nombreSolicitante"
                      value={formData.nombreSolicitante}
                      onChange={(e) => handleInputChange("nombreSolicitante", e.target.value)}
                      className={errors.nombreSolicitante ? "border-red-500" : ""}
                    />
                    {errors.nombreSolicitante && (
                      <p className="text-red-500 text-sm mt-1">{errors.nombreSolicitante}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="parentesco">Parentesco/Rol *</Label>
                    <Select
                      value={formData.parentesco}
                      onValueChange={(value) => handleInputChange("parentesco", value)}
                    >
                      <SelectTrigger className={errors.parentesco ? "border-red-500" : ""}>
                        <SelectValue placeholder="Selecciona tu relación" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="estudiante">Estudiante</SelectItem>
                        <SelectItem value="padre">Padre/Madre/Acudiente</SelectItem>
                        <SelectItem value="egresado">Egresado</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.parentesco && <p className="text-red-500 text-sm mt-1">{errors.parentesco}</p>}
                  </div>

                  <div>
                    <Label htmlFor="correo">Correo Electrónico *</Label>
                    <Input
                      id="correo"
                      type="email"
                      value={formData.correo}
                      onChange={(e) => handleInputChange("correo", e.target.value)}
                      className={errors.correo ? "border-red-500" : ""}
                    />
                    {errors.correo && <p className="text-red-500 text-sm mt-1">{errors.correo}</p>}
                  </div>

                  <div>
                    <Label htmlFor="telefono">Teléfono *</Label>
                    <Input
                      id="telefono"
                      value={formData.telefono}
                      onChange={(e) => handleInputChange("telefono", e.target.value)}
                      className={errors.telefono ? "border-red-500" : ""}
                    />
                    {errors.telefono && <p className="text-red-500 text-sm mt-1">{errors.telefono}</p>}
                  </div>
                </div>
              </div>

              {/* Datos del estudiante */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Datos del Estudiante/Egresado</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nombreEstudiante">Nombre Completo *</Label>
                    <Input
                      id="nombreEstudiante"
                      value={formData.nombreEstudiante}
                      onChange={(e) => handleInputChange("nombreEstudiante", e.target.value)}
                      className={errors.nombreEstudiante ? "border-red-500" : ""}
                    />
                    {errors.nombreEstudiante && <p className="text-red-500 text-sm mt-1">{errors.nombreEstudiante}</p>}
                  </div>

                  <div>
                    <Label htmlFor="tipoDocumento">Tipo de Documento *</Label>
                    <Select
                      value={formData.tipoDocumento}
                      onValueChange={(value) => handleInputChange("tipoDocumento", value)}
                    >
                      <SelectTrigger className={errors.tipoDocumento ? "border-red-500" : ""}>
                        <SelectValue placeholder="Selecciona tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="TI">Tarjeta de Identidad (TI)</SelectItem>
                        <SelectItem value="CC">Cédula de Ciudadanía (CC)</SelectItem>
                        <SelectItem value="CE">Cédula de Extranjería (CE)</SelectItem>
                        <SelectItem value="PA">Pasaporte (PA)</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.tipoDocumento && <p className="text-red-500 text-sm mt-1">{errors.tipoDocumento}</p>}
                  </div>

                  <div>
                    <Label htmlFor="numeroDocumento">Número de Documento *</Label>
                    <Input
                      id="numeroDocumento"
                      value={formData.numeroDocumento}
                      onChange={(e) => handleInputChange("numeroDocumento", e.target.value)}
                      className={errors.numeroDocumento ? "border-red-500" : ""}
                    />
                    {errors.numeroDocumento && <p className="text-red-500 text-sm mt-1">{errors.numeroDocumento}</p>}
                  </div>

                  <div>
                    <Label htmlFor="lugarExpedicion">Lugar de Expedición *</Label>
                    <Input
                      id="lugarExpedicion"
                      value={formData.lugarExpedicion}
                      onChange={(e) => handleInputChange("lugarExpedicion", e.target.value)}
                      className={errors.lugarExpedicion ? "border-red-500" : ""}
                    />
                    {errors.lugarExpedicion && <p className="text-red-500 text-sm mt-1">{errors.lugarExpedicion}</p>}
                  </div>
                </div>
              </div>

              {/* Campos específicos por tipo */}
              {formData.tipoCertificado === "constancia" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Información de la Constancia</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="gradoCursa">Grado que Cursa (año actual) *</Label>
                      <Select
                        value={formData.gradoCursa}
                        onValueChange={(value) => handleInputChange("gradoCursa", value)}
                      >
                        <SelectTrigger className={errors.gradoCursa ? "border-red-500" : ""}>
                          <SelectValue placeholder="Selecciona el grado" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="preescolar">Preescolar</SelectItem>
                          <SelectItem value="1">Primero</SelectItem>
                          <SelectItem value="2">Segundo</SelectItem>
                          <SelectItem value="3">Tercero</SelectItem>
                          <SelectItem value="4">Cuarto</SelectItem>
                          <SelectItem value="5">Quinto</SelectItem>
                          <SelectItem value="6">Sexto</SelectItem>
                          <SelectItem value="7">Séptimo</SelectItem>
                          <SelectItem value="8">Octavo</SelectItem>
                          <SelectItem value="9">Noveno</SelectItem>
                          <SelectItem value="10">Décimo</SelectItem>
                          <SelectItem value="11">Once</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.gradoCursa && <p className="text-red-500 text-sm mt-1">{errors.gradoCursa}</p>}
                    </div>

                    <div>
                      <Label htmlFor="destinoConstancia">Destino de la Constancia (opcional)</Label>
                      <Input
                        id="destinoConstancia"
                        value={formData.destinoConstancia}
                        onChange={(e) => handleInputChange("destinoConstancia", e.target.value)}
                        placeholder="Ej: Familias en Acción, Universidad, etc."
                      />
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-800 mb-2">
                      <strong>Nota de estampilla:</strong> Por cada constancia se requiere una estampilla (Casa del
                      Libro Total). Constancias dirigidas a Familias en Acción no requieren estampilla.
                    </p>
                    {formData.destinoConstancia?.toLowerCase().includes("familias en acción") && (
                      <p className="text-sm text-green-700 font-medium">✓ No requiere estampilla</p>
                    )}
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-700">
                      <strong>Mensaje de entrega/pago:</strong> Acércate al colegio para presentar la estampilla (si
                      aplica) y retirar tu constancia.
                    </p>
                  </div>
                </div>
              )}

              {formData.tipoCertificado === "certificacion" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Información de la Certificación</h3>

                  <div>
                    <Label>Grado(s) a Certificar *</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                      {["Preescolar", "1°", "2°", "3°", "4°", "5°", "6°", "7°", "8°", "9°", "10°", "11°"].map(
                        (grado) => (
                          <div key={grado} className="flex items-center space-x-2">
                            <Checkbox
                              id={`grado-${grado}`}
                              checked={formData.gradosCertificar.includes(grado)}
                              onCheckedChange={(checked) => handleGradosCertificarChange(grado, checked as boolean)}
                            />
                            <Label htmlFor={`grado-${grado}`} className="text-sm">
                              {grado}
                            </Label>
                          </div>
                        ),
                      )}
                    </div>
                    {errors.gradosCertificar && <p className="text-red-500 text-sm mt-1">{errors.gradosCertificar}</p>}
                  </div>

                  <div>
                    <Label>Año(s) Cursados *</Label>
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mt-2">
                      {Array.from({ length: 15 }, (_, i) => (2010 + i).toString()).map((ano) => (
                        <div key={ano} className="flex items-center space-x-2">
                          <Checkbox
                            id={`ano-${ano}`}
                            checked={formData.anosCursados.includes(ano)}
                            onCheckedChange={(checked) => handleAnosCursadosChange(ano, checked as boolean)}
                          />
                          <Label htmlFor={`ano-${ano}`} className="text-sm">
                            {ano}
                          </Label>
                        </div>
                      ))}
                    </div>
                    {errors.anosCursados && <p className="text-red-500 text-sm mt-1">{errors.anosCursados}</p>}
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="font-medium text-yellow-800 mb-2">Instrucciones:</h4>
                    <ul className="text-sm text-yellow-700 space-y-1">
                      <li>• Una estampilla por cada certificado (Casa del Libro Total).</li>
                      <li>
                        • Consignación de $4.100 por cada certificado en Banco Davivienda, Cuenta de Ahorros N.°
                        046400202266.
                      </li>
                    </ul>
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="consignacionAceptada"
                      checked={formData.consignacionAceptada}
                      onCheckedChange={(checked) => handleInputChange("consignacionAceptada", checked)}
                      className={errors.consignacionAceptada ? "border-red-500" : ""}
                    />
                    <Label htmlFor="consignacionAceptada" className="text-sm">
                      Entiendo que debo realizar la consignación y presentar el soporte de forma presencial para retirar
                      mis certificados. *
                    </Label>
                  </div>
                  {errors.consignacionAceptada && (
                    <p className="text-red-500 text-sm mt-1">{errors.consignacionAceptada}</p>
                  )}

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-700">
                      <strong>Mensaje de entrega/pago:</strong> Tras la consignación y estampillas, acércate al colegio
                      con los soportes para retirar tu certificado.
                    </p>
                  </div>
                </div>
              )}

              {/* Consentimiento */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Consentimiento y Envío</h3>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="consentimiento"
                    checked={formData.consentimiento}
                    onCheckedChange={(checked) => handleInputChange("consentimiento", checked)}
                    className={errors.consentimiento ? "border-red-500" : ""}
                  />
                  <Label htmlFor="consentimiento" className="text-sm">
                    Autorizo el tratamiento de mis datos para la gestión de esta solicitud. *
                  </Label>
                </div>
                {errors.consentimiento && <p className="text-red-500 text-sm mt-1">{errors.consentimiento}</p>}

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button type="submit" className="bg-[#E85A2B] hover:bg-[#d14d1f] flex-1" disabled={isSubmitting}>
                    {isSubmitting ? "Enviando..." : "Enviar Solicitud"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setFormData({
                        tipoCertificado: "",
                        nombreSolicitante: "",
                        parentesco: "",
                        correo: "",
                        telefono: "",
                        nombreEstudiante: "",
                        tipoDocumento: "",
                        numeroDocumento: "",
                        lugarExpedicion: "",
                        gradoCursa: "",
                        destinoConstancia: "",
                        gradosCertificar: [],
                        anosCursados: [],
                        consentimiento: false,
                        consignacionAceptada: false,
                      })
                      setErrors({})
                    }}
                    className="flex-1"
                  >
                    Limpiar Formulario
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* FAQ */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <GraduationCap className="h-5 w-5 mr-2" />
              Preguntas Frecuentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">¿Dónde compro la estampilla?</h4>
                  <p className="text-sm text-gray-600">Casa del Libro Total.</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">¿Valor por certificado?</h4>
                  <p className="text-sm text-gray-600">$4.100 por certificado (solo Certificación de notas).</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">¿Excepción de estampilla?</h4>
                  <p className="text-sm text-gray-600">Familias en Acción (constancias).</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">¿Plazo de entrega?</h4>
                  <p className="text-sm text-gray-600">3 días hábiles.</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">¿Cómo retiro el documento?</h4>
                  <p className="text-sm text-gray-600">Presencial en el colegio con soportes (si aplican).</p>
                </div>

                <div className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 text-[#E85A2B] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Ubicación</h4>
                    <p className="text-sm text-gray-600">Carrera 4, Bucaramanga</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
