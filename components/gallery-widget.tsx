"use client"

import type React from "react"

import { useState, useRef } from "react"
import { ChevronLeft, ChevronRight, Plus } from "lucide-react"

interface Image {
  id: string
  src: string
  alt: string
}

export default function GalleryWidget() {
  const [images, setImages] = useState<Image[]>([
    {
      id: "1",
      src: "/abstract-pattern-1.jpg",
      alt: "Gallery image 1",
    },
    {
      id: "2",
      src: "/abstract-pattern-2.jpg",
      alt: "Gallery image 2",
    },
    {
      id: "3",
      src: "/abstract-pattern-3.jpg",
      alt: "Gallery image 3",
    },
    {
      id: "4",
      src: "/abstract-pattern-4.jpg",
      alt: "Gallery image 4",
    },
    {
      id: "5",
      src: "/abstract-pattern-5.jpg",
      alt: "Gallery image 5",
    },
  ])

  const [scrollPosition, setScrollPosition] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files && files.length > 0) {
      const file = files[0]
      const reader = new FileReader()

      reader.onload = (e) => {
        const dataUrl = e.target?.result as string
        const newImage: Image = {
          id: Date.now().toString(),
          src: dataUrl,
          alt: `Gallery image ${images.length + 1}`,
        }
        setImages([...images, newImage])
      }

      reader.readAsDataURL(file)
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleAddImage = () => {
    fileInputRef.current?.click()
  }

  const handleScroll = (direction: "left" | "right") => {
    const container = document.getElementById("gallery-container")
    if (container) {
      const scrollAmount = 280 // image width + gap
      const newPosition =
        direction === "right" ? scrollPosition + scrollAmount : Math.max(0, scrollPosition - scrollAmount)

      container.scrollLeft = newPosition
      setScrollPosition(newPosition)
    }
  }

  return (
    <div className="rounded-2xl p-6 shadow-lg" style={{ backgroundColor: "#2d3139" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        {/* Help Icon + Gallery Label */}
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-full border-2 border-gray-600 flex items-center justify-center text-gray-400 text-sm font-sans">
            ?
          </div>
          <div className="rounded-full px-6 py-2" style={{ backgroundColor: "#1a1d23" }}>
            <h2 className="text-sm font-semibold text-gray-100 font-sans">Gallery</h2>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
            aria-label="Upload image"
          />

          <button
            onClick={handleAddImage}
            className="text-gray-200 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors font-sans"
            style={{ backgroundColor: "#4a5568" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#5a6578"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#4a5568"
            }}
          >
            <Plus className="w-4 h-4" />
            ADD IMAGE
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={() => handleScroll("left")}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-colors shadow-lg font-sans"
            style={{ backgroundColor: "#5b8dd9" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#4a7bc9"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#5b8dd9"
            }}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleScroll("right")}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-colors shadow-lg font--sans"
            style={{ backgroundColor: "#4a5568" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#5a6578"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#4a5568"
            }}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Gallery Carousel */}
      <div
        id="gallery-container"
        className="flex gap-4 overflow-x-auto scroll-smooth pb-2"
        style={{ scrollBehavior: "smooth" }}
      >
        {images.map((image) => (
          <div
            key={image.id}
            className="flex-shrink-0 w-64 h-64 rounded-2xl overflow-hidden bg-gray-700 shadow-md transition-transform duration-300 hover:scale-105 cursor-pointer"
          >
            <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  )
}
