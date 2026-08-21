import React from 'react'
import '../../styles/customerLandingPage/customerFooter.scss'
import { ArrowUpIcon } from 'lucide-react'
import ig from '../../assets/icons/Ig.svg'
import X from '../../assets/icons/X.svg'

const CustomerFooter = () => {
  return (
    <>
        <div className="footer-row">
            <div className='footer-grid'>
                <div className="fashionbird">
                    <h2>Fashionbird</h2>
                    <p className='greyText'>Fashion that fits your life.</p>
                </div>

                <div className="policies greyText">
                    <p>Privacy Policy</p>
                    <p>Terms of Use</p>
                    <p>Contact Us</p>
                </div>

                <div className="socials">
                    <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}><ArrowUpIcon/></button>
                    <div>
                        <img src={ig} alt="" />
                        <img src={X} alt="" />
                    </div>
                </div>
            </div>

            <div className="copyright">
                <p className='greyText'>&copy;2026 Fashionbird. All rights reserved.</p>
            </div>
        </div>
    </>
  )
}

export default CustomerFooter