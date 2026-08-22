import React from 'react'
import '../../styles/vendorLandingPage/vendorAppDemo.scss'
import vendorDemoApp from '../../assets/vendorDemoApp.svg'

const VendorAppDemo = () => {
  return (
    <>
        <div className="app-demo-row">
            <h2>A closer look at the vendor app</h2>
            <img src={vendorDemoApp} alt="" />
        </div>
    </>
  )
}

export default VendorAppDemo