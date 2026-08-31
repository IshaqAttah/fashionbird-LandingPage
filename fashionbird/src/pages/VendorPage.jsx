import Navbar from "../components/Navbar";
import Button from "../components/Button";
import FeatureGrid from "../components/FeatureGrid";
import PhoneMockup from "../components/PhoneMockup";
import PhoneShowcase from "../components/PhoneShowcase";
import Steps from "../components/Steps";
import DownloadCTA from "../components/DownloadCTA";
import Footer from "../components/Footer";
import { vendorFeatures, vendorStats } from "../utils/data";
import vendorHero from "../assets/vendorHero.svg"
import heroBg from "../assets/vendorBG.svg"
import MarqueeStrip from "../components/MarqueeStrip";

export default function VendorPage({ mode, onModeChange }) {
  return (
    <>
      <Navbar mode={mode} onModeChange={onModeChange} />

      <main>

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#171717] pt-[68px] text-white"
        style={{backgroundImage: `linear-gradient(rgba(26,26,26,0.9), rgba(26,26,26,0.9)), url(${heroBg})`}}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(182,58,39,.18),transparent_35%)]" />
          <div className="container-page relative flex min-h-[590px] items-center justify-between gap-10 py-14">
            <div className="max-w-xl">
              <span className="inline-flex rounded-full bg-brand/20 px-3 py-1 text-[9px] font-bold text-[#dc755e]">
                Vendor Mobile Exclusive
              </span>
              <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-[48px]">
                Manage your
                <br />
                Fashionbird store from
                <br />
                anywhere.
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-6 text-white/55">
                The Fashionbird Vendor app lets you snap and upload products,
                respond to orders, update inventory, and track deliveries — all from your phone.
              </p>

              <div className="mt-7 flex flex-wrap gap-8">
                {vendorStats.map(([value, label]) => (
                  <div key={value}>
                    <p className="text-lg font-extrabold">{value}</p>
                    <p className="mt-1 text-[8px] text-white/45">{label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button variant="light">◉ Watch a demo</Button>
                <Button>Get the Vendor App →</Button>
              </div>
            </div>

            <div className="relative hidden min-w-[420px] justify-center lg:flex">
              <img src={vendorHero} alt="" />
            </div>
          </div>
        </section>

        {/* Marquee Strip */}
        <div className="bg-white py-2 text-center text-[8px] text-[#716966]">
          {/* <div className="container-page flex flex-wrap justify-between gap-2">
            <span>✓ Free for all Fashionbird vendors</span>
            <span>✓ Sync with your web dashboard in real time</span>
            <span>✓ Available on iOS and Android</span>
            <span>✓ No extra login required</span>
            <span>✓ Upload unlimited products</span>
          </div> */}

          <MarqueeStrip mode={mode}/>
        </div>

        {/* Features Section */}
        <section id="features" className="bg-[#FDF4F3] py-20">
          <div className="container-page">
            <p className="text-center text-[9px] font-bold uppercase tracking-widest text-brand">Why use the vendor app?</p>
            <h2 className="mx-auto mt-2 max-w-xl text-center text-2xl font-extrabold leading-tight sm:text-3xl">
              Everything you do on desktop — now in your pocket.
            </h2>
            <div className="mt-10">
              <FeatureGrid features={vendorFeatures} mode={mode} />
            </div>
          </div>
        </section>

        {/* App Demo */}
        <PhoneShowcase vendor />

        {/* Simple Steps */}
        <Steps vendor />

        {/* Download App */}
        <DownloadCTA vendor />
      </main>

      <Footer />
    </>
  );
}