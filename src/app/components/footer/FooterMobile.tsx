"use client";

import { useState } from "react";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

export default function FooterMobile() {
  const [open, setOpen] = useState(false);

  return (
    <footer className="block md:hidden bg-primary text-white px-6 pt-10 pb-6">
      {/* ADDRESS */}
      <div>
        <h3 className="font-[700] mb-3">Address</h3>
        <p className="text-sm leading-6">
          Plot No 648, Nadsur Village,
          <br />
          Khopoli Pali Road, Raigad, Sudhagad,
          <br />
          Maharashtra 410205
        </p>

        <p className="mt-4 text-sm">
          Contact - 9920060062
          <br />
          Mail - hello@locationshub.in
        </p>

        {/* Social Icons */}
        <div className="flex gap-3 mt-5">
          {[FaFacebookF, FaYoutube, FaInstagram, FaWhatsapp].map(
            (Icon, i) => (
              <span
                key={i}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/15"
              >
                <Icon />
              </span>
            )
          )}
        </div>
      </div>

      {/* USEFUL LINKS (ALWAYS VISIBLE – LIKE IMAGE) */}
      <div className="mt-8">
        <h3 className="font-[700] mb-3">Useful Links</h3>
        <ul className="space-y-2 text-sm">
          <li>
            <a href="/blog">BLOG</a>
          </li>
          <li>
            <a href="/about-us">ABOUT US</a>
          </li>
          <li>
            <a href="/cancellation-policy">CANCELLATION POLICY</a>
          </li>
          <li>
            <a href="/terms-and-condition">TERMS AND CONDITION</a>
          </li>
          <li>
            <a href="/privacy-policy">PRIVACY POLICY</a>
          </li>
        </ul>
      </div>

      {/* FOOTER MENU ACCORDION */}
      <div className="mt-8 border-t border-white/20 pt-4">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center justify-center gap-2 w-full font-[600]"
        >
          <span className="text-xl">≡</span>
          Footer-Menu
        </button>

        {open && (
          <ul className="mt-4 space-y-3 text-sm text-center">
            <li>
              <a href="/sets">Sets</a>
            </li>
            <li>
              <a href="/setups">Setups</a>
            </li>
            <li>
              <a href="/add-on-services">Add On Services</a>
            </li>
            <li>
              <a href="/contact-us">Contact Us</a>
            </li>
          </ul>
        )}
      </div>

      {/* COPYRIGHT */}
      <p className="mt-6 text-xs text-center">
        Locations Hub © 2024. All Rights Reserved.
        <br />
        Powered By Kleverk Design Pvt Ltd
      </p>
    </footer>
  );
}
