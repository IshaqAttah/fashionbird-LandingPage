import React from 'react'
import '../../styles/customerLandingPage/customerDownload.scss'
import downloadApp1 from '../../assets/downloadApp_1.svg'
import downloadApp2 from '../../assets/downloadApp_2.svg'
import barcode from '../../assets/barcode.svg'
import appleIcon from '../../assets/icons/appleIcon.svg'
import appStoreIcon from '../../assets/icons/appStoreIcon.svg'

const CustomerDownload = () => {
  return (
    <>
        <div className="download-row">
            <div className='download-writeup'>
                <p className='get-the-app'>GET THE APP</p>
                <h1>
                    Download Fashionbird. Fashion that 
                    <br /> fits in your pocket.
                </h1>
                <p className='free greyText'>
                    Free to download. Exclusive app deals. Virtual Try-on. All yours.
                </p>

                <div className="barcode-scan">
                    <img src={barcode} alt="" className='barcode'/>
                    <p className='greyText'>Scan to download</p>
                </div>

                <div className="apple-and-appstore">
                    <div className="apple">
                        <img src={appleIcon} alt="" />
                        <div>
                            <p>Download on the</p>
                            <h3>App Store</h3>
                        </div>
                    </div>

                    <div className="appstore">
                        <img src={appStoreIcon} alt="" />
                        <div>
                            <p>Get it on</p>
                            <h3>Google Play</h3>
                        </div>
                    </div>
                </div>
            </div>
            <div className='download-image'>
                <img src={downloadApp2} alt="" />
                <img src={downloadApp1} alt="" className='image-two'/>
            </div>
        </div>
    </>
  )
}

export default CustomerDownload