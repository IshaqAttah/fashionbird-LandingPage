import React from 'react'
import '../../styles/vendorLandingPage/vendorHero.scss'
import appImage from '../../assets/Container.svg'
import MarqueeStrip from './VendorMarqueeStrip'
import appleIcon from '../../assets/icons/appleIcon.svg'
import appStoreIcon from '../../assets/icons/appStoreIcon.svg'

const VendorHero = () => {
  return (
    <>
        <div className='vendor-hero-row'>
            <div className='hero-writeup'>
                <p className='brickColor'>Nigeria's #1 Fashion App</p>
                <h1>
                    Manage your <br /> Fashionbird store from <span className='blushColor'>anywhere.</span>
                </h1>
                <p>The Fashionbird Vendor app lets you snap and upload products, 
                    respond to orders, update inventory, and track deliveries 
                    — all from your phone, without opening a laptop.</p>
                <div className="apple-and-appstore">
                    <div className="apple">
                        <img src={appleIcon} alt="apple icon" />
                        <div>
                            <p>Download on the</p>
                            <h3>App Store</h3>
                        </div>
                    </div>

                    <div className="appstore">
                        <img src={appStoreIcon} alt="Google store icon" />
                        <div>
                            <p>Get it on</p>
                            <h3>Google Play</h3>
                        </div>
                    </div>
                </div>

                <div className="rating">
                    <div className="dot"></div>
                    <div className="rate">4.9 stars on App Store</div>
                    <div className="downloads">50,000 + downloads</div>
                    <div className="trust">Trusted by fashion lovers across Nigeria.</div>
                </div>
            </div>
            <div className='hero-image'>
                <img src={appImage} alt="Fashionbird app home screen" />
            </div>

        </div>
        <MarqueeStrip/>
    </>
  )
}

export default VendorHero