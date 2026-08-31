import { QrCode } from "lucide-react";
import StoreButtons from "./StoreButtons";
import PhoneMockup from "./PhoneMockup";
import barcode from "../assets/barcode.svg"
import downloadApp2 from "../assets/downloadApp_2.svg"
import downloadApp1 from "../assets/downloadApp_1.svg"

export default function DownloadCTA({ vendor = false }) {
  return (
    <section id="download" className="bg-gradient-to-br from-[#241512] via-[#21100c] to-[#130b09] py-16 text-white">
      <div className="container-page flex flex-col items-center justify-between gap-10 md:flex-row">
        <div className="max-w-xl">
          <p className="text-[9px] font-bold uppercase tracking-widest text-[#db765f]">
            {vendor ? "Download the vendor app" : "Get the app"}
          </p>
          <h2 className="mt-3 font-extrabold leading-tight sm:text-3xl">
            {vendor
              ? "Scan. Log in. Start selling — from anywhere."
              : "Download Fashionbird. Fashion that fits in your pocket."}
          </h2>
          <p className="mt-4 max-w-lg text-[12px] leading-6 text-white/55">
            {vendor
              ? "It's free for all Fashionbird vendors. Your store, your inventory, and your orders — always with you."
              : "Free to download. Discover exclusive deals, Virtual Try-On, live delivery tracking, and more."}
          </p>

          {vendor ? '' : 
          <div className="mt-5">
            <img src={barcode} alt=""/>
            <p className="text-[12px] pt-2">Scan to download</p>
          </div>}

          <div className="mt-6">
            <StoreButtons light />
          </div>
        </div>

        <div className="hidden md:block">
          {vendor ? 
          <div className="mt-5">
            <img src={barcode} alt="Scan bar code to download" className="w-[250px]"/>
            <p className="text-[12px] pt-2 text-center">Scan to download</p>
          </div> : 
          <div className="flex justify-center max-w-xl">
            <img src={downloadApp2} alt="" className=" -mr-5 w-[230px]"/>
            <img src={downloadApp1} alt="" className="-ml-5 w-[230px]"/>
          </div>}
        </div>
      </div>
    </section>
  );
}