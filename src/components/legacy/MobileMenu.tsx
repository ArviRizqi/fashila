"use client";
import { AlignLeft } from "lucide-react";
import React, { useState } from "react";
import SidebarMenu from "@/components/legacy/SidebarMenu";

const MobialeMenu = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
        <AlignLeft className="hover:text-dark-green md:hidden hoverEffect hover:cursor-pointer " />
      </button>

      <div className="md:hidden ">
        <SidebarMenu
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
      </div>
    </>
  );
};

export default MobialeMenu;
