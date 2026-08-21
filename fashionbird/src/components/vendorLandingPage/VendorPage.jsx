import React from 'react'
import VendorHero from './VendorHero'
import VendorFeatures from './VendorFeatures'
import VendorAppDemo from './VendorAppDemo'
import VendorOurStory from './VendorOurStory'
import VendorSimpleSteps from './VendorSimpleSteps'
import VendorDownload from './VendorDownload'
import VendorFooter from './VendorFooter'

const VendorPage = () => {
  return (
    <div>
        {/* <VendorHe */}
        
        <div>
            Hello world!!!
        </div>

        <VendorHero/>
        <VendorFeatures/>
        <VendorAppDemo/>
        <VendorOurStory/>
        <VendorSimpleSteps/>
        <VendorDownload/>
        <VendorFooter/>
    </div>
  )
}

export default VendorPage