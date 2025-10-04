import React from 'react';

const Navbar = () => {
    return (
        <div className='w-[90%] mx-auto flex justify-between items-center p-5 '>
            <div>
                <h2 className='text-2xl font-bold'>CS — Ticket System</h2>
            </div>

            <div className='flex gap-10 items-center'>
                <a className='text-gray-500' href="##">Home</a>
                <a className='text-gray-500' href="##">FAQ</a>
                <a className='text-gray-500' href="##">Changelog</a>
                <a className='text-gray-500' href="##">Blog</a>
                <a className='text-gray-500' href="##">Download</a>
                <a className='text-gray-500' href="##">Contact</a>
                <button className='bg-gradient-to-l from-[#632EE3] to-[#9F62F2] px-5 py-2 rounded-md cursor-pointer text-white'>+ New Ticket</button>
            </div>
        </div>
    );
};

export default Navbar;