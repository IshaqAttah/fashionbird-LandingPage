import { Menu, Store, UsersRound, X } from "lucide-react";
import { useState } from "react";
import Button from "./Button";

export default function Navbar({ mode, onModeChange }) {
  const [open, setOpen] = useState(false);
  const vendor = mode === "vendor";

  const nav = vendor
    ? [
        ["#features", "Features"],
        ["#steps", "Getting started"],
        ["#download", "Download"],
      ]
    : [
        ["#features", "Features"],
        ["#story", "Our story"],
        ["#download", "Download"],
      ];

  return (
    <header className={`absolute inset-x-0 top-0 z-50 border-b border-black/5 backdrop-blur-md ${
                !vendor ? "bg-white" : "bg-[rgba(0,0,0,0.5)]"
              }`}>
      <div className="container-page flex h-[68px] items-center justify-between">
        <div className="flex sm:gap-0 md:gap-[48px] items-center">
          <a href="#" className={`text-sm md:text-xl font-extrabold tracking-tight ${
                !vendor ? "text-brand" : "text-white"
              }`}>
          Fashionbird
          </a>

          <div className={`flex rounded-full p-2 text-[8px] md:text-[11px] font-semibold ${
                !vendor ? "bg-white" : "bg-[rgba(255,255,255,0.1)]"
              }`}>
            <button
              onClick={() => onModeChange("customer")}
              className={`rounded-full px-4 py-2 transition flex items-center gap-1 md:gap-2 ${
                !vendor ? "bg-white text-brand" : "text-[#8c8684]"
              }`}
            >
              <UsersRound className="w-3"/> Customer
            </button>
            <button
              onClick={() => onModeChange("vendor")}
              className={`rounded-full px-4 py-2 transition flex items-center gap-1 ${
                vendor ? "bg-brand text-white shadow-sm" : "text-[#8c8684]"
              }`}
            >
              <Store size={16}/> For Vendors
            </button>
          </div>
        </div>
        <div className="hidden items-center gap-8 md:flex">

          <nav className="flex items-center gap-6 text-xs text-[#6d6866]">
            {nav.map(([href, label]) => (
              <a key={href} href={href} className="hover:text-brand">
                {label}
              </a>
            ))}
          </nav>

          <Button className="px-5 py-2.5 text-xs">
            {vendor ? "Download Vendor App →" : "Get the App →"}
          </Button>
        </div>

        <button
          className="rounded-lg p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-white px-5 py-5 md:hidden">
          <div className="mb-4 flex rounded-full bg-[#f3efed] p-1 text-xs font-semibold">
            <button
              onClick={() => { onModeChange("customer"); setOpen(false); }}
              className={`flex-1 rounded-full px-3 py-2 ${!vendor ? "bg-white text-brand" : "text-[#8c8684]"}`}
            >
              Customer
            </button>
            <button
              onClick={() => { onModeChange("vendor"); setOpen(false); }}
              className={`flex-1 rounded-full px-3 py-2 ${vendor ? "bg-brand text-white" : "text-[#8c8684]"}`}
            >
              For Vendors
            </button>
          </div>
          <nav className="grid gap-3 text-sm">
            {nav.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}