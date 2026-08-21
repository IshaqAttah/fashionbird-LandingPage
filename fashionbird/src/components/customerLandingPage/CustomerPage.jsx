import React from 'react'
import CustomerHero from './CustomerHero.jsx'
import CustomerFeatures from './CustomerFeatures'
import CustomerAppDemo from './CustomerAppDemo'
import CustomerOurStory from './CustomerOurStory'
import CustomerSimpleSteps from './CustomerSimpleSteps'
import CustomerDownload from './CustomerDownload'
import CustomerFooter from './CustomerFooter'

const CustomerPage = () => {
  return (
    <div>
        <CustomerHero/>
        <CustomerFeatures/>
        <CustomerAppDemo/>
        <CustomerOurStory/>
        <CustomerSimpleSteps/>
        <CustomerDownload/>
        <CustomerFooter/>
    </div>
  )
}

export default CustomerPage