// import Navbar from "../components/Navbar";
import Button from "../components/Button";
import MarqueeStrip from "../components/MarqueeStrip";
import FeatureGrid from "../components/FeatureGrid";
import PhoneMockup from "../components/PhoneMockup";
import PhoneShowcase from "../components/PhoneShowcase";
import Steps from "../components/Steps";
import DownloadCTA from "../components/DownloadCTA";
import Footer from "../components/Footer";
import StoreButtons from "../components/StoreButtons";
import { shopperFeatures, shopperStats } from "../utils/data";
import customerHero from '../assets/customerHero.svg'

const CustomerPage = ({ mode, onModeChange }) => {
  return (
    <>
      {/* <Navbar mode={mode} onModeChange={onModeChange} /> */}

      <main>

        {/* Hero page */}
        <section className="overflow-hidden bg-[#fff6f4] pt-[68px]">
          <div className="container-page flex min-h-[560px] items-center justify-between gap-10 py-14 lg:min-h-[620px]">

            <div className="max-w-xl">
              <span className="inline-flex rounded-full bg-brand/10 px-3 py-1 text-[9px] font-bold text-brand">
                Nigeria's #1 Fashion App
              </span>
              <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-[60px]">
                Fashion that fits your life
                <br />
                — shop smarter on the{" "}
                <span className="text-brand">Fashionbird app.</span>
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-6 text-muted">
                Exclusive app-only deals, faster checkout, live delivery tracking,
                and Virtual Try-On — all in your pocket.
              </p>

              <div className="mt-6">
                <StoreButtons light />
              </div>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[9px] text-muted">
                {shopperStats.map(([value, label]) => (
                  <span key={value}>● {value} {label}</span>
                ))}
              </div>
            </div>

            <div className="relative hidden min-w-[420px] justify-center lg:flex">
              <div className="absolute h-[390px] w-[390px] rounded-full bg-brand/10 blur-3xl" />
              <img src={customerHero} alt=""/>
            </div>
          </div>
        </section>
        
        {/* Marquee */}
        {/* <div className="overflow-hidden bg-brand py-2 text-[8px] font-semibold text-white">
          <div className="flex min-w-max justify-around gap-10">
            {["50,000+ App Downloads", "Virtual Try-On Feature", "Exclusive App Deals", "Fast Delivery", "4.9 Star Rating"].map((x) => (
              <span key={x}>✦ {x}</span>
            ))}
          </div>
        </div> */}

        {/* <MarqueeStrip/> */}

        {/* Features section */}
        <section id="features" className="bg-white py-20">
          <div className="container-page">
            <p className="text-center text-[9px] font-bold uppercase tracking-widest text-brand">Why the app?</p>
            <h2 className="mx-auto mt-2 max-w-xl text-center text-2xl font-extrabold leading-tight sm:text-3xl">
              Everything a fashion lover needs, in one app.
            </h2>
            <div className="mt-10">
              <FeatureGrid features={shopperFeatures} />
            </div>
          </div>
        </section>

        {/* App demo */}
        <PhoneShowcase />

        {/* Our story section */}
        <section id="story" className="bg-[#fff6f4] py-20">
          <div className="container-page grid items-center gap-10 lg:grid-cols-[1fr_420px]">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-widest text-brand">Our story</p>
              <h2 className="mt-3 max-w-xl text-3xl font-extrabold leading-tight">
                Born in Africa. Built for every fashion lover.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-6 text-muted">
                Fashionbird was founded with one belief — that every African deserves access to premium,
                culturally rooted fashion, delivered fast and styled perfectly for them.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
                Our app is built for how you actually live — quick, mobile, and style-first.
                Whether you're dressing for an occasion or shopping for everyday essentials,
                Fashionbird has the look.
              </p>

              <div className="mt-8 flex gap-10">
                {[
                  ["500,000+", "App users"],
                  ["200+", "Local fashion brands"],
                  ["4.9★", "Average rating"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <p className="text-xl font-extrabold text-brand">{value}</p>
                    <p className="mt-1 text-[9px] text-muted">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative mx-auto h-[340px] w-full max-w-[400px]">
              <div className="absolute inset-x-10 bottom-0 h-64 rounded-full bg-brand/10 blur-2xl" />
              <div className="absolute bottom-4 left-20 h-56 w-32 rotate-[-4deg] rounded-[45%_45%_8%_8%] bg-[#1e1d1d]" />
              <div className="absolute bottom-1 right-10 h-72 w-40 rounded-[45%_45%_12%_12%] bg-gradient-to-b from-[#6d3b2c] to-[#b98a72]" />
              <div className="absolute bottom-0 left-8 h-40 w-24 rounded-[50%] bg-[#d3a084]" />
            </div>
          </div>
        </section>

        {/* Simple steps sectio */}
        <Steps />

        {/* Download App section */}
        <DownloadCTA />
      </main>

      {/* Footer section */}
      <Footer />
    </>
  )
}

export default CustomerPage