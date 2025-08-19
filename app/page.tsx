"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Sun, Moon, Play, SkipForward } from "lucide-react"
import Link from "next/link"

export default function BurgerHaven() {
  const [showIntro, setShowIntro] = useState(true)
  const [videoEnded, setVideoEnded] = useState(false)

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [selectedMainImage, setSelectedMainImage] = useState("/gourmet-burger-flames.png")
  const [imageTransitioning, setImageTransitioning] = useState(false)
  const [textTransitioning, setTextTransitioning] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalImageTransitioning, setModalImageTransitioning] = useState(false)
  const [modalTextTransitioning, setModalTextTransitioning] = useState(false)

  useEffect(() => {
    if (!showIntro) {
      setIsLoaded(true)
    }
  }, [showIntro])

  const skipIntro = () => {
    setShowIntro(false)
    setVideoEnded(true)
  }

  const handleVideoEnd = () => {
    setVideoEnded(true)
    setTimeout(() => {
      setShowIntro(false)
    }, 500)
  }

  const selectableImages = [
    {
      name: "Gourmet Flames",
      image: "/gourmet-burger-flames.png",
      title: "LA ÚLTIMA BURGER TG WINGS",
      description:
        "Nuestra hamburguesa insignia con carne premium, queso derretido y nuestra salsa secreta TG Wings que despertará todos tus sentidos con cada bocado.",
    },
    {
      name: "Classic Beef",
      image: "/classic-beef-burger.png",
      title: "LA EXQUISITA BURGER TG WINGS",
      description:
        "Una experiencia clásica reinventada con carne 100% angus, vegetales frescos y el toque especial que solo TG Wings puede ofrecer.",
    },
    {
      name: "BBQ Bacon",
      image: "/bbq-bacon-burger-onion-rings.png",
      title: "LA SUPREMA BURGER TG WINGS",
      description:
        "Bacon crujiente, salsa BBQ artesanal y aros de cebolla dorados que hacen de esta burger una experiencia gastronómica única de TG Wings.",
    },
    {
      name: "Double Cheese",
      image: "/double-cheeseburger-pickles.png",
      title: "LA DELICIOSA BURGER TG WINGS",
      description:
        "Doble porción de queso premium derretido, pepinillos crujientes y la receta secreta que convierte cada bocado en una explosión de sabor TG Wings.",
    },
  ]

  const currentBurger = selectableImages.find((burger) => burger.image === selectedMainImage) || selectableImages[0]

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }

  const handleImageChange = (newImage: string) => {
    if (newImage !== selectedMainImage) {
      // Check if it's mobile view
      const isMobile = window.innerWidth < 1024

      if (isMobile) {
        setSelectedMainImage(newImage)
        setIsModalOpen(true)
      } else {
        // Desktop behavior remains the same
        setTextTransitioning(true)
        setImageTransitioning(true)

        setTimeout(() => {
          setSelectedMainImage(newImage)
          setImageTransitioning(false)
        }, 150)

        setTimeout(() => {
          setTextTransitioning(false)
        }, 300)
      }
    } else if (window.innerWidth < 1024) {
      // If same image is clicked on mobile, still open modal
      setIsModalOpen(true)
    }
  }

  const handleModalImageChange = (newImage: string) => {
    if (newImage !== selectedMainImage) {
      setModalImageTransitioning(true)
      setModalTextTransitioning(true)

      setTimeout(() => {
        setSelectedMainImage(newImage)
        setModalImageTransitioning(false)
      }, 200)

      setTimeout(() => {
        setModalTextTransitioning(false)
      }, 400)
    }
  }

  if (showIntro) {
    return (
      <div className="fixed inset-0 z-[200] bg-black flex items-center justify-center">
        {/* Video Container */}
        <div className="relative w-full h-full flex items-center justify-center">
          <video
            className="max-w-full max-h-full object-contain"
            autoPlay
            muted
            playsInline
            onEnded={handleVideoEnd}
            src="/intro-video.mp4"
            style={{
              width: "auto",
              height: "auto",
              maxWidth: "100vw",
              maxHeight: "100vh",
            }}
          >
            {/* Fallback for browsers that don't support video */}
            <div className="w-full h-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 flex items-center justify-center">
              <div className="text-center text-white space-y-4">
                <div className="animate-pulse">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-EID38l4797DnflaN1GO6WpoL0LTUGr.png"
                    alt="TG Wings Logo"
                    className="h-32 w-auto mx-auto mb-8"
                  />
                </div>
                <h1 className="text-6xl font-bold mb-4">TG WINGS</h1>
                <p className="text-2xl">Bienvenido a la experiencia definitiva</p>
                <div className="flex items-center justify-center mt-8">
                  <Play className="h-8 w-8 animate-bounce" />
                </div>
              </div>
            </div>
          </video>

          {/* Skip Button */}
          <button
            onClick={skipIntro}
            className="absolute top-8 right-8 bg-black/50 hover:bg-black/70 text-white px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
          >
            <SkipForward className="h-5 w-5" />
            Saltar Intro
          </button>

          {/* Loading indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-white rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-white rounded-full animate-bounce delay-100"></div>
              <div className="w-3 h-3 bg-white rounded-full animate-bounce delay-200"></div>
            </div>
          </div>

          {/* Fade out overlay when video ends */}
          {videoEnded && <div className="absolute inset-0 bg-black animate-in fade-in duration-500"></div>}
        </div>
      </div>
    )
  }

  return (
    <div
      className={`min-h-screen ${
        isDarkMode
          ? "bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white"
          : "bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 text-gray-900"
      } overflow-hidden`}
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

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center space-x-8">
                <a
                  href="#inicio"
                  className={`hover:text-white transition-colors duration-300 ${isDarkMode ? "text-gray-300" : "text-white"}`}
                >
                  INICIO
                </a>
                <Link
                  href="/nosotros"
                  className={`hover:text-white transition-colors duration-300 ${isDarkMode ? "text-gray-300" : "text-white"}`}
                >
                  NOSOTROS
                </Link>
              </nav>

              {/* Theme Toggle & Mobile Menu */}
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

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            className={`md:hidden ${
              isDarkMode ? "bg-black/95" : "bg-gradient-to-r from-yellow-400/95 to-red-500/95"
            } backdrop-blur-md`}
          >
            <div className="container mx-auto px-6 py-4 space-y-4">
              <a
                href="#inicio"
                className={`block hover:text-white transition-colors ${isDarkMode ? "text-gray-300" : "text-white"}`}
              >
                INICIO
              </a>
              <Link
                href="/nosotros"
                className={`block hover:text-white transition-colors ${isDarkMode ? "text-gray-300" : "text-white"}`}
              >
                NOSOTROS
              </Link>
              <Button
                onClick={toggleTheme}
                variant="outline"
                size="sm"
                className={`flex items-center gap-2 ${
                  isDarkMode
                    ? "border-yellow-500 text-yellow-400 bg-transparent"
                    : "border-white text-white bg-transparent"
                }`}
              >
                {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {isDarkMode ? "Modo Claro" : "Modo Oscuro"}
              </Button>
            </div>
          </div>
        )}
      </header>

      {isModalOpen && (
        <div className="lg:hidden fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/85 animate-in fade-in duration-300"
            onClick={() => setIsModalOpen(false)}
          ></div>

          {/* Modal Content */}
          <div
            className={`relative w-full max-w-sm mx-auto max-h-[85vh] ${
              isDarkMode
                ? "bg-gradient-to-b from-gray-900 to-gray-800 border-yellow-500/30"
                : "bg-gradient-to-b from-white to-gray-50 border-orange-400/30"
            } border rounded-2xl shadow-xl animate-in zoom-in-95 duration-300 overflow-hidden will-change-transform`}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className={`absolute top-4 right-4 z-30 p-2 rounded-full ${
                isDarkMode
                  ? "bg-gray-800 text-yellow-400 hover:bg-yellow-500 hover:text-black"
                  : "bg-white text-gray-700 hover:bg-yellow-400 hover:text-white"
              } transition-colors duration-200 shadow-lg hover:scale-105`}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="overflow-y-auto max-h-[85vh] scroll-smooth" style={{ scrollbarWidth: "thin" }}>
              <div className="p-6 space-y-6">
                <div className="relative">
                  <div className={`${isDarkMode ? "bg-gray-800" : "bg-gray-100"} rounded-xl p-3`}>
                    <img
                      src={selectedMainImage || "/placeholder.svg"}
                      alt={currentBurger.title}
                      className={`w-full h-48 object-cover rounded-lg shadow-lg transition-opacity duration-300 ${
                        modalImageTransitioning ? "opacity-0" : "opacity-100"
                      }`}
                    />
                  </div>
                </div>

                <div
                  className={`space-y-4 transition-all duration-300 ${
                    modalTextTransitioning ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <div className="text-center space-y-2">
                    <h2
                      className={`text-xl font-bold leading-tight ${
                        isDarkMode
                          ? "bg-gradient-to-r from-yellow-400 to-red-500"
                          : "bg-gradient-to-r from-yellow-600 to-red-600"
                      } bg-clip-text text-transparent`}
                    >
                      {currentBurger.title.includes("BURGER") ? (
                        <>
                          {currentBurger.title.split("BURGER")[0]}BURGER
                          <br />
                          TG WINGS
                        </>
                      ) : (
                        currentBurger.title
                      )}
                    </h2>
                  </div>

                  <p
                    className={`text-sm leading-relaxed text-justify px-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                  >
                    {currentBurger.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <p className={`text-sm font-medium text-center ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                    Selecciona tu favorita:
                  </p>

                  <div className="grid grid-cols-4 gap-3">
                    {selectableImages.map((burger) => (
                      <div
                        key={burger.name}
                        onClick={() => handleModalImageChange(burger.image)}
                        className={`cursor-pointer transition-all duration-200 rounded-lg overflow-hidden border-2 ${
                          selectedMainImage === burger.image
                            ? `border-yellow-500 ${isDarkMode ? "bg-gray-700" : "bg-yellow-50"}`
                            : `border-transparent ${isDarkMode ? "bg-gray-800 hover:border-yellow-500/50" : "bg-gray-100 hover:border-yellow-500/50"}`
                        } hover:scale-105`}
                      >
                        <div className="p-2">
                          <img
                            src={burger.image || "/placeholder.svg"}
                            alt={burger.name}
                            className="w-full h-10 object-cover rounded-md"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  className={`w-full ${
                    isDarkMode
                      ? "bg-gradient-to-r from-yellow-500 to-red-600 hover:from-yellow-600 hover:to-red-700"
                      : "bg-gradient-to-r from-yellow-400 to-red-500 hover:from-yellow-500 hover:to-red-600"
                  } text-white font-bold py-4 text-base transition-all duration-200 shadow-lg rounded-xl`}
                >
                  🍔 Ordenar Ahora
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="container mx-auto px-6">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center relative">
            {/* Mobile Background Image - Only visible on mobile */}
            <div className="lg:hidden absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <img
                  src={selectedMainImage || "/placeholder.svg"}
                  alt="Background Burger"
                  className={`w-72 h-72 object-cover transition-all duration-300 ${
                    imageTransitioning ? "opacity-0 scale-95" : "opacity-20 scale-100"
                  } blur-sm`}
                />
                <div
                  className={`absolute inset-0 ${
                    isDarkMode
                      ? "bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                      : "bg-gradient-to-t from-white/80 via-white/40 to-transparent"
                  } rounded-lg`}
                ></div>
              </div>
            </div>

            {/* Content - Now with overlay background on mobile */}
            <div
              className={`space-y-8 transition-all duration-1500 delay-300 ${isLoaded ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"} 
              lg:order-1 relative z-10 
              lg:bg-transparent lg:p-0
              ${isDarkMode ? "lg:bg-transparent bg-black/70" : "lg:bg-transparent bg-white/80"} 
              rounded-lg lg:rounded-none p-6 lg:p-0 backdrop-blur-md lg:backdrop-blur-none`}
            >
              <div className="space-y-4">
                <h1
                  className={`text-4xl lg:text-7xl font-bold leading-tight transition-all duration-500 ${
                    textTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                  }`}
                >
                  <span
                    className={`${
                      isDarkMode
                        ? "bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500"
                        : "bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600"
                    } bg-clip-text text-transparent`}
                  >
                    {currentBurger.title}
                  </span>
                </h1>

                <p
                  className={`text-lg lg:text-xl ${isDarkMode ? "text-gray-300" : "text-gray-700"} max-w-lg leading-relaxed transition-all duration-500 delay-100 ${
                    textTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                  }`}
                >
                  {currentBurger.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className={`${
                    isDarkMode
                      ? "bg-gradient-to-r from-yellow-500 to-red-600 hover:from-yellow-600 hover:to-red-700"
                      : "bg-gradient-to-r from-yellow-400 to-red-500 hover:from-yellow-500 hover:to-red-600"
                  } text-white px-8 py-4 text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-yellow-500/25`}
                >
                  Ordenar Ahora
                </Button>
              </div>

              <div className="pt-8">
                <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"} mb-4`}>
                  Selecciona tu favorita:
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {selectableImages.map((burger) => (
                    <div
                      key={burger.name}
                      onClick={() => handleImageChange(burger.image)}
                      className={`cursor-pointer transform hover:scale-110 transition-all duration-300 rounded-lg overflow-hidden border-2 ${
                        selectedMainImage === burger.image
                          ? `border-yellow-500 shadow-lg ${isDarkMode ? "shadow-yellow-500/25" : "shadow-yellow-500/50"}`
                          : `border-transparent ${
                              isDarkMode ? "hover:border-yellow-500/50" : "hover:border-yellow-500/70"
                            }`
                      } p-1`}
                    >
                      <div className={`${isDarkMode ? "bg-gray-900" : "bg-white"} rounded-md overflow-hidden`}>
                        <img
                          src={burger.image || "/placeholder.svg"}
                          alt={burger.name}
                          className="w-full h-16 object-cover"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Desktop Image - Only visible on desktop */}
            <div
              className={`hidden lg:block relative transition-all duration-1500 delay-500 ${isLoaded ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"} lg:order-2`}
            >
              <div className="relative">
                <div
                  className={`absolute inset-0 ${
                    isDarkMode
                      ? "bg-gradient-to-r from-yellow-500/20 to-red-500/20"
                      : "bg-gradient-to-r from-yellow-400/30 to-red-400/30"
                  } rounded-full blur-3xl animate-pulse`}
                ></div>

                <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
                  <img
                    src={selectedMainImage || "/placeholder.svg"}
                    alt="Ultimate Burger"
                    className={`w-full max-w-lg mx-auto drop-shadow-2xl transition-all duration-300 ${
                      imageTransitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Background Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className={`absolute top-1/4 left-1/4 w-2 h-2 ${
              isDarkMode ? "bg-yellow-400" : "bg-yellow-500"
            } rounded-full animate-ping delay-1000`}
          ></div>
          <div
            className={`absolute top-3/4 right-1/4 w-1 h-1 ${
              isDarkMode ? "bg-red-400" : "bg-red-500"
            } rounded-full animate-ping delay-2000`}
          ></div>
          <div
            className={`absolute top-1/2 left-3/4 w-1.5 h-1.5 ${
              isDarkMode ? "bg-orange-400" : "bg-orange-500"
            } rounded-full animate-ping delay-3000`}
          ></div>
        </div>
      </section>
    </div>
  )
}
