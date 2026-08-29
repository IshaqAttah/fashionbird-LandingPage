import { QrCode } from "lucide-react";
import StoreButtons from "./StoreButtons";
import PhoneMockup from "./PhoneMockup";

export default function DownloadCTA({ vendor = false }) {
  return (
    <section id="download" className="bg-gradient-to-br from-[#241512] via-[#21100c] to-[#130b09] py-16 text-white">
      <div className="container-page flex flex-col items-center justify-between gap-10 md:flex-row">
        <div className="max-w-xl">
          <p className="text-[9px] font-bold uppercase tracking-widest text-[#db765f]">
            {vendor ? "Download the vendor app" : "Get the app"}
          </p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
            {vendor
              ? "Scan. Log in. Start selling — from anywhere."
              : "Download Fashionbird. Fashion that fits in your pocket."}
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-6 text-white/55">
            {vendor
              ? "It's free for all Fashionbird vendors. Your store, your inventory, and your orders — always with you."
              : "Free to download. Discover exclusive deals, Virtual Try-On, live delivery tracking, and more."}
          </p>

          <div className="mt-6">
            <StoreButtons light />
          </div>
        </div>

        <div className="flex items-end gap-4">
          <div className="rounded-2xl bg-white p-3 text-black">
            <QrCode size={92} strokeWidth={1.5} />
            <p className="mt-2 text-center text-[8px] text-gray-500">Scan to download</p>
          </div>
          <div className="hidden sm:block">
            <PhoneMockup variant={vendor ? "vendor" : "shopper"} type={vendor ? "dashboard" : "home"} size="sm" />
          </div>
        </div>
      </div>
    </section>
  );
}