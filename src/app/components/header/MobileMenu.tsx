"use client";

import { useState } from "react";
import { menu } from "@/data/menu";

export default function MobileMenu({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  const [active, setActive] = useState<string | null>(null);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40">
      {/* Drawer */}
      <div className="absolute bg-second right-0 top-0 h-full w-[85%] bg-light p-6 overflow-y-auto">
        {/* Close */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-4 right-4 text-xl font-bold text-primary"
        >
          ✕
        </button>

        {/* Menu */}
        <nav className="mt-12 text-primary">
          {menu.map((item) => (
            <div key={item.name} className="border-b border-gray-200 py-3">
              {item.children ? (
                <>
                  {/* Parent */}
                  <button
                    onClick={() =>
                      setActive(active === item.name ? null : item.name)
                    }
                    className="flex w-full items-center justify-between font-[600]"
                  >
                    {item.name}
                    <span className="text-xl">
                      {active === item.name ? "−" : "+"}
                    </span>
                  </button>

                  {/* Children */}
                  {active === item.name && (
                    <div className="mt-3 ml-4 space-y-3 text-sm">
                      {item.children.map((child) => (
                        <a
                          key={child.name}
                          href={child.href}
                          className="block menu-link"
                        >
                          {child.name}
                        </a>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <a href={item.href} className="block font-[600] menu-link">
                  {item.name}
                </a>
              )}
            </div>
          ))}
        </nav>

        {/* Contact Info */}
        <div className="mt-10 space-y-3 text-sm text-primary">
          <div>📞 +919920060062</div>
          <div>✉ hello@locationshub.in</div>
        </div>

        {/* WhatsApp */}
        <a
          href="https://wa.me/919920060062"
          className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
