import React from 'react'
import '../../styles/vendorLandingPage/vendorHero.scss'
import vendorAppImage from '../../assets/vendorHero.svg'
import MarqueeStrip from './VendorMarqueeStrip'
import appleIcon from '../../assets/icons/appleIcon.svg'
import appStoreIcon from '../../assets/icons/appStoreIcon.svg'
import { ArrowRight, Star } from 'lucide-react'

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

                <div className="analysis">
                    <div className="users">
                        <h2>12,000+</h2>
                        <p>Active vendors on app</p>
                    </div>

                    <div className="brands">
                        <h2>2 mins</h2>
                        <p>Avg. product upload time</p>
                    </div>

                    <div className="rating">
                        <h2>98%</h2>
                        <p>Order sync acuracy</p>
                    </div>
                </div>
                
                <div className="demo-vendorApp">
                    <div className="demo">
                            <p>Watch a demo</p>
                    </div>

                    <div className="vendorApp">
                            <p>Get the Vendor App <ArrowRight/></p>
                    </div>
                </div>
            </div>
            <div className='hero-image'>
                <img src={vendorAppImage} alt="Fashionbird app home screen" />
            </div>

        </div>
        <MarqueeStrip/>
    </>
  )
}

export default VendorHero