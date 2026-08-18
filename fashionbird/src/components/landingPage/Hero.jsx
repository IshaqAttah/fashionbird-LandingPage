import React from 'react'
import '../../styles/landingPage/hero.scss'
import appImage from '../../assets/Container.svg'
import MarqueeStrip from './MarqueeStrip'

const Hero = () => {
  return (
    <>
        <div className='hero-row'>
            <div className='hero-writeup'>
                <p>Nigeria's #1 Fashion App</p>
                <h1>
                    Fashion that fits your life — 
                    shop smarter on the Fashionbird app.
                </h1>
                <p>Exclusive app-only deals, faster checkout, 
                    live delivery tracking, and Virtual Try-On
                        — all in your pocket.</p>
            </div>
            <div className='hero-image'>
                <img src={appImage} alt="" />
            </div>
        </div>
        <MarqueeStrip/>
    </>
  )
}

export default Hero