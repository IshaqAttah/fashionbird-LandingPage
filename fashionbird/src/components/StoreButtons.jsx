import { Apple, Play } from "lucide-react";
import appleIcon from '../assets/icons/appleIcon.svg'
import appStore from '../assets/icons/appStoreIcon.svg'

export default function StoreButtons({ light = false }) {
  const base = light
    ? "bg-white text-black border-black/10"
    : "bg-[#171717] text-white border-white/10";

  return (
    <div className="flex flex-wrap gap-3">
      <button className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left ${base}`}>
        <img src={appleIcon} alt="" />
        <span className="leading-none">
          <small className="block text-[8px] opacity-70">Download on the</small>
          <strong className="text-xs">App Store</strong>
        </span>
      </button>

      <button className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left ${base}`}>
        <img src={appStore} alt="" />
        <span className="leading-none">
          <small className="block text-[8px] opacity-70">GET IT ON</small>
          <strong className="text-xs">Google Play</strong>
        </span>
      </button>
    </div>
  );
}