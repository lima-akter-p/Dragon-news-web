import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

const SocialLogin = () => {
    return (
        <div>
            <h2 className='font-bold mb-5 flex-col'>Login with</h2>
      
            <div className='space-y-5'>
                <div><button className="btn btn-outline btn-secondary w-full"><FcGoogle size={24} /> Login with Goggle</button></div>
                <div><button className="btn btn-outline btn-primary w-full"><FaGithub size={24} /> Login with Github</button></div>
            </div>

        </div>
    
    );
};

export default SocialLogin;