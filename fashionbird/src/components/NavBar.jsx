import React from 'react'
import '../styles/navbar.scss'
import { ArrowRightIcon, Store, Users } from 'lucide-react'

const NavBar = ({onUser, currentUser}) => {
    
    const icons = {
        Users: Users,
        Store: Store
    }

  return (
    <>
        <div className={`nav-bar-row ${currentUser}`}>
            <div className='logo-and-users'>
                <h2 className='fashionbird'>Fashionbird</h2>
                <div className={`toggle-user ${currentUser}`}>

                    {[{user: 'customer',content:'Customer', tag: 'Users'}, {user: 'vendor',content: 'For Vendors', tag: 'Store'}]
                    .map(f => {
                        const Icon = icons[f.tag];
                        return(
                            <button key={f.user}
                            onClick={() => onUser(f.user)}
                            className={currentUser === f.user ? `${f.user}` : 'greyColor'}>
                                <Icon size={13}/> 
                                {f.content}
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className='btns'>
                <div className={`pageBtns ${currentUser}`}>
                    <button>Features</button>
                    <button>How it works</button>
                    <button>Download</button>
                </div>

                <button className='get-app'>{currentUser === 'customer' ? 'Get the App' : 'Download Vendor App'} <ArrowRightIcon size={15}/></button>
            </div>
        </div>
    </>
  )
}

export default NavBar