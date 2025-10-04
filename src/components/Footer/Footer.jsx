import React from 'react';
import x from '../../assets/Group (1).png'
import i from '../../assets/fi_145807.png'
import m from '../../assets/massage.png'

const Footer = () => {
    return (
        <div className='bg-black text-white px-20 py-10'>
            <section className='flex justify-between border-b border-gray-800 pb-5'>
                <div className='space-y-2'>
                    <h1 className='text-2xl'>CS — Ticket System</h1>
                    <p className='text-xs text-gray-500'>Customer is unable to login to<br></br> their account. They tried resetting their<br></br> password multiple times<br></br> but still cannot login. </p>
                </div>

                <div className='space-y-2'>
                    <h2 className='text-2xl'>Company</h2>
                    <ul className='space-y-2'>
                        <li className='text-xs text-gray-500'>About Us</li>
                        <li className='text-xs text-gray-500'>Our Mission</li>
                        <li className='text-xs text-gray-500'>Contact Saled</li>
                    </ul>
                </div>

                <div className='space-y-2'>
                    <h2 className='text-2xl'>Services</h2>
                    <ul className='space-y-2'>
                        <li className='text-xs text-gray-500'>Products & Services</li>
                        <li className='text-xs text-gray-500'>Customer Stories</li>
                        <li className='text-xs text-gray-500'>Download Apps</li>
                    </ul>
                </div>

                <div className='space-y-2'>
                    <h2 className='text-2xl'>Information</h2>
                    <ul className='space-y-2'>
                        <li className='text-xs text-gray-500'>Privacy Policy</li>
                        <li className='text-xs text-gray-500'>Terms & Conditions</li>
                        <li className='text-xs text-gray-500'>Join Us</li>
                    </ul>
                </div>

                <div className='space-y-2'>
                    <h2 className='text-2xl'>Social Links</h2>
                    <div className='flex items-center gap-2'>
                        <img src={x} alt="" />
                        <a className='text-xs text-gray-500' href="##">@CS — Ticket System</a>
                    </div>

                    <div className='flex items-center gap-2'>
                        <img src={i} alt="" />
                        <a className='text-xs text-gray-500' href="##">@CS — Ticket System</a>
                    </div>

                    

                    <div className='flex items-center gap-2'>
                        <img src={m} alt="" />
                        <a className='text-xs text-gray-500' href="##">support@cst.com</a>
                    </div>
                </div>
            </section>
            <p className='text-center py-5 text-xs text-gray-300'>© 2025 CS — Ticket System. All rights reserved.</p>
        </div>
    );
};

export default Footer;