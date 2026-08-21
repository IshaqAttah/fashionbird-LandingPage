import React from 'react'
import '../../styles/customerLandingPage/customerHero.scss'
import appImage from '../../assets/Container.svg'
import CustomerMarqueeStrip from './CustomerMarqueeStrip'
import appleIcon from '../../assets/icons/appleIcon.svg'
import appStoreIcon from '../../assets/icons/appStoreIcon.svg'

const CustomerHero = () => {
  return (
    <>
        <div className='customer-hero-row'>
            <div className='hero-writeup'>
                <p className='brickColor'>Nigeria's #1 Fashion App</p>
                <h1>
                    Fashion that fits your life — 
                    shop smarter on the <span className='brickColor'>Fashionbird</span> app.
                </h1>
                <p>Exclusive app-only deals, faster checkout, 
                    live delivery tracking, and Virtual Try-On
                        — all in your pocket.</p>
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
        <CustomerMarqueeStrip/>
    </>
  )
}

export default CustomerHero