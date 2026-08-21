import React from 'react'
import '../../styles/customerLandingPage/customerAppDemo.scss'
import appDemo from '../../assets/appDemo.svg'

const CustomerAppDemo = () => {
  return (
    <>
        <div className="app-demo-row">
            <h2>A closer look at the app</h2>
            <img src={appDemo} alt="" />
        </div>
    </>
  )
}

export default CustomerAppDemo