import { ArrowUp } from 'lucide-react';
import ig from '../assets/icons/Ig.svg'
import X from '../assets/icons/X.svg'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#262626] text-white  relative">
      <div className="container-page flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-extrabold">Fashionbird</p>
          <p className="text-[9px] text-white/35">Your store. Your style. With you.</p>
        </div>

        <nav className="flex gap-10 text-[9px] text-white/45">
          <div>
            <h3 className='text-white font-semibold'>Company</h3>
            <a href="#" className="hover:text-white block">About Us</a>
            <a href="#" className="hover:text-white block">Contact</a>
          </div>
          <div>
            <h3 className='text-white font-semibold'>Resources</h3>
            <a href="#" className="hover:text-white block">Blog</a>
            <a href="#" className="hover:text-white block">FAQ</a>
            <a href="#" className="hover:text-white block">Support</a>
            <a href="#" className="hover:text-white block">Report Fraud</a>
          </div>
          <div>
            <h3 className='text-white font-semibold'>Privacy Policy</h3>
            <a href="#" className="hover:text-white block">General</a>
            <a href="#" className="hover:text-white block">Vendors</a>
            <a href="#" className="hover:text-white block">Customer</a>
          </div>
          <div>
            <h3 className='text-white font-semibold'>Legal</h3>
            <a href="#" className="hover:text-white block">Vendor Terms of Service</a>
            <a href="#" className="hover:text-white block">Customer Terms of Service</a>
          </div>
        </nav>

        <div className='flex gap-5'>
          <a href="https://www.instagram.com/" 
          target='_blank' rel="noopener noreferrer">
            <img src={ig} alt="" />
          </a>
          <a href="https://www.x.com/"
          target='_blank' rel='noopener noreferrer'>
            <img src={X} alt="" />
          </a>

          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth'})} 
          className='absolute -top-5 bg-brand p-2 rounded-[8px]'>
            <ArrowUp/>
          </button>
        </div>
      </div>

      <div className="border-t border-white/5 py-4 text-center text-[8px] text-white/25">
        © 2026 Fashionbird. All rights reserved.
      </div>
    </footer>
  );
}