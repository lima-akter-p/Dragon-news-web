import React from 'react';
import { FaFacebook, FaTwitter } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa6';

const FindUs = () => {
    return (
     <div>
       < h2 className='font-bold mt-5'>Find Us on</h2>
       <div className='join join-vertical w-full mt-5 '>
         
        
         <button className='btn bg-base-100 join-item justify-start'> <FaFacebook></FaFacebook> Facebook</button>
         <button className='btn bg-base-100 join-item  justify-start'><FaTwitter></FaTwitter> Twitter</button>
         <button className='btn bg-base-100 join-item  justify-start'><FaInstagram></FaInstagram>  Instragram</button>
       </div>

    </div>
    );
};

export default FindUs;