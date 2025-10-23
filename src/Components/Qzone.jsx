import React from 'react';
import classImg from '../assets/class.png'
import playImg from '../assets/playground.png'
import swimImg from '../assets/swimming.png'

const Qzone = () => {
    return (
        <div className='bg-base-200 p-3'>
           <h2 className='  p-3 font-bold mt-5'>Qzone</h2> 
           <div className='space-y-5'>
            <img src={swimImg} alt="" />
            <img src={classImg} alt="" />
            <img src={playImg} alt="" />

           </div>
        </div>
    );
};

export default Qzone;