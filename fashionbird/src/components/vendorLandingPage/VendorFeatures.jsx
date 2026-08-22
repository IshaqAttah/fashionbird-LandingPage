import { Bell, Camera, RefreshCw, MapPin, ChartNoAxesColumn, Headphones } from 'lucide-react'
import React from 'react'
import '../../styles/vendorLandingPage/vendorFeatures.scss'

const VendorFeatures = () => {
  return (
    <>
        <div className='features-row'>
            <div className="header">
                <p>WHY THE APP?</p>
                <h2>Everything a fashion lover <br /> needs, in one app.</h2>
            </div>
            <div className="feature-grid">
                <div className='app-only'>
                    <Camera className="feature-icon"/>
                    <h3>Snap & upload products</h3>
                    <p>Photograph your products with your phone camera and 
                        publish them live to your store in under 3 minutes.
                    </p>
                    <button>Most used feature</button>
                </div>

                <div className="instant-checkout">
                    <Bell className="feature-icon"/>            
                    <h3>Instant inventory alerts</h3>
                    <p>Get notified the moment a product sells out or drops 
                        below your minimum stock threshold — never miss. a restock.
                    </p>
                    <button>Real-time push alerts</button>
                </div>

                <div className="virtual-try-on">
                    <ChartNoAxesColumn className="feature-icon"/>
                    <h3>Sales analytics on the go</h3>
                    <p>View your daily revenur, 
                        top-selling products, and conversion rates from a clean mobile dashboard.
                    </p>
                    <button>Live data sync</button>
                </div>

                <div className="delivery-tracking">
                    <MapPin className="feature-icon"/>
                    <h3>Live order & delivery tracking</h3>
                    <p>See exactly where every customer order is in the 
                        fulfillment pipeline and get courier status updates in real 
                        time.
                    </p>
                    <button>GIG, DHL, Kwik integrated</button>
                </div>

                <div className="personal-wardrobe">
                    <RefreshCw className="feature-icon"/>
                    <h3>Two-way web sync</h3>
                    <p>Every change you make on mobile reflects instantly on 
                        your Fashionbird web dashboard — no duplicate work, 
                        ever.
                    </p>
                    <button>Auto-sync</button>
                </div>
                
                <div className="ai-style">
                    <Headphones className="feature-icon"/>
                    <h3>Vendor suport in-app</h3>
                    <p>Chat directly with the Fashionbird vendor support team 
                        from inside the app without switching to email or web.
                    </p>
                    <button>Response under 2 hrs</button>
                </div>
            </div>
        </div>
    </>
  )
}

export default VendorFeatures