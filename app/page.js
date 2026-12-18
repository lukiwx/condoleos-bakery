"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Sections from "@/components/Sections";
import ContactFooter from "@/components/ContactFooter";
import EditorDrawer from "@/components/EditorDrawer";
import SmoothScroll from "@/components/SmoothScroll";
import { useSite } from "@/context/SiteContext";

export default function HomePage() {
  const { setIsDrawerOpen } = useSite();
  const [activeTab, setActiveTab] = useState("brand");

  const handleEditSection = (tabId) => {
    setActiveTab(tabId);
    setIsDrawerOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-bgPrimary text-textPrimary transition-colors duration-500 ease-out">
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">
        <Hero onEditSection={handleEditSection} />
        <Sections onEditSection={handleEditSection} />
        <ContactFooter onEditSection={handleEditSection} />
      </main>
      <EditorDrawer activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
