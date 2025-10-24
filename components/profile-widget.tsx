"use client"

import { useState } from "react"

type TabType = "about" | "experiences" | "recommended"

export default function ProfileWidget() {
  const [activeTab, setActiveTab] = useState<TabType>("about")

  const tabContent = {
    about: (
      <div className="space-y-4 pr-4 max-h-64 overflow-y-auto">
        <p className="text-sm text-gray-400 leading-relaxed font-sans">
          Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years
          now.
        </p>
        <p className="text-sm text-gray-400 leading-relaxed font-sans">
          I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany
          and my 4 year old twin daughters - Emma and Ella. Both of them are just starting school, so my calender is
          usually blocked between 9-10 AM. This is a...
        </p>
      </div>
    ),
    experiences: (
      <div className="space-y-4 pr-4 max-h-64 overflow-y-auto">
        <div>
          <h4 className="font-medium text-gray-200 font-sans">Senior Sales Representative</h4>
          <p className="text-xs text-gray-500 font-sans">Salesforce • 2021 - Present</p>
          <p className="text-sm text-gray-400 mt-2 font-sans">
            Leading enterprise sales initiatives and managing key client relationships.
          </p>
        </div>
        <div>
          <h4 className="font-medium text-gray-200 font-sans">Sales Executive</h4>
          <p className="text-xs text-gray-500 font-sans">Tech Company • 2018 - 2021</p>
          <p className="text-sm text-gray-400 mt-2 font-sans">
            Managed regional sales operations and grew revenue by 150%.
          </p>
        </div>
      </div>
    ),
    recommended: (
      <div className="space-y-4 pr-4 max-h-64 overflow-y-auto">
        <div className="p-3 bg-gray-700 rounded-lg">
          <h4 className="font-medium text-gray-200 text-sm font-sans">Sales Excellence</h4>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            Master the art of consultative selling and client relationship management.
          </p>
        </div>
        <div className="p-3 bg-gray-700 rounded-lg">
          <h4 className="font-medium text-gray-200 text-sm font-sans">CRM Best Practices</h4>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            Optimize your Salesforce workflows for maximum efficiency.
          </p>
        </div>
      </div>
    ),
  }

  return (
    <div className="rounded-2xl p-6 shadow-lg" style={{ backgroundColor: "#2d3139" }}>
      {/* Tabs Container */}
      <div className="flex items-center gap-4 mb-6">
        {/* Help Icon */}
        <div className="w-8 h-8 rounded-full border-2 border-gray-600 flex items-center justify-center text-gray-400 text-sm font-sans">
          ?
        </div>

        {/* Tabs */}
        <div className="flex gap-2 rounded-full p-1" style={{ backgroundColor: "#1a1d23" }}>
          {(["about", "experiences", "recommended"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all font-sans ${
                activeTab === tab ? "text-gray-100" : "text-gray-400 hover:shadow-lg"
              }`}
              style={
                activeTab === tab ? { backgroundColor: "#1a1d23", boxShadow: "0 0 20px rgba(107, 114, 128, 0.4)" } : {}
              }
              onMouseEnter={(e) => {
                if (activeTab !== tab) {
                  e.currentTarget.style.boxShadow = "0 0 20px rgba(107, 114, 128, 0.4)"
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== tab) {
                  e.currentTarget.style.boxShadow = "none"
                }
              }}
            >
              {tab === "about" && "About Me"}
              {tab === "experiences" && "Experiences"}
              {tab === "recommended" && "Recommended"}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="animate-in fade-in duration-200">{tabContent[activeTab]}</div>
    </div>
  )
}
