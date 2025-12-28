"use client";

import { useState } from "react";
import Image from "next/image";
import DesktopMenu from "./DesktopMenu";
import MobileMenu from "./MobileMenu";
import { FaFacebookF, FaYoutube, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-primary">
      {/* Top Bar */}
      <div className="hidden md:flex justify-between items-center px-[100px] py-2 bg-primary text-white text-sm bt">

        <div className="flex gap-4">
          <span>📞 +919920060062</span>
          <span>✉ hello@locationshub.in</span>
        </div>
        <div className="flex gap-3 text-lg">
          <FaFacebookF />
          <FaYoutube />
          <FaInstagram />
          <FaWhatsapp />
        </div>
      </div>

      {/* Main Header */}
     <div className="flex items-center justify-between px-4 sm:px-6 md:px-[100px] py-4 bg-primary">

        <Image
          src="https://www.locationshub.in/wp-content/uploads/2024/09/loaction-hub-logo-final.svg"
          alt="Locations Hub"
          width={180}
          height={40}
          priority
        />

        <DesktopMenu />

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden text-white text-2xl font-[700]"
        >
          ☰
        </button>
      </div>

      <MobileMenu open={open} setOpen={setOpen} />
    </header>
  );
}
