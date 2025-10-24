"use client"
import ProfileWidget from "@/components/profile-widget"
import GalleryWidget from "@/components/gallery-widget"

export default function Home() {
  return (
    <div className="flex h-screen" style={{ backgroundColor: "#3a3f47" }}>
      {/* Left side - empty but responsive for laptop */}
      <div className="hidden lg:flex lg:w-1/2" style={{ backgroundColor: "#3a3f47" }} />

      {/* Right side - widgets container */}
      <div className="w-full lg:w-1/2 overflow-y-auto">
        <div className="flex flex-col gap-8 p-8 lg:p-12">
          <ProfileWidget />
          <GalleryWidget />
        </div>
      </div>
    </div>
  )
}
