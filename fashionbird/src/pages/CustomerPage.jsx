import Navbar from "../components/Navbar";
import Button from "../components/Button";
import MarqueeStrip from "../components/MarqueeStrip";
import FeatureGrid from "../components/FeatureGrid";
import PhoneMockup from "../components/PhoneMockup";
import PhoneShowcase from "../components/PhoneShowcase";
import Steps from "../components/Steps";
import DownloadCTA from "../components/DownloadCTA";
import Footer from "../components/Footer";
import StoreButtons from "../components/StoreButtons";
import { customerFeatures, customerStats } from "../utils/data";
import customerHero from '../assets/customerHero.svg'
import ourStory from '../assets/ourStory.svg'

const CustomerPage = ({ mode, onModeChange }) => {
  return (
    <>
      <Navbar mode={mode} onModeChange={onModeChange} />

      <main>

        {/* Hero page */}
        <section className="overflow-hidden bg-[#FDF4F3] pt-[68px]">
          <div className="container-page flex min-h-[560px] items-center justify-between gap-10 py-14 lg:min-h-[620px]">

            <div className="max-w-xl">
              <span className="animate-fade-in inline-flex py-1 text-[9px] font-bold text-brand">
                Nigeria's #1 Fashion App
              </span>
              <h1 className="animate-fade-up mt-5 text-3xl font-black leading-[1.05] tracking-tight sm:text-2xl lg:text-[48px]">
                Fashion that fits your life
                <br />
                — shop smarter on the{" "}
                <span className="text-brand">Fashionbird </span>
                app.
              </h1>
              <p className="animate-fade-in animation-delay-400 mt-5 max-w-lg text-sm leading-6 lg:pr-26 sm:pr-0 text-muted">
                Exclusive app-only deals, faster checkout, live delivery tracking,
                and Virtual Try-On — all in your pocket.
              </p>

              <div className="animate-scale-in animation-delay-400 mt-6">
                <StoreButtons light />
              </div>

              <div className="animate-fade-in animation-delay-400 mt-7 flex flex-wrap gap-4 items-center text-[8px] text-muted">
                <span className="bg-green-500 h-2 w-2 rounded-full"></span>
                {customerStats.map(([value, label]) => (
                  <span key={value}> {value} {label}</span>
                ))}
              </div>
            </div>

            <div className="animate-scale-in relative hidden min-w-[420px] justify-center lg:flex">
              <div className="absolute h-[390px] w-[390px] rounded-full bg-brand/10 blur-3xl" />
              <img src={customerHero} alt=""/>
            </div>
          </div>
        </section>
        
        {/* Marquee */}
        <MarqueeStrip mode={mode}/>

        {/* Features section */}
        <section id="features" className="bg-white py-20">
          <div className="container-page">
            <p className="text-center text-[9px] font-bold uppercase tracking-widest text-brand">Why the app?</p>
            <h2 className="mx-auto mt-2 max-w-xl text-center text-2xl font-extrabold leading-tight sm:text-3xl">
              Everything a fashion lover needs, in one app.
            </h2>
            <div className="mt-10">
              <FeatureGrid features={customerFeatures} mode={mode} />
            </div>
          </div>
        </section>

        {/* App demo */}
        <PhoneShowcase />

        {/* Our story section */}
        <section id="story" className="bg-[#FDF4F3] py-20">
          <div className="container-page grid items-center gap-10 lg:grid-cols-[1fr_420px]">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-widest text-brand">Our story</p>
              <h2 className="mt-3 max-w-xl text-4xl font-extrabold leading-tight">
                Born in <span className="text-brand">Africa.</span> Built for every fashion lover.
              </h2>
              <p className="mt-5 max-w-xl text-sm pr-10 leading-6 text-muted">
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
            
            <div className="relative mx-auto w-full max-w-[400px]">
              <img src={ourStory} alt="" className="self-center" />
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