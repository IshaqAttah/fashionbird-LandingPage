import React from 'react'
import '../../styles/customerLandingPage/customerSimpleSteps.scss'

const CustomerSimpleSteps = () => {
  return (
    <>
        <div className="simple-steps-row">
            <div className="header">
                <p>3 SIMPLE STEPS</p>
                <h1>Download and start shopping in under <br /> 2 minutes</h1>
            </div>

            <div className="step">
                <div>
                    <span className='num'>1</span>
                    <h3>Scan or tap</h3>
                    <p>Point your camera at the QR code below or tap the App Store / Google Play button.</p>
                    <hr className='line'/>
                </div>

                <div>
                    <span className='num'>2</span>
                    <h3>Download free</h3>
                    <p>Install the Fashionbird app in seconds. It's completely free to download.</p>
                    <hr className='line'/>
                </div>

                <div>
                    <span className='num'>3</span>
                    <h3>Start shopping</h3>
                    <p>Browse thousands of styles, try on outfits virtually, and checkout in one tap.</p>
                </div>
            </div>
        </div>
    </>
  )
}

export default CustomerSimpleSteps