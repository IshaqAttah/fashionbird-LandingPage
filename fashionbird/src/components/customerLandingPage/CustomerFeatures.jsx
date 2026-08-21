import { Heart, MapPin, Shirt, Sparkles, Tag, Zap } from 'lucide-react'
import React from 'react'
import '../../styles/customerLandingPage/customerFeatures.scss'

const CustomerFeatures = () => {
  return (
    <>
        <div className='features-row'>
            <div className="header">
                <p>WHY THE APP?</p>
                <h2>Everything a fashion lover <br /> needs, in one app.</h2>
            </div>
            <div className="feature-grid">
                <div className='app-only'>
                    <Tag className="feature-icon"/>
                    <h3>App-only deals</h3>
                    <p>Get exclusive discounts and flash sales only available on the mobile app.</p>
                </div>

                <div className="instant-checkout">
                    <Zap className="feature-icon"/>
                    <h3>Instant checkout</h3>
                    <p>Save your address and payment details for one-tap ordering.</p>
                </div>

                <div className="virtual-try-on">
                    <Shirt className="feature-icon"/>
                    <h3>Virtual Try-on</h3>
                    <p>See how outfits look on your body before you buy</p>
                </div>

                <div className="delivery-tracking">
                    <MapPin className="feature-icon"/>
                    <h3>Live delivery tracking</h3>
                    <p>Know exactly where your order is, minute by minute.</p>
                </div>

                <div className="personal-wardrobe">
                    <Heart className="feature-icon"/>
                    <h3>Personal wardrobe</h3>
                    <p>Save looks, build wishlists, and shop your saved styles later.</p>
                </div>
                
                <div className="ai-style">
                    <Sparkles className="feature-icon"/>
                    <h3>AI style assistant</h3>
                    <p>Chat with our AI to get outfit recommendations tailored to you.</p>
                </div>
            </div>
        </div>
    </>
  )
}

export default CustomerFeatures