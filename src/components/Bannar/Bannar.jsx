import React from 'react';

import victor1 from '../../assets/vector1.png'
import victor2 from '../../assets/vector2.png'

const Bannar = ({inProgressCount, resolvedCount}) => {
    return (
        <div className='bg-gray-100 px-20 mx-auto flex justify-between p-5 '>
            <div className='w-[49%] bg-gradient-to-l from-[#632EE3] to-[#9F62F2] h-35 flex flex-col text-center justify-center rounded-xl relative'>
                <img className='absolute top-0 left-0' src={victor1} alt="img" />
                <img className='absolute top-0 right-0' src={victor2} alt="img" />
                
                <h4 className='text-white text-2xl'>In-Progress</h4>
                <h1 className='text-white text-3xl'>{inProgressCount}</h1>
            </div>


            <div className='w-[49%] bg-gradient-to-l from-[#54CF68] to-[#00827A] h-35 flex flex-col text-center justify-center rounded-xl relative'>
                <img className='absolute top-0 left-0' src={victor1} alt="" />
                <img className='absolute top-0 right-0' src={victor2} alt="img" />
                <h4 className='text-white text-2xl'>Resolved</h4>
                <h1 className='text-white text-3xl'>{resolvedCount}</h1>
            </div>
        </div>
    );
};

export default Bannar;