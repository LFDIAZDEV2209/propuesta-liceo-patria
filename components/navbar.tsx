"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown, Menu, X } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/">
              <img src="/images/logo-liceo-patria.png" alt="Logo Liceo Patria" className="h-12 w-auto" />
            </a>
            <div className="ml-3">
              <h1 className="text-xl font-bold text-[#E85A2B]">LICEO PATRIA</h1>
              <p className="text-xs text-gray-600">Ciencia • Virtud</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-gray-700 hover:text-[#E85A2B] font-medium">
              Inicio
            </a>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-gray-700 hover:text-[#E85A2B] font-medium">
                Institución <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <a href="/nuestro-liceo" className="w-full">
                    Nuestro Liceo
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <a href="/docentes" className="w-full">
                    Docentes
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <a href="/leyes-gobierno" className="w-full">
                    Leyes o Gobierno
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-gray-700 hover:text-[#E85A2B] font-medium">
                Estudiantes <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <a href="/indumentaria" className="w-full">
                    Indumentaria
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <a href="/certificados" className="w-full">
                    Certificados
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-gray-700 hover:text-[#E85A2B] font-medium">
                Documentación Oficial <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <a href="/contrataciones" className="w-full">
                    Contrataciones
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <a href="/politicas-privacidad" className="w-full">
                    Políticas y Privacidad
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <a href="/sgc" className="w-full">
                    SGC
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              asChild
              className="bg-[#E85A2B] hover:bg-[#d14a1f] text-white font-semibold px-6 py-2 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <a href="/admisiones">¡ADMISIONES!</a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a href="/" className="block px-3 py-2 text-gray-700 hover:text-[#E85A2B]">
                Inicio
              </a>
              <div className="px-3 py-2">
                <p className="font-medium text-gray-700 mb-2">Institución</p>
                <div className="pl-4 space-y-1">
                  <a href="/nuestro-liceo" className="block py-1 text-sm text-gray-600 hover:text-[#E85A2B]">
                    Nuestro Liceo
                  </a>
                  <a href="/docentes" className="block py-1 text-sm text-gray-600 hover:text-[#E85A2B]">
                    Docentes
                  </a>
                  <a href="/leyes-gobierno" className="block py-1 text-sm text-gray-600 hover:text-[#E85A2B]">
                    Leyes o Gobierno
                  </a>
                </div>
              </div>
              <div className="px-3 py-2">
                <p className="font-medium text-gray-700 mb-2">Estudiantes</p>
                <div className="pl-4 space-y-1">
                  <a href="/indumentaria" className="block py-1 text-sm text-gray-600 hover:text-[#E85A2B]">
                    Indumentaria
                  </a>
                  <a href="/certificados" className="block py-1 text-sm text-gray-600 hover:text-[#E85A2B]">
                    Certificados
                  </a>
                </div>
              </div>
              <div className="px-3 py-2">
                <p className="font-medium text-gray-700 mb-2">Documentación Oficial</p>
                <div className="pl-4 space-y-1">
                  <a href="/contrataciones" className="block py-1 text-sm text-gray-600 hover:text-[#E85A2B]">
                    Contrataciones
                  </a>
                  <a href="/politicas-privacidad" className="block py-1 text-sm text-gray-600 hover:text-[#E85A2B]">
                    Políticas y Privacidad
                  </a>
                  <a href="/sgc" className="block py-1 text-sm text-gray-600 hover:text-[#E85A2B]">
                    SGC
                  </a>
                </div>
              </div>
              <div className="px-3 py-2">
                <Button
                  asChild
                  className="w-full bg-[#E85A2B] hover:bg-[#d14a1f] text-white font-semibold py-3 rounded-full shadow-lg"
                >
                  <a href="/admisiones">¡ADMISIONES!</a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
