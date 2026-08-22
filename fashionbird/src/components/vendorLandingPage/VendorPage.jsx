import React from 'react'
import VendorHero from './VendorHero'
import VendorFeatures from './VendorFeatures'
import VendorAppDemo from './VendorAppDemo'
import VendorSimpleSteps from './VendorSimpleSteps'
import VendorDownload from './VendorDownload'
import VendorFooter from './VendorFooter'

const VendorPage = () => {
  return (
    <div>
        <VendorHero/>
        <VendorFeatures/>
        <VendorAppDemo/>
        <VendorSimpleSteps/>
        <VendorDownload/>
        <VendorFooter/>
    </div>
  )
}

export default VendorPage