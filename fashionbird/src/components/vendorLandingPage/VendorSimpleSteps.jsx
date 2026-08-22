import React from 'react'
import '../../styles/vendorLandingPage/vendorSimpleSteps.scss'

const VendorSimpleSteps = () => {
  return (
    <>
        <div className="simple-steps-row">
            <div className="header">
                <p> GETTING STARTED</p>
                <h1>You're 3 steps away from managing 
                    your store on mobile.
                </h1>
            </div>

            <div className="step">
                <div>
                    <span className='num'>1</span>
                    <h3>Scan or tap</h3>
                    <p>Point your camera at the QR code below or 
                        tap the App Store / Google Play button.</p>
                    <hr className='line'/>
                </div>

                <div>
                    <span className='num'>2</span>
                    <h3>Download free</h3>
                    <p>Install the Fashionbird app in seconds. 
                        It's completely free to download.</p>
                    <hr className='line'/>
                </div>

                <div>
                    <span className='num'>3</span>
                    <h3>Upload your first product</h3>
                    <p>Tap the camera icon, photograph your product, 
                        fill in the details, and go live immediately.
                    </p>
                </div>
            </div>
        </div>
    </>
  )
}

export default VendorSimpleSteps