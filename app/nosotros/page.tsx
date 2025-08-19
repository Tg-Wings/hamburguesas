"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Sun, Moon } from "lucide-react"
import Link from "next/link"

export default function NosotrosPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(true)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }

  return (
    <div
      className={`min-h-screen ${
        isDarkMode
          ? "bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white"
          : "bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 text-gray-900"
      }`}
    >
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-1000 ${isLoaded ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
      >
        <div
          className={`${
            isDarkMode ? "bg-black/80" : "bg-gradient-to-r from-yellow-400/80 to-red-500/80"
          } backdrop-blur-md border-b ${isDarkMode ? "border-yellow-500/20" : "border-red-600/30"}`}
        >
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-EID38l4797DnflaN1GO6WpoL0LTUGr.png"
                  alt="TG Wings Logo"
                  className="h-12 w-auto"
                />
              </Link>

              <nav className="hidden md:flex items-center space-x-8">
                <Link
                  href="/"
                  className={`hover:text-white transition-colors duration-300 ${isDarkMode ? "text-gray-300" : "text-white"}`}
                >
                  INICIO
                </Link>
                <span className={`${isDarkMode ? "text-yellow-400" : "text-white"} font-semibold`}>NOSOTROS</span>
              </nav>

              <div className="flex items-center space-x-4">
                <Button
                  onClick={toggleTheme}
                  variant="outline"
                  size="sm"
                  className={`hidden md:flex items-center gap-2 ${
                    isDarkMode
                      ? "border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black bg-transparent"
                      : "border-white text-white hover:bg-white hover:text-red-600 bg-transparent"
                  } transition-all duration-300`}
                >
                  {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  {isDarkMode ? "Modo Claro" : "Modo Oscuro"}
                </Button>

                <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                  {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Nosotros Section */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              <span
                className={`${
                  isDarkMode
                    ? "bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500"
                    : "bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600"
                } bg-clip-text text-transparent`}
              >
                Nosotros
              </span>
            </h1>
            <p
              className={`text-xl ${isDarkMode ? "text-gray-300" : "text-gray-700"} max-w-3xl mx-auto leading-relaxed`}
            >
              Conoce la historia detrás de las mejores hamburguesas de la ciudad y el equipo apasionado que hace posible
              cada experiencia culinaria única.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div
              className={`space-y-6 transition-all duration-1000 delay-300 ${isLoaded ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}`}
            >
              <h2 className="text-4xl font-bold mb-6">
                <span className={isDarkMode ? "text-white" : "text-gray-900"}>Nuestra Historia</span>
              </h2>
              <p className={`text-lg ${isDarkMode ? "text-gray-300" : "text-gray-700"} leading-relaxed`}>
                Desde 2015, TG Wings ha sido el destino favorito para los amantes de las hamburguesas gourmet.
                Comenzamos como un pequeño food truck con una gran pasión: crear las hamburguesas más deliciosas usando
                ingredientes frescos y de la más alta calidad.
              </p>
              <p className={`text-lg ${isDarkMode ? "text-gray-300" : "text-gray-700"} leading-relaxed`}>
                Hoy, somos reconocidos por nuestra dedicación a la excelencia culinaria y nuestro compromiso con brindar
                una experiencia gastronómica única. Cada hamburguesa es preparada con amor y los mejores ingredientes
                locales que hacen de TG Wings una marca única.
              </p>
              <p className={`text-lg ${isDarkMode ? "text-gray-300" : "text-gray-700"} leading-relaxed`}>
                Nuestro equipo de chefs especializados trabaja día a día para innovar y perfeccionar nuestras recetas,
                manteniendo siempre el sabor auténtico que nos caracteriza y nos ha convertido en la referencia de
                hamburguesas gourmet TG Wings en la ciudad.
              </p>
            </div>

            <div
              className={`relative transition-all duration-1000 delay-500 ${isLoaded ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
            >
              <div className="relative">
                <div
                  className={`absolute inset-0 ${
                    isDarkMode
                      ? "bg-gradient-to-r from-yellow-500/20 to-red-500/20"
                      : "bg-gradient-to-r from-yellow-400/30 to-red-400/30"
                  } rounded-2xl blur-2xl`}
                ></div>
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-EID38l4797DnflaN1GO6WpoL0LTUGr.png"
                  alt="TG Wings Logo"
                  className="relative z-10 w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div
            className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 transition-all duration-1000 delay-700 ${isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 backdrop-blur-sm border border-yellow-500/20">
              <div
                className={`text-5xl font-bold ${
                  isDarkMode
                    ? "bg-gradient-to-r from-yellow-400 to-orange-500"
                    : "bg-gradient-to-r from-yellow-600 to-orange-600"
                } bg-clip-text text-transparent mb-2`}
              >
                8+
              </div>
              <div className={`text-lg ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>Años de experiencia</div>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-sm border border-orange-500/20">
              <div
                className={`text-5xl font-bold ${
                  isDarkMode
                    ? "bg-gradient-to-r from-orange-400 to-red-500"
                    : "bg-gradient-to-r from-orange-600 to-red-600"
                } bg-clip-text text-transparent mb-2`}
              >
                50K+
              </div>
              <div className={`text-lg ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>Clientes satisfechos</div>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-red-500/10 to-yellow-500/10 backdrop-blur-sm border border-red-500/20">
              <div
                className={`text-5xl font-bold ${
                  isDarkMode
                    ? "bg-gradient-to-r from-red-400 to-yellow-500"
                    : "bg-gradient-to-r from-red-600 to-yellow-600"
                } bg-clip-text text-transparent mb-2`}
              >
                15+
              </div>
              <div className={`text-lg ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>Especialidades únicas</div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid lg:grid-cols-2 gap-12">
            <div
              className={`p-8 rounded-2xl ${
                isDarkMode
                  ? "bg-gradient-to-br from-yellow-500/5 to-orange-500/5 border border-yellow-500/20"
                  : "bg-gradient-to-br from-yellow-100/50 to-orange-100/50 border border-yellow-300/30"
              } transition-all duration-1000 delay-900 ${isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              <h3
                className={`text-3xl font-bold mb-4 ${
                  isDarkMode
                    ? "bg-gradient-to-r from-yellow-400 to-orange-500"
                    : "bg-gradient-to-r from-yellow-600 to-orange-600"
                } bg-clip-text text-transparent`}
              >
                Nuestra Misión
              </h3>
              <p className={`text-lg ${isDarkMode ? "text-gray-300" : "text-gray-700"} leading-relaxed`}>
                Crear experiencias culinarias excepcionales a través de hamburguesas gourmet preparadas con ingredientes
                frescos y de la más alta calidad, brindando un servicio cálido y memorable a cada cliente.
              </p>
            </div>

            <div
              className={`p-8 rounded-2xl ${
                isDarkMode
                  ? "bg-gradient-to-br from-orange-500/5 to-red-500/5 border border-orange-500/20"
                  : "bg-gradient-to-br from-orange-100/50 to-red-100/50 border border-orange-300/30"
              } transition-all duration-1000 delay-1100 ${isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              <h3
                className={`text-3xl font-bold mb-4 ${
                  isDarkMode
                    ? "bg-gradient-to-r from-orange-400 to-red-500"
                    : "bg-gradient-to-r from-orange-600 to-red-600"
                } bg-clip-text text-transparent`}
              >
                Nuestra Visión
              </h3>
              <p className={`text-lg ${isDarkMode ? "text-gray-300" : "text-gray-700"} leading-relaxed`}>
                Ser reconocidos como la cadena de hamburguesas gourmet líder, expandiendo nuestra pasión por la
                excelencia culinaria y estableciendo nuevos estándares en la industria gastronómica.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
