import PhoneMockup from "./PhoneMockup";
import appDemo1 from "../assets/appDemo.svg"
import appDemo2 from "../assets/vendorDemoApp.svg"

export default function PhoneShowcase({ vendor = false }) {
  const screens = vendor
    ? ["products", "inventory", "dashboard", "analytics", "notifications"]
    : ["home", "cart", "tryon", "orders", "home"];

  return (
    <section className="overflow-hidden bg-[#171717] py-16 text-white">
      <div className="container-page">
        <h2 className="text-center text-2xl font-extrabold sm:text-3xl">
          A closer look at the {vendor ? "vendor app" : "app"}
        </h2>

        <div className="mt-10 flex items-end justify-center gap-3 sm:gap-5">
          {vendor ? <img src={appDemo2}/> : <img src={appDemo1}/>}
        </div>
      </div>
    </section>
  );
}