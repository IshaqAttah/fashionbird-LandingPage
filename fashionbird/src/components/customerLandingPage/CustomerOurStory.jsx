import React from 'react'
import '../../styles/customerLandingPage/customerOurStory.scss'
import storyImage from '../../assets/ourStory.svg'
import { Star } from 'lucide-react'

const CustomerOurStory = () => {
  return (
    <>
        <div className="our-story-row">
            <div className='story-writeup'>
                <p className='brickColor'>OUR STORY</p>
                <h1>
                    Born in <span className='brickColor'>Africa</span>. 
                    Built for every fashion lovers.
                </h1>
                <p>
                    Fashionbird was founded with one belief — that every African deserves access to premium, culturally rooted fashion, delivered fast and styled perfectly for them. 
                    From hand-stitched Agbada sets to contemporary Ankara fits, we connect you to the best local tailors and fashion brands, all from your phone.
                </p>

                <p>
                    Our app is built for how you actually live — quick, mobile, and style-first. Whether you're dressing for an Owambe, an office presentation, or a casual weekend. 
                    Fashionbird has the look.
                </p>

                <div className="analysis">
                    <div className="users">
                        <h2 className='brickColor'>500,000+</h2>
                        <p>App users</p>
                    </div>

                    <div className="brands">
                        <h2 className='brickColor'>200+</h2>
                        <p>Local fashion brands</p>
                    </div>

                    <div className="rating">
                        <h2 className='brickColor star'>4.9 <Star fill='#C1442E'/></h2>
                        <p>Average rating</p>
                    </div>
                </div>
            </div>
            <div className='story-image'>
                <img src={storyImage} alt="" />
            </div>
        </div>
    </>
  )
}

export default CustomerOurStory