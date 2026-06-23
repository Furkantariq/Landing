"use client";

import { useEffect, useState } from "react";

const PHONE_FRAME = {
  height: 1484,
  src: "/hero-phone-frame.png?v=6",
  width: 686,
} as const;

const HERO_SCREEN_SLIDES = [
  {
    alt: "Alfred menu scanner on mobile",
    src: "/hero-screen-scan.png",
  },
  {
    alt: "Alfred menu digitizer on mobile",
    src: "/hero-screen-digitizer.png",
  },
  {
    alt: "Alfred menu preview on mobile",
    src: "/hero-screen-preview.png",
  },
  {
    alt: "Alfred command center on mobile",
    src: "/hero-screen-staff.png",
  },
  {
    alt: "Alfred guest ordering menu on mobile",
    src: "/hero-screen-menu.png",
  },
] as const;

function BottomNav({ activeTab }: { activeTab: "scan" | "processing" | "preview" }) {
  return (
    <nav className="h-14 border-t border-[#e2dfde] bg-white flex items-center justify-around z-10 shrink-0">
      {/* Scan Tab */}
      <div
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 ${
          activeTab === "scan"
            ? "bg-[#ad2c00]/10 text-[#ad2c00]"
            : "text-[#c8c6c5]"
        }`}
      >
        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: activeTab === "scan" ? "'FILL' 1" : "'FILL' 0" }}>photo_camera</span>
        <span className="text-[10px] font-bold tracking-wider">Scan</span>
      </div>

      {/* Processing Tab */}
      <div
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 ${
          activeTab === "processing"
            ? "bg-[#ad2c00]/10 text-[#ad2c00]"
            : "text-[#c8c6c5]"
        }`}
      >
        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: activeTab === "processing" ? "'FILL' 1" : "'FILL' 0" }}>memory</span>
        <span className="text-[10px] font-bold tracking-wider">Processing</span>
      </div>

      {/* Preview Tab */}
      <div
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 ${
          activeTab === "preview"
            ? "bg-[#ad2c00]/10 text-[#ad2c00]"
            : "text-[#c8c6c5]"
        }`}
      >
        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: activeTab === "preview" ? "'FILL' 1" : "'FILL' 0" }}>restaurant_menu</span>
        <span className="text-[10px] font-bold tracking-wider">Preview</span>
      </div>
    </nav>
  );
}

function ScannerScreen() {
  return (
    <div className="relative w-full h-full flex flex-col bg-black text-white select-none">
      {/* CSS Animations */}
      <style>{`
        @keyframes scanner-scan-line {
          0% { top: 8%; opacity: 0.3; }
          50% { top: 92%; opacity: 1; }
          100% { top: 8%; opacity: 0.3; }
        }
        @keyframes scanner-corner-focus {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        .scanner-scan-anim {
          animation: scanner-scan-line 3.8s infinite ease-in-out;
        }
        .scanner-corner-anim {
          animation: scanner-corner-focus 2.2s infinite ease-in-out;
        }
      `}</style>

      {/* Header */}
      <header className="h-12 border-b border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-between px-3.5 z-10 shrink-0">
        <button className="w-8 h-8 flex items-center justify-center rounded-full active:scale-95 transition-transform text-white/95">
          <span className="material-symbols-outlined text-[22px]">arrow_back</span>
        </button>
        <span className="text-xs sm:text-sm font-semibold tracking-wide text-white/95">Menu Scanner</span>
        <button className="w-8 h-8 flex items-center justify-center rounded-full active:scale-95 transition-transform text-white/95">
          <span className="material-symbols-outlined text-[22px]">more_vert</span>
        </button>
      </header>

      {/* Main Viewfinder Section */}
      <div className="flex-1 relative overflow-hidden bg-zinc-950 flex flex-col justify-between">
        {/* Background Camera Feed Image */}
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover opacity-70"
            alt="Camera feed of menu"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIzDzfbK4feByNEBPBCL_QmHW-qPXYfLiaXAw848G2xZTywDObtPVSkpy2bYk1JSaIvEySrAfWO4AGc44TyYZ4qVrjdZmqr6hkw4XIGmzfk0ehQISw_4nz06PfkzFOtHYUidviHg5Ul6n840nj3IXSXaOiYa8agLCRmv8VceNxFcyjOt0xHGPI3cMfvN36IpRHq8cF0JTH6F4g73t_BKOuv0b4S_HDrIbD9JaHayW6LW01e5zfQONlRhwFehvp2kSvafYAiwyhiUY"
          />
        </div>

        {/* Viewfinder Target / Overlay Guide */}
        <div className="absolute inset-x-5 inset-y-6 z-10 border border-white/10 rounded-md pointer-events-none">
          {/* Guide Corners */}
          <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-[2.5px] border-l-[2.5px] border-[#ad2c00] rounded-tl-xs scanner-corner-anim" />
          <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-[2.5px] border-r-[2.5px] border-[#ad2c00] rounded-tr-xs scanner-corner-anim" />
          <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-[2.5px] border-l-[2.5px] border-[#ad2c00] rounded-bl-xs scanner-corner-anim" />
          <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-[2.5px] border-r-[2.5px] border-[#ad2c00] rounded-br-xs scanner-corner-anim" />

          {/* Animated Scanning Line */}
          <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#ad2c00] to-transparent shadow-[0_0_8px_rgba(173,44,0,0.8)] scanner-scan-anim" />

          {/* Text Recognition Overlay Hints */}
          <div className="absolute top-[22%] left-[12%] px-2 py-0.5 bg-[#ad2c00]/30 border border-[#ad2c00]/50 rounded-sm text-white text-[8px] sm:text-[9px] font-semibold backdrop-blur-xs tracking-wider animate-pulse">
            Appetizers
          </div>
          <div className="absolute top-[48%] right-[10%] px-2 py-0.5 bg-[#ad2c00]/30 border border-[#ad2c00]/50 rounded-sm text-white text-[8px] sm:text-[9px] font-semibold backdrop-blur-xs tracking-wider animate-pulse [animation-delay:0.6s]">
            Entrées
          </div>
          <div className="absolute bottom-[28%] left-[16%] px-2 py-0.5 bg-[#ad2c00]/30 border border-[#ad2c00]/50 rounded-sm text-white text-[8px] sm:text-[9px] font-semibold backdrop-blur-xs tracking-wider animate-pulse [animation-delay:1.2s]">
            Desserts
          </div>
        </div>

        {/* Top Instructions HUD */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-10 bg-black/60 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-medium tracking-wide text-white/90 border border-white/5 whitespace-nowrap">
          Keep menu within the guidelines
        </div>
      </div>

      {/* Camera Controls Panel */}
      <div className="shrink-0 bg-zinc-900 border-t border-zinc-800 px-4 py-3 z-10">
        <div className="flex flex-col items-center gap-2.5">
          {/* Mode Switcher */}
          <div className="flex items-center gap-6 text-[9px] sm:text-[10px] font-bold text-zinc-400">
            <button className="hover:text-white transition-colors">SINGLE</button>
            <button className="text-[#ad2c00] border-b-2 border-[#ad2c00] pb-0.5">BATCH</button>
            <button className="hover:text-white transition-colors">IMPORT</button>
          </div>

          {/* Controls Row */}
          <div className="w-full flex items-center justify-between px-2">
            {/* Gallery Thumbnail */}
            <button className="w-7 h-7 rounded border border-zinc-700 overflow-hidden active:scale-95 transition-transform bg-zinc-850">
              <img
                className="w-full h-full object-cover"
                alt="Thumbnail"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlhDJAwvkEYwHDUVXXtZ5LlVLyYratabx4yZbxRfGpzOR9vvWGAOsPzW0-_8r6sT6MFhGFTt9AEYglO2ZQTG5ZzAGgilzIBroRQ8-0L9ebKwHfUPIjl4tr73Vpv3R_ntP-cIMrQUIwouAWg60dF6wttI0h-D6kUQQV7Unh1lXkyrLZoyxO2PYjdls2_ytHqpsjuyjZ4hfZ3PZrmJkIdgAD3qpCnXnrSPYvoyWMsb_Th8sajGaIIV8LO-ETF64pW6-QxIC5HUQuJ34"
              />
            </button>

            {/* Shutter Button */}
            <button className="p-0.5 border-2 border-white/60 rounded-full active:scale-90 transition-transform">
              <div className="w-9 h-9 bg-[#ad2c00] rounded-full flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>photo_camera</span>
              </div>
            </button>

            {/* Flash Button */}
            <button className="w-7 h-7 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-300 active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-xs">flash_auto</span>
            </button>
          </div>
        </div>
      </div>

      {/* Shared Bottom Nav */}
      <BottomNav activeTab="scan" />
    </div>
  );
}

function ProcessingScreen() {
  return (
    <div className="relative w-full h-full flex flex-col bg-[#fbf9f8] text-[#1b1c1c] select-none">
      {/* CSS Animations */}
      <style>{`
        @keyframes processing-scan {
          0%, 100% { top: 4%; opacity: 0.2; }
          50% { top: 94%; opacity: 0.9; }
        }
        .processing-scan-anim {
          animation: processing-scan 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>

      {/* Header */}
      <header className="h-12 border-b border-[#efeded] bg-white flex items-center justify-between px-3.5 z-10 shrink-0">
        <button className="w-8 h-8 flex items-center justify-center rounded-full active:scale-95 transition-transform text-[#ad2c00]">
          <span className="material-symbols-outlined text-[22px]">arrow_back</span>
        </button>
        <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#1b1c1c]">Menu Digitizer</span>
        <button className="w-8 h-8 flex items-center justify-center rounded-full active:scale-95 transition-transform text-[#ad2c00]">
          <span className="material-symbols-outlined text-[22px]">more_vert</span>
        </button>
      </header>

      {/* Main Processing Area */}
      <div className="flex-1 relative overflow-hidden px-4 flex flex-col justify-center items-center">
        {/* Ambient Decorative Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute -top-10 -left-10 w-44 h-44 bg-[#ad2c00]/15 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-[#ad2c00]/10 rounded-full blur-2xl"></div>
        </div>

        <div className="w-full max-w-[220px] flex flex-col items-center text-center z-10 space-y-4">
          {/* Progress Indicator Container */}
          <div className="relative w-26 h-26 flex items-center justify-center">
            {/* Outer Rotating Border */}
            <div className="absolute inset-0 border-[2.5px] border-[#ad2c00]/10 rounded-full"></div>
            <div className="absolute inset-0 border-[2.5px] border-t-[#ad2c00] rounded-full animate-spin"></div>

            {/* Visual Extraction Feedback Card */}
            <div className="relative w-[54px] h-[68px] bg-white shadow-md border border-[#e7bdb2]/30 rounded-md overflow-hidden flex flex-col">
              <div className="p-1 border-b border-[#efeded] shrink-0">
                <div className="h-0.5 w-6 bg-[#e4e2e2] rounded-full"></div>
              </div>
              <div className="flex-grow p-1.5 space-y-1 opacity-40">
                <div className="h-0.5 w-full bg-[#e2dfde] rounded-full"></div>
                <div className="h-0.5 w-3/4 bg-[#e2dfde] rounded-full"></div>
                <div className="h-0.5 w-full bg-[#e2dfde] rounded-full"></div>
                <div className="h-0.5 w-1/2 bg-[#e2dfde] rounded-full"></div>
              </div>
              {/* Scanning Line Animation */}
              <div className="absolute left-0 right-0 h-[2px] bg-[#ad2c00] shadow-[0_0_6px_rgba(173,44,0,0.6)] processing-scan-anim" />
              {/* Icon Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-[0.5px]">
                <span className="material-symbols-outlined text-[#ad2c00] text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>memory</span>
              </div>
            </div>

            {/* Floating Status Star Badge */}
            <div className="absolute -top-1 -right-1 bg-white p-1 rounded-full shadow-md">
              <span className="material-symbols-outlined text-[#ad2c00] text-[10px]">auto_awesome</span>
            </div>
          </div>

          {/* Primary Messaging */}
          <div className="space-y-1">
            <h2 className="text-xs sm:text-sm font-extrabold text-[#1b1c1c]">
              Digitizing your menu...
            </h2>
            <p className="text-[9px] sm:text-[10px] text-[#5f5e5e] leading-relaxed max-w-[170px] mx-auto">
              AI is extracting items, prices, and descriptions. This usually takes less than a minute.
            </p>
          </div>

          {/* Status Steps */}
          <div className="w-full pt-1 space-y-2 max-w-[170px] mx-auto text-left">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#ad2c00]/10 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[#ad2c00] text-[9px] font-bold">check</span>
              </div>
              <span className="text-[9px] sm:text-[10px] font-bold text-[#1b1c1c]">Image processing complete</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border border-[#ad2c00]/30 flex items-center justify-center shrink-0 relative">
                <div className="w-1 h-1 bg-[#ad2c00] rounded-full animate-pulse"></div>
              </div>
              <span className="text-[9px] sm:text-[10px] font-bold text-[#1b1c1c]">Identifying menu structure</span>
            </div>

            <div className="flex items-center gap-2 opacity-40">
              <div className="w-4 h-4 rounded-full border border-[#926f66]/40 flex items-center justify-center shrink-0">
                <div className="w-1 h-1 bg-[#926f66] rounded-full"></div>
              </div>
              <span className="text-[9px] sm:text-[10px] font-bold text-[#5f5e5e]">Categorizing dishes & prices</span>
            </div>
          </div>
        </div>
      </div>

      {/* Shared Bottom Nav */}
      <BottomNav activeTab="processing" />
    </div>
  );
}

function PreviewScreen() {
  const MENU_ITEMS = [
    {
      name: "Artisan Pizza",
      price: "$18.00",
      desc: "San Marzano tomatoes, buffalo mozzarella, fresh basil, and extra virgin olive oil on hand sourdough.",
      tags: ["Popular", "Vegetarian"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBw4tfELoHNY3Yaqr62ypuxYJEnPerRJAQ1_YUn0KRpUsx5RCOr5Z1rw1lXTPXtcPLoLoGQ_mPiNgpwt9tPd-N-xbDrLjp9bLheg69_bj_cXEQHOCU9qwlNa_vSy1viXQKzhxCcPum_k8LOD5HYu6D21O0y10bEM4VHKEq6lsNOLpSyL8g8V81BWPfAqUNuWR8G_a7_y61sNHQX0GwYTalOy3YWTx9hGtRJVepvX_-787cn3xfM_ghCROb-hd5BmpzzgZ_XjE0o7qY"
    },
    {
      name: "Truffle Pasta",
      price: "$22.00",
      desc: "Handmade fettuccine, black truffle cream, aged Parmigiano Reggiano, and freshly shaved seasonal truffles.",
      tags: ["Signature"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCltga3Wr6X2mLPbFRGIsl9x2BRe6WzAvD7ghqo-k06NK8hf-wAKXT2BaxWNEygnmQRi8pbeynXu11qXef-K-ekDgdKzngfkbCKiUIdxR5oAxU1YDdSJ5YsWYl20mmA3YGNIe9Gz7eVIOvpSb2HHMmfhzGUCdNAeakdIIUYLNx3cpZ4BVn9o8BouO2eH5mnHa6hNr5cPSnoyzfWuydN0VrP_qvSzpZ-NJ6H6qmgX7X4q0dHsiLqQW0trUlggwImeH0QOHD3hibYrh8"
    },
    {
      name: "Roasted Sea Bass",
      price: "$32.00",
      desc: "Wild-caught sea bass, herb-crusted and roasted, served with seasonal vegetables and lemon caper emulsion.",
      tags: ["Gluten Free"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAm8cTaBZTJ4Bvz5EtKea3xcoTJVvRjPJyD5I2zXk1dbDfmXNFaitv2YDiKO5rBDfwKcXJ7YR2uqMe8-Ob8BkL65X54iinzXhmoG3v38WSIk0cGNYhY7rJS9mQ0nC6xYorFJU4FY33Pppb1yA2HxhFYG7jUxbXYXKeUhNwz1yMuE0OJ6Go6AP4QXTo4nl1bkvU0EpNYNsIiNujFcxwVLcoCBftcNPXvsEd7-3mKoCGyIjP4J0O6YfoaPn5T3SbxKQv3l8ooDC4uSr4"
    },
    {
      name: "Wagyu Ribeye",
      price: "$65.00",
      desc: "A5 Japanese Wagyu, pan-seared with garlic butter and rosemary, served with truffle mash.",
      tags: ["Premium"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCOOpVm5we1QFniNUvqdRW_yDpZfAHBEE19TZetILW_2ZHfCbNSgHFAVwDn7CVHjrDIoVrhRDo6MvgxoLWpzU4kkgjL9FWFO6PcFlFxQNcE8i-0taSZWCWEqBXaRIpz8ynslimIONqvtTwyYj8ye0xAVZEXxR95IULHW9iPGnw-6mPGnhCSlQJGdXWnDXNwJyK0lS1SkGhOxNXdNnG1yaNNqP-jygrIPMQjCL-jmUCHWtqOXXfcLqW8i0kiLrAlw5sRUr6tkjfMi4"
    },
    {
      name: "Burrata Salad",
      price: "$16.00",
      desc: "Creamy Apulian burrata, heirloom tomatoes, aged balsamic, and toasted pine nuts.",
      tags: ["Vegetarian"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOYCpglOli0OopQF7GSFDGtEDjsTgXfmvqa63iBpT1xEVNlc_edgli3m69LWLLVyC_lvTu_urzfR1Z201KtjeaAIvKBxJWrhGfKU7xcFGnHPIaIat1XLPm2JKLMciNQa7ppFgVtCitgbPqcbUxRiwvtqrktDshRwDkhBOOr_nmWSAQyxhH9s68xd5UH4fvWSAXQBMdM7maZRbwEvlByIssojmF-xHXiO1ua0avd0KPAUBfce5zmoQhvOVbYlHW1FG3tUR0XsXvzDw"
    }
  ];

  return (
    <div className="relative w-full h-full flex flex-col bg-[#F5F5F5] text-[#1b1c1c] select-none">
      {/* Header */}
      <header className="h-12 border-b border-[#efeded] bg-[#fbf9f8]/90 backdrop-blur-md flex items-center justify-between px-3.5 z-10 shrink-0">
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-full active:scale-95 transition-transform text-[#ad2c00]">
            <span className="material-symbols-outlined text-[22px]">arrow_back</span>
          </button>
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#ad2c00]">Menu Digitizer</span>
        </div>
        <button className="w-8 h-8 flex items-center justify-center rounded-full active:scale-95 transition-transform text-[#ad2c00]">
          <span className="material-symbols-outlined text-[22px]">more_vert</span>
        </button>
      </header>

      {/* Main Review Section (Scrollable) */}
      <div className="flex-1 overflow-y-auto px-3.5 pb-20 pt-2.5 space-y-3.5 scrollbar-thin">
        {/* Status Indicator */}
        <div>
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-55 bg-opacity-10 text-emerald-700 border border-emerald-300/40 rounded-full text-[8px] sm:text-[9px] font-bold">
            <span>Processing Complete</span>
            <span className="material-symbols-outlined text-[10px]">check_circle</span>
          </div>
          <h2 className="text-xs sm:text-sm font-extrabold text-[#1b1c1c] mt-1.5 mb-0.5">Review your digital menu</h2>
          <p className="text-[8px] sm:text-[9px] text-[#5f5e5e] leading-relaxed">
            We've extracted the items from your menu scan. Please verify details before launching.
          </p>
        </div>

        {/* Menu Items Grid */}
        <div className="space-y-3">
          {MENU_ITEMS.map((item, idx) => (
            <div key={idx} className="bg-white border border-[#EEEEEE] rounded-lg overflow-hidden shadow-xs group flex flex-col">
              {/* Product Image */}
              <div className="relative h-28 w-full overflow-hidden shrink-0">
                <img
                  className="w-full h-full object-cover"
                  alt={item.name}
                  src={item.img}
                />
                <button className="absolute top-2 right-2 bg-white/90 p-1.5 rounded-full shadow-md active:scale-90 transition-transform">
                  <span className="material-symbols-outlined text-[14px] text-[#ad2c00]">edit</span>
                </button>
              </div>

              {/* Product Specs */}
              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-[11px] font-bold text-[#1b1c1c] truncate max-w-[120px]">{item.name}</h4>
                    <span className="text-[10px] font-bold text-[#ad2c00]">{item.price}</span>
                  </div>
                  <p className="text-[9px] text-[#5f5e5e] line-clamp-2 leading-relaxed mb-2">{item.desc}</p>
                </div>
                <div className="flex gap-1.5 flex-wrap">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-1.5 py-0.5 bg-[#efeded] text-[#5d4038] text-[7px] uppercase font-bold rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Add New Item Button Placeholder */}
          <button className="w-full border-2 border-dashed border-[#e2dfde] rounded-lg flex flex-col items-center justify-center p-4 bg-white/40 hover:bg-white/70 transition-all active:scale-[0.98] h-28">
            <div className="w-7 h-7 rounded-full bg-[#d83900]/10 flex items-center justify-center text-[#ad2c00] mb-1">
              <span className="material-symbols-outlined text-sm">add</span>
            </div>
            <span className="text-[9px] font-bold text-[#ad2c00]">Add Menu Item</span>
          </button>
        </div>
      </div>

      {/* Floating Action Button (Confirm & Launch) */}
      <div className="absolute bottom-16 right-3.5 z-20 pointer-events-auto">
        <button className="flex items-center gap-1.5 bg-[#ad2c00] text-white px-3.5 py-2 rounded-full shadow-lg hover:bg-[#d83900] active:scale-95 transition-all text-[8px] font-bold tracking-wider uppercase">
          <span>Confirm & Launch</span>
          <span className="material-symbols-outlined text-xs">rocket_launch</span>
        </button>
      </div>

      {/* Shared Bottom Nav */}
      <BottomNav activeTab="preview" />
    </div>
  );
}

function CommandCenterScreen() {
  return (
    <div className="relative w-full h-full flex flex-col bg-[#0a0a0a] text-[#e2e2e2] select-none font-sans">
      {/* CSS Animations */}
      <style>{`
        @keyframes command-center-dash {
          to { stroke-dashoffset: 0; }
        }
        @keyframes command-center-pulse-orange {
          0% { box-shadow: 0 0 0 0 rgba(255, 69, 0, 0.4); }
          70% { box-shadow: 0 0 0 8px rgba(255, 69, 0, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 69, 0, 0); }
        }
        .command-center-chart-path {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: command-center-dash 3s ease-in-out forwards;
        }
        .command-center-pulse-orange {
          animation: command-center-pulse-orange 2s infinite;
        }
      `}</style>

      {/* Header */}
      <header className="h-12 border-b border-[#2a2a2a] bg-[#121212] flex justify-between items-center w-full px-3.5 shrink-0 z-10">
        <div className="flex items-center gap-2">
          <button className="text-[#ff4500] rounded-full hover:bg-neutral-800 p-1 transition-colors">
            <span className="material-symbols-outlined text-xl">menu</span>
          </button>
          <h1 className="text-xs sm:text-sm font-extrabold text-[#ff4500] tracking-wide">Alfred</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-secondary text-lg">notifications</span>
          <div className="w-7 h-7 rounded-full bg-[#333] border border-[#5d4038] overflow-hidden">
            <img 
              className="w-full h-full object-cover" 
              alt="Marcus Portrait" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAA_V_s4NDgsWqQBaxTSOA69Hwe5zoZlGF68UQUCzlAKWbnLqUL9KA0BLofV4rHJrUTNy2b0SF1Cg_vAfstdYDL04iqnpmm-ZBf2n1L_fpVH5qaLyWGBp63VDa8hbaXm5pIUqy9sFR6k5OVTU_-T5AN7J9ObauBMQW2UbbkRSRBV0QkrxBpI8Ach45KpLrYrzRCqqvcjlL5vSWBqb6rkATsh3-lnV3Cf26bxWRBPwC21sjBLTpB6iz9VrdUDSqlxvCmr3FjY75e_xA"
            />
          </div>
        </div>
      </header>

      {/* Main Command Center Dashboard (Scrollable) */}
      <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-4 scrollbar-thin pb-20">
        {/* Welcome */}
        <div>
          <p className="text-[7px] uppercase tracking-widest text-[#a0a0a0] mb-0.5">Command Center</p>
          <h2 className="text-xs sm:text-sm font-extrabold text-[#e2e2e2]">Good evening, Marcus</h2>
        </div>

        {/* Bento metrics */}
        <div className="grid grid-cols-2 gap-3">
          {/* Live Orders */}
          <div className="bg-[#1e1e1e]/60 backdrop-blur-md border border-white/5 p-3 rounded-lg flex flex-col justify-between relative min-h-[90px]">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-[#ff4500] text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              <div className="w-1.5 h-1.5 rounded-full bg-[#ff4500] command-center-pulse-orange"></div>
            </div>
            <div>
              <p className="text-[#a0a0a0] text-[8px] uppercase tracking-wider font-semibold">LIVE ORDERS</p>
              <p className="text-[#ff4500] text-sm font-extrabold mt-0.5">124</p>
            </div>
          </div>

          {/* Satisfaction */}
          <div className="bg-[#1e1e1e]/60 backdrop-blur-md border border-white/5 p-3 rounded-lg flex flex-col justify-between min-h-[90px]">
            <div>
              <span className="material-symbols-outlined text-[#00C853] text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>sentiment_very_satisfied</span>
            </div>
            <div>
              <p className="text-[#a0a0a0] text-[8px] uppercase tracking-wider font-semibold">SATISFACTION</p>
              <p className="text-[#00C853] text-sm font-extrabold mt-0.5">98%</p>
            </div>
          </div>

          {/* Revenue Chart Card */}
          <div className="col-span-2 bg-[#1e1e1e]/60 backdrop-blur-md border border-white/5 p-3 rounded-lg space-y-2">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[#a0a0a0] text-[8px] uppercase tracking-wider font-semibold">REVENUE GROWTH</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-xs font-extrabold text-[#e2e2e2]">$42,850</span>
                  <span className="text-[#00C853] text-[7px] font-bold bg-[#00C853]/10 px-1 py-0.5 rounded-full flex items-center gap-0.5">
                    <span className="material-symbols-outlined text-[8px] font-bold">trending_up</span> +18%
                  </span>
                </div>
              </div>
              <button className="p-1 bg-[#121212] rounded border border-white/5 text-[#a0a0a0] hover:text-white">
                <span className="material-symbols-outlined text-[10px]">calendar_today</span>
              </button>
            </div>
            {/* SVG Chart */}
            <div className="w-full h-12 relative overflow-visible">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="command-center-gradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#ff4500" stopOpacity="0.25"></stop>
                    <stop offset="100%" stopColor="#ff4500" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>
                <path d="M0,80 Q40,75 80,60 T160,50 T240,30 T320,40 T400,20 L400,100 L0,100 Z" fill="url(#command-center-gradient)"></path>
                <path className="command-center-chart-path" d="M0,80 Q40,75 80,60 T160,50 T240,30 T320,40 T400,20" fill="none" stroke="#ff4500" strokeLinecap="round" strokeWidth="3.5"></path>
                <circle cx="400" cy="20" fill="#ff4500" r="3.5"></circle>
                <circle className="command-center-pulse-orange" cx="400" cy="20" fill="#ff4500" fillOpacity="0.2" r="8"></circle>
              </svg>
            </div>
          </div>
        </div>

        {/* Floor Status */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <h3 className="text-[10px] font-bold text-[#e2e2e2]">Floor Status</h3>
            <button className="text-[#ff4500] text-[8px] uppercase tracking-wider font-extrabold hover:underline">View Floorplan</button>
          </div>
          <div className="space-y-2">
            <div className="bg-[#1e1e1e]/60 border border-white/5 p-2.5 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-[#1e1e1e] border border-white/5 flex items-center justify-center text-white/80">
                  <span className="material-symbols-outlined text-sm">table_restaurant</span>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#e2e2e2]">Terrace T-12</p>
                  <p className="text-[8px] text-[#a0a0a0]">Dessert Phase • 4 Guests</p>
                </div>
              </div>
              <span className="bg-[#ff4500]/10 text-[#ff4500] text-[7px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-extrabold">Priority</span>
            </div>

            <div className="bg-[#1e1e1e]/60 border border-white/5 p-2.5 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-[#1e1e1e] border border-white/5 flex items-center justify-center text-white/80">
                  <span className="material-symbols-outlined text-sm">wine_bar</span>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#e2e2e2]">Main Hall B-4</p>
                  <p className="text-[8px] text-[#a0a0a0]">Drink Service • 2 Guests</p>
                </div>
              </div>
              <span className="bg-[#00C853]/10 text-[#00C853] text-[7px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-extrabold">On Time</span>
            </div>
          </div>
        </div>

        {/* Promo card */}
        <div className="relative w-full h-28 rounded-lg overflow-hidden group">
          <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBTKvLL-DQokdirljcqzWiKvLEXpVoDc9HSCGnQztpEZgCotI8UPsTkdlej1ALv6hwtCVwIgxIQwIzcGFEBx5vikBNobmU1hjIJOwJvNKY7ZVpTk7ZnzHogcwgKOxnjCGGSNUBw8ZNF3XBP3YzF02SSWxa5Zq6HbRtG_GAk5GW4c9GAjeK9n2rEJze6pXiDcVxKYQOyVLojZLRPnoBNaV7o7wje6hUqMRwf87ytgHqvFt6fH4QDCDP8IHxN7EWClecJ4xLEqMO6E74')" }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-3 w-full flex justify-between items-end">
            <div>
              <p className="text-[#ff4500] text-[6px] uppercase tracking-widest font-extrabold mb-0.5">Evening Special</p>
              <h4 className="text-[10px] font-bold text-white leading-tight">Summer Solstice Menu</h4>
            </div>
            <button className="bg-[#ff4500] hover:bg-[#d83900] text-white text-[7px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md active:scale-95 transition-transform">
              Launch Update
            </button>
          </div>
        </div>
      </div>

      {/* Dark Mode Bottom Nav */}
      <nav className="h-14 border-t border-[#2a2a2a] bg-[#121212] flex items-center justify-around z-10 shrink-0 px-2 pb-safe">
        <div className="bg-[#ff4500]/15 text-[#ff4500] rounded-full px-3 py-1.5 flex items-center gap-1 font-bold text-[9px] tracking-wide">
          <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>timer</span>
          <span>Status</span>
        </div>
        <div className="text-[#a0a0a0] flex flex-col items-center justify-center hover:text-white transition-colors text-[8px] font-medium gap-0.5">
          <span className="material-symbols-outlined text-[16px]">receipt_long</span>
          <span>Order</span>
        </div>
        <div className="text-[#a0a0a0] flex flex-col items-center justify-center hover:text-white transition-colors text-[8px] font-medium gap-0.5">
          <span className="material-symbols-outlined text-[16px]">restaurant_menu</span>
          <span>Menu</span>
        </div>
        <div className="text-[#a0a0a0] flex flex-col items-center justify-center hover:text-white transition-colors text-[8px] font-medium gap-0.5">
          <span className="material-symbols-outlined text-[16px]">person_raised_hand</span>
          <span>Service</span>
        </div>
      </nav>

      {/* Floating Action Button (FAB) */}
      <div className="absolute bottom-16 right-3.5 z-20 pointer-events-auto">
        <button className="w-9 h-9 bg-[#ff4500] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#d83900] active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-lg">add</span>
        </button>
      </div>
    </div>
  );
}

function GuestMenuScreen() {
  return (
    <div className="relative w-full h-full flex flex-col bg-[#fffaf6] text-[#1b1c1c] select-none font-sans">
      {/* Header */}
      <header className="h-14 flex items-center justify-between px-3.5 shrink-0 z-10 bg-white/40 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#ff4d1f] flex items-center justify-center rounded-full text-white text-xs font-black shadow-xs">
            M
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-[#1b1c1c]">Mazaar Restaurant</span>
            <span className="text-[8px] text-[#5d4038]/80 font-medium">5 · 5 seats</span>
          </div>
        </div>
        <button className="w-8 h-8 rounded-full border border-neutral-200/50 flex items-center justify-center text-neutral-600 bg-white shadow-xs active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-base">light_mode</span>
        </button>
      </header>

      {/* Main Guest Menu area (Scrollable) */}
      <div className="flex-1 overflow-y-auto px-3.5 pb-20 pt-3 space-y-3.5 scrollbar-thin">
        {/* Greetings & Headline */}
        <div>
          <p className="text-[8px] text-[#5d4038] uppercase font-bold tracking-wider mb-0.5">Good afternoon · lunch menu</p>
          <h2 className="text-base font-extrabold text-[#1b1c1c] leading-tight">
            What will you <span className="italic text-[#ff4d1f] font-serif">crave tonight?</span>
          </h2>
        </div>

        {/* Live Floor Card */}
        <div className="bg-gradient-to-br from-amber-50/70 to-orange-50/30 border border-dashed border-amber-200/40 p-3 rounded-xl relative">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00C853] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00C853]"></span>
            </span>
            <span className="text-[9px] font-extrabold text-[#1b1c1c] tracking-wide">LIVE FLOOR</span>
            <span className="text-[8px] font-bold px-2 py-0.5 bg-neutral-900 text-white rounded-full absolute top-3 right-3 shadow-xs">0 tables now</span>
          </div>
          <div className="text-center mt-3.5 py-1">
            <p className="text-[10px] font-bold text-[#5d4038] mb-0.5">Floor is quiet</p>
            <p className="text-[8px] text-[#a0a0a0] leading-normal">Orders from the last 2 hours show up here</p>
          </div>
        </div>

        {/* Lunchtime Hits */}
        <div className="space-y-2.5">
          <div className="flex justify-between items-center">
            <h3 className="text-[11px] font-extrabold text-[#1b1c1c]">
              Lunchtime <span className="italic text-neutral-800 font-serif">hits</span>
            </h3>
            <button className="flex items-center gap-1 px-2.5 py-1 bg-white border border-neutral-200/60 text-[8px] font-semibold text-neutral-700 rounded-full active:scale-95 transition-transform">
              <span>Yesterday</span>
              <span className="material-symbols-outlined text-[10px]">expand_more</span>
            </button>
          </div>
          
          <p className="text-[8px] text-[#5f5e5e] -mt-1 leading-none">Yesterday's most loved dishes</p>

          {/* Green Salad Item Card */}
          <div className="relative w-full h-40 rounded-xl overflow-hidden shadow-xs border border-neutral-100 bg-white flex flex-col justify-end">
            <img 
              className="absolute inset-0 w-full h-full object-cover opacity-90" 
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop" 
              alt="Green Salad" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"></div>
            
            {/* Badges */}
            <span className="absolute top-2.5 left-2.5 bg-[#ff9f00] text-white px-1.5 py-0.5 rounded text-[8px] font-extrabold tracking-wider shadow-xs">#1</span>
            <span className="absolute top-2.5 right-2.5 text-white bg-black/25 w-6 h-6 flex items-center justify-center rounded-full shadow-xs">
              <span className="material-symbols-outlined text-[14px]">photo_camera</span>
            </span>

            {/* Product labels */}
            <div className="p-3.5 z-10">
              <h4 className="text-[11px] font-black text-white tracking-wider mb-0.5">GREEN SALAD</h4>
              <p className="text-[8px] text-white/80 font-medium flex items-center gap-1">
                <span>🔥 1 yesterday</span>
              </p>
            </div>
          </div>
        </div>

        {/* Categories Section */}
        <div className="space-y-2.5">
          {/* Main Pills */}
          <div className="flex gap-1.5 overflow-x-auto scrollbar-none py-0.5">
            <span className="bg-neutral-900 text-white rounded-full px-3 py-1 text-[8px] sm:text-[9px] font-bold shrink-0 shadow-xs">All</span>
            <span className="bg-white border border-neutral-200 text-neutral-600 rounded-full px-3 py-1 text-[8px] sm:text-[9px] font-medium shrink-0 shadow-xs">Salad & Curds</span>
            <span className="bg-white border border-neutral-200 text-neutral-600 rounded-full px-3 py-1 text-[8px] sm:text-[9px] font-medium shrink-0 shadow-xs">Soup & Bread</span>
            <span className="bg-white border border-neutral-200 text-neutral-600 rounded-full px-3 py-1 text-[8px] sm:text-[9px] font-medium shrink-0 shadow-xs">Sweets</span>
          </div>

          {/* Quick Filter Sub-Pills */}
          <div className="flex gap-1.5 overflow-x-auto scrollbar-none py-0.5">
            <span className="bg-white border border-neutral-200 text-neutral-700 rounded-full px-2 py-0.5 text-[8px] font-semibold flex items-center gap-0.5 shrink-0 shadow-xs">
              <span className="material-symbols-outlined text-[10px] text-amber-500 font-bold">bolt</span> Ready fast
            </span>
            <span className="bg-white border border-neutral-200 text-neutral-700 rounded-full px-2 py-0.5 text-[8px] font-semibold shrink-0 shadow-xs">+ Under ₹100</span>
            <span className="bg-white border border-neutral-200 text-neutral-700 rounded-full px-2 py-0.5 text-[8px] font-semibold shrink-0 shadow-xs">+ Under ₹150</span>
            <span className="bg-white border border-neutral-200 text-neutral-700 rounded-full px-2 py-0.5 text-[8px] font-semibold flex items-center gap-0.5 shrink-0 shadow-xs">
              <span className="material-symbols-outlined text-[10px] text-red-500">local_fire_department</span> Spicy
            </span>
          </div>

          <div className="flex justify-between items-center pt-1 border-t border-neutral-100">
            <span className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest">SALAD & CURDS</span>
            <span className="text-[8px] font-bold text-neutral-500">3</span>
          </div>
        </div>
      </div>

      {/* Floating Action Banner: AI Recommender "Help me choose" */}
      <div className="absolute bottom-16 inset-x-3.5 z-20 pointer-events-auto">
        <div className="bg-gradient-to-r from-[#ff3366] to-[#ff6600] text-white p-2.5 rounded-full flex items-center justify-between shadow-lg relative">
          <div className="flex items-center gap-2 pl-1.5">
            <span className="material-symbols-outlined text-base animate-pulse">auto_awesome</span>
            <div className="flex flex-col">
              <span className="text-[9px] font-black tracking-wide leading-none">Help me choose</span>
              <span className="text-[7.5px] text-white/80 font-medium mt-0.5">Mood · hunger · budget · group</span>
            </div>
          </div>
          <button className="w-7 h-7 rounded-full bg-white text-rose-600 flex items-center justify-center shadow-md active:scale-90 transition-transform">
            <span className="material-symbols-outlined text-base font-bold">chevron_right</span>
          </button>
        </div>
      </div>

      {/* Light pink guest bottom nav */}
      <nav className="h-14 border-t border-[#e2dfde] bg-[#faf0eb] flex items-center justify-around z-10 shrink-0 px-2 pb-safe">
        <div className="bg-[#ff4d1f]/10 text-[#ff4d1f] rounded-full px-3 py-1.5 flex items-center gap-1 font-bold text-[9px] tracking-wide">
          <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant</span>
          <span>MENU</span>
        </div>
        <div className="text-neutral-500 flex flex-col items-center justify-center hover:text-[#ff4d1f] transition-colors text-[8px] font-bold gap-0.5">
          <span className="material-symbols-outlined text-[16px]">shopping_cart</span>
          <span>CART</span>
        </div>
        <div className="text-neutral-500 flex flex-col items-center justify-center hover:text-[#ff4d1f] transition-colors text-[8px] font-bold gap-0.5">
          <span className="material-symbols-outlined text-[16px]">receipt_long</span>
          <span>ORDERS</span>
        </div>
      </nav>
    </div>
  );
}

function MobilePhoneFrame({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="landing-phone-frame">
      <div className="landing-phone-frame__screen">
        {activeIndex === 0 ? (
          <ScannerScreen />
        ) : activeIndex === 1 ? (
          <ProcessingScreen />
        ) : activeIndex === 2 ? (
          <PreviewScreen />
        ) : activeIndex === 3 ? (
          <CommandCenterScreen />
        ) : (
          <GuestMenuScreen />
        )}
      </div>
      <img
        alt=""
        aria-hidden
        className="landing-phone-frame__device"
        decoding="async"
        draggable={false}
        height={PHONE_FRAME.height}
        src={PHONE_FRAME.src}
        width={PHONE_FRAME.width}
      />
    </div>
  );
}


export function HeroPhoneShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideCount = HERO_SCREEN_SLIDES.length;

  useEffect(() => {
    if (slideCount <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slideCount);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [slideCount]);

  return (
    <div className="landing-hero-showcase relative w-auto shrink-0">
      <div className="landing-hero-phone-card landing-hero-phone-card--solo relative w-[calc(13rem+50px)] sm:w-[calc(15rem+50px)] lg:w-[calc(15rem+50px)] xl:w-[calc(18rem+50px)]">
        {/* Floating Bubble 1 - Scanner Status (Left Side, Active on Slide 0 - Scanner) */}
        <div 
          className={`absolute -left-10 sm:-left-14 top-[22%] z-30 flex items-center gap-3 rounded-2xl border border-[#ff4d1f]/35 bg-zinc-950/95 p-3 sm:p-3.5 shadow-[0_10px_35px_rgba(255,77,31,0.08)] backdrop-blur-md animate-[float_4s_ease-in-out_infinite] pointer-events-none w-[155px] sm:w-[185px] transition-all duration-500 transform ${
            activeIndex === 0 
              ? "opacity-100 translate-x-0 scale-100" 
              : "opacity-0 -translate-x-4 scale-95 pointer-events-none"
          }`}
        >
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 text-sm sm:text-base font-bold animate-pulse">
            🔍
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-black text-white tracking-tight leading-snug truncate">Scanning Menu</p>
            <p className="text-[9px] sm:text-[11px] font-bold text-neutral-300 leading-tight mt-0.5 truncate">Detecting layout...</p>
          </div>
        </div>

        {/* Floating Bubble 2 - Digitizer Status (Right Side, Active on Slide 1 - Digitizer) */}
        <div 
          className={`absolute -right-10 sm:-right-14 bottom-[26%] z-30 flex items-center gap-3 rounded-2xl border border-[#ff4d1f]/35 bg-zinc-950/95 p-3 sm:p-3.5 shadow-[0_10px_35px_rgba(255,77,31,0.08)] backdrop-blur-md animate-[float_4s_ease-in-out_infinite] [animation-delay:2s] pointer-events-none w-[155px] sm:w-[185px] transition-all duration-500 transform ${
            activeIndex === 1 
              ? "opacity-100 translate-x-0 scale-100" 
              : "opacity-0 translate-x-4 scale-95 pointer-events-none"
          }`}
        >
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 text-sm sm:text-base font-bold">
            ✓
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-black text-white tracking-tight leading-snug truncate">AI Extraction</p>
            <p className="text-[9px] sm:text-[11px] font-bold text-neutral-300 leading-tight mt-0.5 truncate">24 dishes digitized</p>
          </div>
        </div>

        {/* Floating Bubble 3 - Preview Status (Left Side, Active on Slide 2 - Preview) */}
        <div 
          className={`absolute -left-10 sm:-left-14 bottom-[26%] z-30 flex items-center gap-3 rounded-2xl border border-[#ff4d1f]/35 bg-zinc-950/95 p-3 sm:p-3.5 shadow-[0_10px_35px_rgba(255,77,31,0.08)] backdrop-blur-md animate-[float_4s_ease-in-out_infinite] [animation-delay:1s] pointer-events-none w-[155px] sm:w-[185px] transition-all duration-500 transform ${
            activeIndex === 2 
              ? "opacity-100 translate-x-0 scale-100" 
              : "opacity-0 -translate-x-4 scale-95 pointer-events-none"
          }`}
        >
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 text-sm sm:text-base font-bold">
            🚀
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-black text-white tracking-tight leading-snug truncate">Concierge Live</p>
            <p className="text-[9px] sm:text-[11px] font-bold text-neutral-300 leading-tight mt-0.5 truncate">Menu is launched!</p>
          </div>
        </div>

        {/* Floating Bubble 4 - CommandCenter Status (Right Side, Active on Slide 3 - CommandCenter) */}
        <div 
          className={`absolute -right-10 sm:-right-14 top-[22%] z-30 flex items-center gap-3 rounded-2xl border border-[#ff4d1f]/35 bg-zinc-950/95 p-3 sm:p-3.5 shadow-[0_10px_35px_rgba(255,77,31,0.08)] backdrop-blur-md animate-[float_4s_ease-in-out_infinite] [animation-delay:3s] pointer-events-none w-[155px] sm:w-[185px] transition-all duration-500 transform ${
            activeIndex === 3 
              ? "opacity-100 translate-x-0 scale-100" 
              : "opacity-0 translate-x-4 scale-95 pointer-events-none"
          }`}
        >
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400 text-sm sm:text-base font-bold">
            📈
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-black text-white tracking-tight leading-snug truncate">Manager Board</p>
            <p className="text-[9px] sm:text-[11px] font-bold text-neutral-300 leading-tight mt-0.5 truncate">Live floor analytics</p>
          </div>
        </div>

        {/* Floating Bubble 5 - AI Recommender (Left Side, Active on Slide 4 - GuestMenu) */}
        <div 
          className={`absolute -left-10 sm:-left-14 bottom-[26%] z-30 flex items-center gap-3 rounded-2xl border border-[#ff4d1f]/35 bg-zinc-950/95 p-3 sm:p-3.5 shadow-[0_10px_35px_rgba(255,77,31,0.08)] backdrop-blur-md animate-[float_4s_ease-in-out_infinite] pointer-events-none w-[155px] sm:w-[185px] transition-all duration-500 transform ${
            activeIndex === 4 
              ? "opacity-100 translate-x-0 scale-100" 
              : "opacity-0 -translate-x-4 scale-95 pointer-events-none"
          }`}
        >
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-pink-500/10 text-pink-400 text-sm sm:text-base font-bold">
            🪄
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-black text-white tracking-tight leading-snug truncate">AI Recommender</p>
            <p className="text-[9px] sm:text-[11px] font-bold text-neutral-300 leading-tight mt-0.5 truncate">Choose with AI help</p>
          </div>
        </div>

        {/* Floating Bubble 6 - Social Dining (Right Side, Active on Slide 4 - GuestMenu) */}
        <div 
          className={`absolute -right-10 sm:-right-14 top-[22%] z-30 flex items-center gap-3 rounded-2xl border border-[#ff4d1f]/35 bg-zinc-950/95 p-3 sm:p-3.5 shadow-[0_10px_35px_rgba(255,77,31,0.08)] backdrop-blur-md animate-[float_4s_ease-in-out_infinite] [animation-delay:2s] pointer-events-none w-[155px] sm:w-[185px] transition-all duration-500 transform ${
            activeIndex === 4 
              ? "opacity-100 translate-x-0 scale-100" 
              : "opacity-0 translate-x-4 scale-95 pointer-events-none"
          }`}
        >
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 text-sm sm:text-base font-bold animate-pulse">
            👥
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-black text-white tracking-tight leading-snug truncate">Social Dining</p>
            <p className="text-[9px] sm:text-[11px] font-bold text-neutral-300 leading-tight mt-0.5 truncate">See what others order</p>
          </div>
        </div>


        <MobilePhoneFrame activeIndex={activeIndex} />
      </div>
    </div>
  );
}
