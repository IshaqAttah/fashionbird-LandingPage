import React from 'react'
import '../../styles/landingPage/navbar.scss'
import arrowRight from '../../assets/icons/arrow-right-02.svg'
import { ArrowBigRight, ArrowRightIcon, Store, Users } from 'lucide-react'

const NavBar = () => {
  return (
    <>
        <div className='nav-bar-row'>
            <div className='logo-and-users'>
                <h2>Fashionbird</h2>
                <div className='toggle-user'>
                    <button className='customer'><Users size={13}/> Customer</button>
                    <button className='vendor'><Store size={13}/> For Vendors</button>
                </div>
            </div>

            <div className='btns'>
                <div className='pageBtns'>
                    <button>Features</button>
                    <button>How it works</button>
                    <button>Download</button>
                </div>

                <button className='get-app'>Get the App <ArrowRightIcon size={15}/></button>
            </div>
        </div>
    </>
  )
}

export default NavBar